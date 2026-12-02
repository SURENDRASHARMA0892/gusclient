# MR FITNESS

Premium modern gym & fitness marketing site.

## Stack

- Next.js App Router (TypeScript)
- Tailwind CSS
- Framer Motion
- Lucide icons
- Package manager: **npm** (`package-lock.json`)

## Run locally

```bash
cd gym-site
cp .env.example .env.local   # set ADMIN_PASSWORD
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
cd gym-site
npm install
npm run build
npm start
```

## Edit gym details

All brand, contact, address, prices, trainers, programs, and social links live in one file:

**`src/config/gym.ts`**

## Admin inbox (contact messages)

Contact form submissions (name, phone, message) are saved and listed in a simple admin inbox.

| Item | Detail |
|---|---|
| **URL** | [http://localhost:3000/admin](http://localhost:3000/admin) |
| **Login** | Password from `ADMIN_PASSWORD` in `.env.local` / host env |
| **Storage** | JSON file at `data/messages.json` (created automatically; gitignored) |

### How it works

1. Visitor submits the contact form → `POST /api/contact` appends to `data/messages.json`.
2. WhatsApp still opens afterward with the same enquiry text.
3. Open `/admin`, enter `ADMIN_PASSWORD`, view messages newest-first.

### Environment variables

| Variable | Required | Notes |
|---|---|---|
| `ADMIN_PASSWORD` | **Yes for admin** | Password to unlock `/admin`. Set in `.env.local` locally and in your host dashboard for production. |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical site URL for Open Graph metadata. |
| `VERCEL_URL` | Auto | Injected by Vercel — do not set manually. |

### Storage note (Vercel / serverless)

JSON file storage works on a normal Node host (`npm run dev` / `npm start`). On **Vercel serverless**, the filesystem is ephemeral — messages may not persist across deploys/instances. For durable production on Vercel, switch the store to a database (SQLite via Turso, Postgres, etc.). v1 intentionally stays file-based.

## Deploy to Vercel

This app lives in the **`gym-site/`** subdirectory of the repo.

1. Import the GitHub repo in [Vercel](https://vercel.com/new).
2. Set **Root Directory** to `gym-site`.
3. Set env `ADMIN_PASSWORD` (and optional `NEXT_PUBLIC_SITE_URL`).
4. Deploy.

### CLI

```bash
cd gym-site
npx vercel          # preview
npx vercel --prod   # production
```
