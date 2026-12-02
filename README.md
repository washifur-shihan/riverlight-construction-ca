# Riverlight Development – Next.js website

Next.js (App Router) + React + TypeScript.

## Run it
```bash
cd riverlight-nextjs
npm install
npm run dev        # http://localhost:3000
```
Production: `npm run build && npm start`

## Connect the booking form to Google Sheets
1. Create a Google Sheet → **Extensions → Apps Script**.
2. Paste `google-apps-script/Code.gs` and save.
3. **Deploy → New deployment → Web app** → Execute as: *Me*, Who has access: *Anyone* → Deploy and authorize.
4. Copy the Web App URL (ends in `/exec`).
5. Copy `.env.example` to `.env.local` and set `GOOGLE_SHEET_URL=<that URL>`, then restart `npm run dev`.

The form posts to `/api/booking` (server-side), which validates the data and forwards it to your sheet, so the URL is never exposed to the browser. A `Bookings` tab is created automatically on the first submission. Without `GOOGLE_SHEET_URL`, the API runs in demo mode (returns success and logs the data in the terminal).

On Vercel/Netlify, add `GOOGLE_SHEET_URL` under the project's Environment Variables.

## Where things are
- `app/page.tsx` – page sections in order
- `components/` – Header, Hero, Services, Luxury, Renovations, Projects, About, Booking, Footer
- `lib/site.ts` – phone/email, time slots, service options, project list
- `app/globals.css` – all styles
- `public/assets/images/` – photos (replace with real Riverlight photos)

## Placeholders to replace
Phone `(306) 555-0123`, email `info@riverlightdevelopment.ca` (in `lib/site.ts`), project names, and the AI-generated/sample photos.
