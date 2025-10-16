# Sewage and Drainage Detection – Realtime Monitoring & Alerts 🏙️⚡

A full‑stack system to monitor gas sensors (MQ‑4, MQ‑135), visualize data in a modern dashboard, and send safety alert emails when hazardous thresholds are exceeded.

## Prerequisites

- Node.js 18+ (recommended)
- npm (or yarn/pnpm)
- MongoDB running locally or a connection string (Atlas etc.)

## Project Structure

```
.
├── backend/            # Express API, Mongo, alert logic, email
└── frontend/           # Vite + React app (dashboard + auth)
```

## Quick Start

1) Clone and install

```sh
git clone <this-repo-url>
cd Sewage_and_Drainage_detection
```

2) Backend setup

```sh
cd backend
npm install

# Create backend/.env
```

Backend `.env` (example using Gmail App Password):

```
MONGODB_URI=mongodb://localhost:27017/sewage_detection
JWT_SECRET=replace-with-strong-secret

# Email (Nodemailer Gmail shortcut)
EMAIL_USER=your@gmail.com
EMAIL_PASS=your-google-app-password

# Optional – values used in email CTA
DASHBOARD_URL=http://localhost:5173/
DASHBOARD_CTA_LABEL=Open Dashboard
```

Start the backend:

```sh
npm start
# Server running on http://localhost:5000
```

3) Frontend setup

```sh
cd ../frontend
npm install
# (optional) set API base in .env: VITE_API_URL=http://localhost:5000
npm run dev
# App running on http://localhost:5173
```

## How Alerts Work

- Thresholds: `MQ-4 > 70` and/or `MQ-135 > 70` are considered above threshold.
- The system sends an email after 5 consecutive readings above threshold.
- A 5‑minute cooldown prevents duplicate emails.
- Recipients: all users in the database (collection defined by `backend/model/user.model.js`).

Endpoints (backend):

- `POST /sensor` – Send latest readings. Body can include `mq4` and/or `mq135`:
  ```json
  { "mq4": 82, "mq135": 95 }
  ```
- `GET /sensor` – Returns latest readings and alert flags

## Troubleshooting

- No email received, and log shows: `EMAIL_USER and EMAIL_PASS must be set`:
  - Ensure `backend/.env` exists and server was restarted
  - For Gmail, use a Google App Password (with 2FA enabled) – not your normal password
  - Watch server logs: you should see “Environment variables: { EMAIL_USER: true, EMAIL_PASS: true }” and “Email transporter created successfully”

- No email after many readings:
  - Ensure you send 5 consecutive readings above threshold (without dips below threshold)
  - Check cooldown (5 minutes) isn’t blocking a second email
  - Make sure there’s at least one user with a valid `email` in MongoDB

## Scripts (common)

- Backend: `npm start` (from `backend/`)
- Frontend: `npm run dev` (from `frontend/`)

## Security Notes

- Never commit `.env` files. Keep secrets out of source control.
- Use strong `JWT_SECRET` and restrict who can receive alerts.

## License

See `LICENSE`.

