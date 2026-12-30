# Lumos

This project combines the Lumos marketing website and the appointment scheduler into one React app.

- `backend/` — API
- `frontend/` — React app for the website and scheduler

## Routes

- `/` — company website
- `/book` — book a meeting
- `/login` — staff login
- `/health` — API health check

## Run locally

```bash
npm run install:all
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

The website and booking pages share that origin. The API runs on the port in `backend/.env` (currently `5000`).

## Production

```bash
npm run install:all
npm run build
npm start
```

`npm start` serves the React build, scheduler, and API together from the backend port.
