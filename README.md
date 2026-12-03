# The Institooth Dental Clinic — website

React + Vite + Tailwind website for The Institooth Dental Clinic, Baclaran, Parañaque.

## Run it on your computer

1. Install [Node.js](https://nodejs.org) (version 18 or newer).
2. In this folder, run:

```bash
npm install
cp .env.example .env.local
npm run dev
```

3. Open http://localhost:5173

- Staff dashboard: http://localhost:5173/admin (demo password: `institooth-demo`, set in `.env.local`)
- Bookings are saved in your browser only until Supabase is connected.

## Where to edit things

- Prices and services: `src/data/services.js`
- Address, phone, social links, clinic hours and booking slots: `src/data/clinic.js`
- Colors and fonts: `tailwind.config.js` and `src/index.css`

See `CLAUDE.md` for the full project brief, decisions and next steps.
