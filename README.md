
## Getting Started
npm run dev

<!-- Python -->

# 1. Initiate 
python -m venv .venv

# 2. Activate
.\.venv\Scripts\Activate.ps1

# 3. Install dependencies
python -m pip install -r requirements.txt

# 4. Run backend
python -m uvicorn app.main:app --reload

# 5. Port change
uvicorn app.main:app --reload --port 5050

# Production 
uvicorn app.main:app --host 0.0.0.0 --port $PORT

# Backend 
Render
https://dashboard.render.com/

# Postgres
Neon
https://console.neon.tech/app/org-blue-tooth-75709345/projects

