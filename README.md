# Public Address Board

Public Address Board is a small full-stack Next.js app where anyone can post a name and an address to one shared list that every visitor can read. Entries are stored in Neon serverless Postgres, and the code is short enough to use as a starter example for a Next.js App Router project with a database.

## Features

- Form with a name (up to 100 characters) and an address (up to 500 characters), both required.
- Public list of the latest 100 entries, newest first, with the date and time of each one.
- Refresh button, an entry count, and success and error messages.
- No sign-up or login.

## How it works

The page in `src/app/page.tsx` is a client component that calls one route handler, `src/app/api/entries/route.ts`:

| Request | What it does |
| --- | --- |
| `GET /api/entries` | Returns the latest 100 rows from `public_entries` |
| `POST /api/entries` | Trims and checks `name` and `address`, inserts a row and returns it |

The route handler runs parameterised SQL through the Neon serverless driver. There is no ORM.

## Tech stack

- Next.js 15.5 (App Router) and React 19
- TypeScript 5
- Tailwind CSS 4
- Neon Postgres with `@neondatabase/serverless` 0.10

## Getting started

You need Node.js 20 or newer and a Neon Postgres database.

```bash
git clone https://github.com/coderhormaz/public-board.git
cd public-board
npm install
```

Create the table in the Neon SQL editor:

```sql
CREATE TABLE IF NOT EXISTS public_entries (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  address TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

Create a `.env.local` file with this variable:

| Variable | What it is for | Required |
| --- | --- | --- |
| `DATABASE_URL` | Neon Postgres connection string | Yes |

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000. Use `npm run build` and `npm start` for a production build.

## Project structure

```text
src/app/page.tsx               Form and entry list
src/app/api/entries/route.ts   GET and POST handlers
src/app/layout.tsx             Header, footer and page metadata
```

## Limitations

- Everything posted is public, so do not enter a real private address.
- Entries cannot be edited or deleted from the app, and there is no moderation.
- Only the latest 100 entries are shown. There is no paging or search.
- The list updates when you post or press Refresh, not in real time.

## Possible improvements

- Add a delete option for the person who posted, and an admin view for moderation.
- Add paging and search for older entries.
- Move the table definition into a migration file.
- Show a loading state and an error message when the list cannot be fetched.
- Validate request bodies with a schema and add tests for the route handler.

## Licence

No licence has been added yet.

## Author

Built by [Hormaz Daruwala](https://hormazdaruwala.com) ([@coderhormaz](https://github.com/coderhormaz)).
