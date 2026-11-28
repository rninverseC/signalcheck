"""Export the fine-tuned email transformer for in-browser use (ONNX, int8) and re-score it.

Run after `npm run train-server`. Writes dist/models/email-transformer.onnx and
dist/models/email-transformer.json (vocabulary + threshold), re-chooses the threshold
on validation for the quantized model, and records held-out results in
research/browser-transformer-evaluation.json plus parity fixtures for the JS tests.
"""
from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

import numpy as np
import onnxruntime as ort
import torch
from onnxruntime.quantization import QuantType, quantize_dynamic
from transformers import AutoModelForSequenceClassification, AutoTokenizer

HERE = Path(__file__).parent
ROOT = HERE.parent
sys.path.insert(0, str(ROOT / "scripts"))
from train_models import breakdown, choose_threshold, metrics  # noqa: E402

from encoder import MAX_SEQ_LENGTH, MINIMUM_WORDS, eligible  # noqa: E402
from train import read  # noqa: E402

SOURCE = HERE / "model/email"
OUT = ROOT / "dist/models"
FLOAT = HERE / "model/email-float.onnx"
QUANTIZED = OUT / "email-transformer.onnx"
VERSION = "email-minilm-int8-1"


def export():
    model = AutoModelForSequenceClassification.from_pretrained(SOURCE).eval()
    tokenizer = AutoTokenizer.from_pretrained(SOURCE)
    sample = tokenizer(["export sample message"], return_tensors="pt")
    names = ["input_ids", "attention_mask", "token_type_ids"]
    torch.onnx.export(model, tuple(sample[name] for name in names), FLOAT, input_names=names, output_names=["logits"],
                      dynamic_axes={**{name: {0: "batch", 1: "sequence"} for name in names}, "logits": {0: "batch"}},
                      opset_version=17, dynamo=False)
    OUT.mkdir(exist_ok=True)
    quantize_dynamic(FLOAT, QUANTIZED, weight_type=QuantType.QInt8)
    return tokenizer


def margins(session, tokenizer, rows):
    order = sorted(range(len(rows)), key=lambda i: len(rows[i]["message"]))
    scores = np.empty(len(rows))
    for start in range(0, len(order), 64):
        picked = order[start:start + 64]
        batch = tokenizer([rows[i]["message"] for i in picked], truncation=True, max_length=MAX_SEQ_LENGTH, padding=True, return_tensors="np")
        logits = session.run(["logits"], {k: batch[k].astype(np.int64) for k in ("input_ids", "attention_mask", "token_type_ids")})[0]
        scores[picked] = logits[:, 1] - logits[:, 0]
    return scores


def main():
    tokenizer = export()
    session = ort.InferenceSession(str(QUANTIZED), providers=["CPUExecutionProvider"])
    rows = {split: read("email", split) for split in ("validation", "test", "future")}
    scores = {split: np.where([eligible("email", r["message"]) for r in items], margins(session, tokenizer, items), -np.inf) for split, items in rows.items()}
    labels = {split: np.array([r["label"] for r in items]) for split, items in rows.items()}
    recall, precision, threshold = choose_threshold(labels["validation"], scores["validation"])
    flags = {split: scores[split] >= threshold for split in rows}
    report = {
        "version": VERSION, "source": "server/model/email (fine-tuned all-MiniLM-L6-v2)", "format": "ONNX opset 17, dynamic int8 weights",
        "bytes": QUANTIZED.stat().st_size, "max_seq_length": MAX_SEQ_LENGTH, "minimum_words": MINIMUM_WORDS["email"], "threshold": threshold,
        "validation": metrics(labels["validation"], flags["validation"]), "test": metrics(labels["test"], flags["test"]),
        "test_by_source": breakdown(rows["test"], flags["test"]),
        "future_phishing_holdout": {"messages": len(rows["future"]), "flagged": int(flags["future"].sum()), "recall": round(float(flags["future"].mean()), 5)},
        "versions": {"onnxruntime": ort.__version__, "torch": torch.__version__},
        "warning": "Same public-corpus splits as the other models; see MODEL_CARD.md. Not a measure of modern scam detection.",
    }
    (ROOT / "research/browser-transformer-evaluation.json").write_text(json.dumps(report, indent=1) + "\n")
    vocab = [token for token, _ in sorted(tokenizer.get_vocab().items(), key=lambda item: item[1])]
    (OUT / "email-transformer.json").write_text(json.dumps({"version": VERSION, "threshold": threshold, "max_seq_length": MAX_SEQ_LENGTH,
                                                            "minimum_words": MINIMUM_WORDS["email"], "vocab": vocab}, separators=(",", ":")) + "\n")
    # Authored examples only: raw corpus messages are never committed.
    authored = subprocess.run(["node", "--input-type=module", "-e", "import { emailScenarios } from './tests/email-scenarios.mjs'; console.log(JSON.stringify(emailScenarios.map(s => s.message)))"],
                              cwd=ROOT, check=True, capture_output=True, text=True).stdout
    samples = json.loads(authored) + ["Héllo WORLD!! naïve café — 你好 résumé\u200b test\tTabs\r\nCRLF", "x" * 150 + " supercalifragilisticexpialidocious ##hash"]
    fixtures = []
    for text in samples:
        ids = tokenizer(text, truncation=True, max_length=MAX_SEQ_LENGTH)["input_ids"]
        logits = session.run(["logits"], {"input_ids": np.array([ids]), "attention_mask": np.ones((1, len(ids)), np.int64), "token_type_ids": np.zeros((1, len(ids)), np.int64)})[0][0]
        fixtures.append({"message": text, "input_ids": ids, "margin": round(float(logits[1] - logits[0]), 5), "truncated": len(tokenizer(text)["input_ids"]) > MAX_SEQ_LENGTH})
    (ROOT / "tests/fixtures").mkdir(exist_ok=True)
    (ROOT / "tests/fixtures/email-transformer-parity.json").write_text(json.dumps(fixtures, ensure_ascii=False, indent=0) + "\n")
    print(json.dumps({k: report[k] for k in ("bytes", "threshold", "test", "future_phishing_holdout")}, indent=1))


if __name__ == "__main__":
    main()
