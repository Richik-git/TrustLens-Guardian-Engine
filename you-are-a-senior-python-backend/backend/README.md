# TrustLens Backend

Backend foundation for the TrustLens Guardian Engine. It exposes a health check
and an OpenAI-powered conversation analysis API.

## Setup

From this `backend` directory, run:

```bash
python -m venv .venv
pip install -r requirements.txt
uvicorn app:app --reload
```

The API is available at `http://127.0.0.1:8000`.

Copy `.env.example` to `.env`, then set `OPENAI_API_KEY` before using
`POST /analyze`. If the key is unavailable or the model request fails, the API
returns a schema-valid fallback analysis.

## Endpoints

`GET /health`

```json
{"status":"ok","service":"TrustLens Guardian Engine"}
```

`POST /analyze`

```json
{
  "conversation": [
    {"role": "user", "content": "Hello"}
  ]
}
```

The endpoint returns a validated AI analysis:

```json
{
  "analysis": {
    "intent": "General",
    "threat_signals": [],
    "confidence": 0.99,
    "reasoning": ["The conversation is benign."]
  }
}
```
