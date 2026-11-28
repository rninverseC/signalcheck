# Optional deeper email model (training and export)

This directory trains the optional deeper email model and exports it for the browser. The site runs it on the visitor's device with ONNX Runtime Web (`dist/deep-model.mjs`): nothing is sent to a server. It loads only after a visitor ticks “Also run the deeper on-device check” for an English email of 20+ words, and downloads about 38 MB once (`dist/models/email-transformer.onnx` plus `dist/vendor/onnxruntime-web/`).

## Model

[all-MiniLM-L6-v2](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2) (Apache-2.0, pinned revision in `encoder.py`), a small pretrained transformer, fine-tuned end to end as an email classifier on exactly the same train/validation/test splits as the browser email model. It reads the first 256 word pieces. The epoch and decision threshold were chosen on validation only (≤1% of ordinary emails flagged). Like the browser model, it skips emails under 20 words; those are left to the rules and count as unflagged below.

| Held-out public email test (6,438 emails) | Spam/phishing flagged | Ordinary wrongly flagged |
|---|---:|---:|
| Browser email model (TF-IDF + logistic regression) | 3,083 / 3,437 (89.7%) | 29 / 3,001 (0.97%) |
| Fine-tuned MiniLM (PyTorch, float32) | 3,225 / 3,437 (93.8%) | 22 / 3,001 (0.73%) |
| **Shipped: same model, int8 ONNX in the browser** | **3,214 / 3,437 (93.5%)** | **17 / 3,001 (0.57%)** |

On the 426 phishing emails from 2025 that were kept out of training and testing, the float model flagged 397 (93.2%) and the int8 model 389 (91.3%), versus 356 (83.6%) for the browser model. Results: [research/server-model-evaluation.json](../research/server-model-evaluation.json) (float, by source) and [research/browser-transformer-evaluation.json](../research/browser-transformer-evaluation.json) (int8).

What was tried and not shipped:
- **A text (SMS) server model.** Fine-tuned the same way, it flagged 138/147 suspicious and 4/774 ordinary test texts, versus 137/147 and 4/774 for the browser model, and missed more of the short authored scam texts in `tests/scenarios.mjs`. Not worth a 38 MB download, so it was not shipped. `python train.py text` reproduces it.
- **Frozen embeddings + logistic regression** (no fine-tuning): 72.7% of suspicious emails at 1.0% false positives, worse than the browser model.
- **No minimum length:** 99.1% recall on the test set, but it flagged most short ordinary authored emails (for example “Never share your password or move money to a safe account”), so the 20-word rule from the browser model was kept.

Limits: it learned from the same mostly 2002–2006 public corpora, so it may partly recognise which collection an email came from rather than whether it is a scam. Of the 8 longer authored ordinary emails in `tests/email-scenarios.mjs` it wrongly flagged one (a coffee-shop receipt); the browser model flagged none. The int8 model makes the same mistake. Its result is shown as a second opinion and does not change the signal points.

## Train and export

```sh
npm run fetch-data && npm run train   # browser models; also writes research/data/splits/
python3 -m venv ~/.venvs/signalcheck-server
~/.venvs/signalcheck-server/bin/pip install -r server/requirements.txt
npm run train-server                  # ~1 hour on 8 CPU cores; writes server/model/email/ (~90 MB, not committed)
npm run export-browser-model          # writes dist/models/, research/browser-transformer-evaluation.json, tests/fixtures/
npm test
```

The export picks the int8 model's threshold on validation (≤1% false positives) and writes tokenizer and score fixtures from the authored emails in `tests/email-scenarios.mjs`, which `tests/deep-model.test.mjs` compares against the JavaScript tokenizer and ONNX Runtime Web. Bump the `?v=` cache keys in `dist/` when the model changes.

`dist/vendor/onnxruntime-web/` holds three files from the `onnxruntime-web` npm package (MIT, version in `research/browser-transformer-evaluation.json`): `ort.wasm.min.mjs`, `ort-wasm-simd-threaded.mjs`, `ort-wasm-simd-threaded.wasm`. The page's CSP adds `'wasm-unsafe-eval'` so WebAssembly can compile; it runs single-threaded, so no cross-origin isolation is needed.

## Standalone API (not used by the site)

`app.py` serves the float model over HTTP for anyone who prefers to self-host it (`npm run serve-model`, or build `Dockerfile` and set `ALLOWED_ORIGINS`). `POST /analyze` with `{"message": "...", "type": "email"}` returns `{kind, version, applicable, margin, threshold, matched, truncated}`; `GET /health` reports the version. Tests: `(cd server && ~/.venvs/signalcheck-server/bin/python -m unittest test_app)`.
