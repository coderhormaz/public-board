# Public Address Board

A simple Next.js app where anyone can share their name and address. All entries are visible to everyone.

## Tech Stack

- **Next.js 15** (App Router)
- **Neon** (Serverless PostgreSQL)
- **Tailwind CSS v4**

## Getting Started

1. Clone the repo
2. Copy `.env.example` to `.env.local` and fill in your Neon `DATABASE_URL`
3. Run the SQL below in your Neon console to create the table:

```sql
CREATE TABLE IF NOT EXISTS public_entries (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  address TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

4. Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

## Deployment

Deploy easily on [Vercel](https://vercel.com). Set `DATABASE_URL` as an environment variable in your Vercel project settings.
