# NITK Assist Project

## Structure
* **frontend/**: A blank React+Vite app.
* **backend/**: Contains the `package.json` with all required libraries (Express, Sequelize, etc.).
* **ai-service/**: Contains `requirements.txt` for Python (FastAPI, LangChain, Groq).

## Setup Instructions (Do this first!)

1. **Install Dependencies**
   * Backend: `cd backend` -> `npm install`
   * AI Service: `cd ai-service` -> `python -m venv .venv` -> `source .venv/bin/activate` (or `.\.venv\Scripts\activate` on Windows) -> `pip install -r requirements.txt`

2. **Start Coding!**
   * **Backend**: Create `server.js`, `routes/`, `controllers/`.
   * **AI**: Create `main.py`, `services/kurse_engine.py`.
   

Done!