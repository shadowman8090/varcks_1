# Varcks Chatflow (Backend + Frontend)

A monorepo containing a FastAPI backend (LLM/chat orchestration) and a React-based frontend (Chatflow UI).

This README provides project overview, setup instructions, environment configuration, and common commands.

## Repository Structure

```
varcks-main - Copy/
├─ backend-chatflow/
│  ├─ backend/
│  │  ├─ core/
│  │  ├─ models/
│  │  ├─ routers/
│  │  ├─ services/
│  │  ├─ tests/
│  │  ├─ main.py
│  │  └─ requirements.txt
│  └─ .env            # Backend environment variables (example/actual file lives here)
│
└─ chatflow/
   ├─ public/
   ├─ src/
   ├─ package.json
   └─ README.md       # Frontend-specific notes (if any)
```

## Tech Stack

- Backend: Python, FastAPI, Uvicorn, PyTest
- Frontend: React (Create React App), JavaScript
- LLM integrations: OpenAI/HuggingFace/local clients (see `backend/services/interface`) 
- Other services: Supabase (see `backend/services/supabase.py`)

## Prerequisites

- Node.js 16+ (recommended LTS)
- npm or yarn (examples use npm)
- Python 3.9+ (3.10+ recommended)
- pip
- Optional: virtualenv (`python -m venv .venv`)

## Quick Start

Open two terminals: one for the backend API and one for the frontend app.

### 1) Backend (API)

Location: `backend-chatflow/backend`

- Create and activate a virtual environment (Windows cmd):
  ```bash
  cd "varcks-main - Copy\\backend-chatflow\\backend"
  python -m venv .venv
  .venv\\Scripts\\activate
  ```
  PowerShell:
  ```powershell
  cd "varcks-main - Copy/backend-chatflow/backend"
  python -m venv .venv
  .venv\\Scripts\\Activate.ps1
  ```

- Install dependencies:
  ```bash
  pip install -r requirements.txt
  ```

- Configure environment variables (see “Environment Variables” below). The `.env` file is expected at:
  ```
  varcks-main - Copy/backend-chatflow/.env
  ```

- Run the API server:
  ```bash
  uvicorn main:app --reload --host 0.0.0.0 --port 8000
  ```

- API docs will be available at:
  - Swagger UI: http://localhost:8000/docs
  - ReDoc: http://localhost:8000/redoc

- Run backend tests:
  ```bash
  pytest -q
  ```

### 2) Frontend (Chatflow UI)

Location: `chatflow`

- Install dependencies:
  ```bash
  cd "varcks-main - Copy\\chatflow"
  npm install
  ```

- Start the development server:
  ```bash
  npm start
  ```
  The app will open at http://localhost:3000

- Build for production:
  ```bash
  npm run build
  ```

- Run frontend tests:
  ```bash
  npm test
  ```

## Environment Variables

Place a `.env` file at `varcks-main - Copy/backend-chatflow/.env` for the backend. Do not commit secrets.

Common variables used by the backend are defined/read in:
- `backend/core/config.py`
- `backend/services/*`

Depending on the LLM provider(s) and services you enable, you may need some of the following (names may vary by implementation—check the code references above):

- OPENAI_API_KEY
- HUGGINGFACE_API_KEY
- SUPABASE_URL
- SUPABASE_ANON_KEY or SUPABASE_SERVICE_KEY
- JWT_SECRET or SECRET_KEY
- MODEL_NAME / PROVIDER selection flags

Example `.env` (do not use real keys in version control):
```
# LLM Providers
OPENAI_API_KEY=sk-...
HUGGINGFACE_API_KEY=hf_...

# Supabase
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_ANON_KEY=eyJhbGci...

# Auth/crypto
JWT_SECRET=replace-with-long-random-string

# App
ENV=development
```

If you need to expose CORS to the frontend (http://localhost:3000), verify any CORS settings in `backend/core/config.py` or middleware setup.

## Running the stack

- Terminal A (backend):
  ```bash
  cd "varcks-main - Copy\\backend-chatflow\\backend"
  .venv\\Scripts\\activate
  uvicorn main:app --reload --port 8000
  ```

- Terminal B (frontend):
  ```bash
  cd "varcks-main - Copy\\chatflow"
  npm start
  ```

The frontend will use your configured API base URL (check `chatflow/src/utils/api.js`). Ensure it points to `http://localhost:8000` (or your chosen port).

## Project Conventions

- Backend
  - FastAPI routers are under `backend/routers/`
  - Business logic / integrations in `backend/services/`
  - Shared config/utilities in `backend/core/`
  - Tests in `backend/tests/` (using pytest)

- Frontend
  - Components in `chatflow/src/components/`
  - UI primitives in `chatflow/src/ui/`
  - Global styles in `chatflow/src/styles/`
  - API helpers in `chatflow/src/utils/api.js`

## Troubleshooting

- Module import errors in backend: ensure your venv is activated and dependencies are installed.
- 401/403 or provider errors: verify your API keys and model/provider settings in the `.env`.
- CORS issues: confirm backend CORS settings and that frontend is calling the correct base URL.
- Port conflicts: change `--port` in the backend command or the frontend dev server port.

## License

If not otherwise specified in the repository, this code is proprietary to its owner. Add a LICENSE file if you intend to open-source it.

## Acknowledgements

- FastAPI for the backend framework
- React for the frontend framework
- OpenAI/HuggingFace for LLM capabilities
- Supabase for data/services integration
