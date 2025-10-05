# Backend - High Connection - Hunting EXO's

Base em FastAPI, pronta para integrar com o frontend.

## Rodando localmente

```bash
cd "/home/carlos/Documentos/UNIFEI/NASA Space Apps/backend"
poetry install --no-root
poetry run uvicorn app.main:app --reload --port 8000
```

API em: `http://localhost:8000`

Docs: `http://localhost:8000/docs`

## Endpoints
- GET `/api/v1/health` → healthcheck
- GET `/api/v1/exoplanets` → dados mock (para o frontend)

## Integração com o frontend
- Ajuste o fetch em `frontend/src/services/api.ts` para apontar para `http://localhost:8000/api/v1/...` quando quiser usar o backend.

