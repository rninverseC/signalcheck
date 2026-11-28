"""Upload the trained email model and server code to a Hugging Face Docker Space.

Usage: HF_TOKEN=... python deploy_space.py [owner/space] [allowed-origins]
Train first (`npm run train-server`) so model/email exists.
"""
from __future__ import annotations

import os
import sys
from pathlib import Path

from huggingface_hub import HfApi

HERE = Path(__file__).parent
SPACE = sys.argv[1] if len(sys.argv) > 1 else "Rninverse/signalcheck-server"
ORIGINS = sys.argv[2] if len(sys.argv) > 2 else "https://rninversec.github.io"
FILES = ["Dockerfile", "requirements.txt", "app.py", "encoder.py"]

if not (HERE / "model/email/signalcheck.json").exists():
    sys.exit("model/email is missing; run `npm run train-server` first.")
api = HfApi(token=os.environ["HF_TOKEN"])
api.create_repo(SPACE, repo_type="space", space_sdk="docker", exist_ok=True)
api.add_space_variable(SPACE, "ALLOWED_ORIGINS", ORIGINS)
api.upload_file(path_or_fileobj=str(HERE / "space-README.md"), path_in_repo="README.md", repo_id=SPACE, repo_type="space")
for name in FILES:
    api.upload_file(path_or_fileobj=str(HERE / name), path_in_repo=name, repo_id=SPACE, repo_type="space")
api.upload_folder(folder_path=str(HERE / "model/email"), path_in_repo="model/email", repo_id=SPACE, repo_type="space",
                  commit_message="Upload email model")
print(f"Deployed https://huggingface.co/spaces/{SPACE} (CORS: {ORIGINS})")
