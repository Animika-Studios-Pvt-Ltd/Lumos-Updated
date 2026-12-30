# Lumos

This project combines the Lumos marketing website and the appointment scheduler into one app.

- `/` — company website
- `/book` — book a meeting
- `/login` — staff login
- `/health` — API health check

The original source folders are still here as backups:

- `Lumos-Updated-main` — website
- `lumos-appointment-main` — scheduler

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

`npm start` serves the website, scheduler, and API together from the backend port.
"# Lumos_Merged-" 
