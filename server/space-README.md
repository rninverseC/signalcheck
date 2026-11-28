---
title: SignalCheck server model
emoji: 📨
colorFrom: green
colorTo: gray
sdk: docker
app_port: 7860
pinned: false
license: apache-2.0
---

Optional, opt-in email scam/phishing classifier for [SignalCheck](https://github.com/rninverseC/signalcheck): all-MiniLM-L6-v2 fine-tuned on public spam and phishing corpora. Messages are scored in memory and are not stored or logged.

API: `POST /analyze` with `{"message": "...", "type": "email"}`; `GET /health`. Details: [server/README.md](https://github.com/rninverseC/signalcheck/blob/main/server/README.md).
