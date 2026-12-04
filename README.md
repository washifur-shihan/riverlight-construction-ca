# Riverlight Development – Next.js Website

Multi-page Next.js (App Router) + React + TypeScript website built from the **Website Copy & Layout** specification (`riverlightbuild.ca`).

## Pages / Tabs
- `/` — Home (Hero, Trust Bar, 5 Services, Why Riverlight, Featured Projects, How It Works, Reviews, Closing CTA, Dual Booking Form)
- `/custom-homes` — Custom & Luxury Homes (incl. Riverside & Lake Homes)
- `/renovations` — Renovations & Suites (incl. Saskatchewan Secondary Suite Incentive banner & rental/value focus)
- `/investment` — Investment Properties (5-step path, property types, ROI Appointment form)
- `/restoration` — Restoration & Complex Projects (fire, flood, structural, unfinished takeovers)
- `/projects` — Filterable Project Gallery
- `/about` — Story, Values, Team (Nas & Abrar)
- `/book` — Free Estimate & Investment ROI Appointment forms + Saskatoon map (`/book?type=roi` opens ROI tab)

## Run locally
```bash
cd riverlight-nextjs
npm install
npm run dev        # http://localhost:3000
```
Production build: `npm run build && npm start`

## Connect both forms to Google Sheets
1. Create a Google Sheet → **Extensions → Apps Script**.
2. Paste `google-apps-script/Code.gs` and save.
3. **Deploy → New deployment → Web app** → Execute as: *Me*, Who has access: *Anyone* → Deploy.
4. Copy `.env.example` to `.env.local` and set `GOOGLE_SHEET_URL=<your Web App URL>`.
5. Restart `npm run dev`.

Submissions automatically create and write to two tabs: **`Free Estimates`** and **`ROI Appointments`**. Until `GOOGLE_SHEET_URL` is configured, `/api/booking` runs in demo mode (returns success and logs submissions to the server console).

## Before publishing
- Replace sample project titles in `lib/site.ts` and swap placeholder photos in `public/assets/images/` with real completed Riverlight photography.
- Add real Google client reviews on `app/page.tsx` and confirm team roles in `lib/site.ts`.
