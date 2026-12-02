# NookFit

**Find the right shelf for your book.**

NookFit is a SaaS for indie authors. Upload your manuscript chapter by chapter and get a refined genre and subgenre classification, so you know exactly how to categorize your book when publishing on Amazon KDP or other self-publishing platforms. Later, NookFit will also turn your manuscript into charts that help you plot and polish it before you publish or submit to an agent.

## Why NookFit?

Picking the wrong genre or categories can bury a good book. Indie authors often guess, copy a bestseller's categories, or discover too late that their book reads differently than they intended. NookFit analyzes what you actually wrote and tells you where it fits.

## Features

### Available now

- **Chapter classification**: submit a chapter's title, text, and summary and get a primary genre and subgenre back.
- **AI-powered analysis**: classification runs through the [TypeSafe](https://www.npmjs.com/package/@typesafe-ai/sdk) SDK using constrained multiple-choice questions, so results always map to a known genre/subgenre list.
- **Authentication**: email/password sign-in with [Better Auth](https://www.better-auth.com).

### Planned

- **Chapter-by-chapter uploads**: build up a book one chapter at a time and see how its genre signals change as the manuscript grows.
- **Book-level classification**: aggregate chapter results into a refined, book-wide genre and subgenre recommendation.
- **Platform-ready categories**: map results to Amazon KDP categories and other self-publishing platforms.
- **Manuscript charts**:
  - Plotlines and story structure
  - Character arcs
  - Pacing and flow
  - Mood and tone
  - More story-analysis views to help you plot before publication or querying an agent
- **Saved projects**: keep your books, chapters, and analysis history in your account.

## Tech stack

- [SvelteKit](https://svelte.dev/docs/kit), [Svelte 5](https://svelte.dev), and TypeScript
- [Drizzle ORM](https://orm.drizzle.team) with SQLite (libSQL)
- [Better Auth](https://www.better-auth.com) for authentication
- [TypeSafe AI SDK](https://www.npmjs.com/package/@typesafe-ai/sdk) for classification
- [Vitest](https://vitest.dev) with Playwright browser mode for testing
- [`@sveltejs/adapter-vercel`](https://svelte.dev/docs/kit/adapter-vercel) for deployment
- [pnpm](https://pnpm.io) for package management

## Getting started

### Prerequisites

- Node.js 22.17 or newer
- [pnpm](https://pnpm.io)

### Setup

```sh
pnpm install
cp .env.example .env
```

Edit `.env`:

| Variable             | Description                                                           |
| -------------------- | --------------------------------------------------------------------- |
| `TYPESAFE_API_KEY`   | API key for the TypeSafe service used for classification              |
| `DATABASE_URL`       | libSQL/SQLite connection string (default: `file:local.db`)            |
| `DATABASE_AUTH_TOKEN`| Optional auth token for remote libSQL/Turso databases                 |
| `ORIGIN`             | Public URL of the app (e.g. `http://localhost:5173`)                  |
| `BETTER_AUTH_SECRET` | Secret for Better Auth; use 32+ high-entropy characters in production |

Then create the database schema and start the dev server:

```sh
pnpm db:push
pnpm dev

# or start the server and open the app in a new browser tab
pnpm dev -- --open
```

## Deploying to Vercel

Vercel functions have no persistent, writable disk, so `file:local.db` does not work in production. Use a remote libSQL database such as [Turso](https://turso.tech). The easiest route is the **Turso Cloud** integration in Vercel's Marketplace (Storage tab), which adds `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` to the project. The app reads those when `DATABASE_URL` / `DATABASE_AUTH_TOKEN` are not set, and on Vercel it ignores a `file:` `DATABASE_URL` in favour of them. `drizzle-kit` (run locally) does not skip `file:` URLs, so see the push step below.

Alternatively, create a database with the Turso CLI and set `DATABASE_URL` and `DATABASE_AUTH_TOKEN` yourself:

```sh
turso db create nookfit
turso db show nookfit --url          # -> DATABASE_URL (libsql://...)
turso db tokens create nookfit       # -> DATABASE_AUTH_TOKEN
```

Also set these in the Vercel project (Settings → Environment Variables) for Production:

- `ORIGIN` (your deployed URL, e.g. `https://nookfit.vercel.app`)
- `BETTER_AUTH_SECRET` and `TYPESAFE_API_KEY`

Create the schema in the remote database once (and after schema changes) from your machine, then redeploy. `drizzle-kit` also loads your local `.env`, so a local `DATABASE_URL=file:local.db` there would shadow `TURSO_DATABASE_URL`. Set `DATABASE_URL` explicitly and check the `[drizzle] Target database` line it prints:

```sh
DATABASE_URL=libsql://... DATABASE_AUTH_TOKEN=... pnpm db:push

# or, with the Vercel CLI (linked project), using the Turso integration's variables
vercel env run -e production -- sh -c 'DATABASE_URL="$TURSO_DATABASE_URL" DATABASE_AUTH_TOKEN="$TURSO_AUTH_TOKEN" pnpm db:push'
```

## Scripts

| Command            | Description                             |
| ------------------ | --------------------------------------- |
| `pnpm dev`         | Start the development server            |
| `pnpm build`       | Create a production build              |
| `pnpm preview`     | Preview the production build            |
| `pnpm check`       | Type-check with `svelte-check`          |
| `pnpm test`        | Run the unit and component tests once   |
| `pnpm test:unit`   | Run Vitest in watch mode                |
| `pnpm db:push`     | Push the Drizzle schema to the database |
| `pnpm db:generate` | Generate Drizzle migrations             |
| `pnpm db:migrate`  | Apply Drizzle migrations                |
| `pnpm db:studio`   | Open Drizzle Studio                     |
| `pnpm auth:schema` | Regenerate the Better Auth schema       |

## Project structure

```
src/
├── lib/
│   ├── server/        # Auth and database (Drizzle schema, client)
│   ├── services/      # Classification service (TypeSafe SDK)
│   ├── types/         # Shared TypeScript types
│   └── utils/         # Genre and subgenre definitions
└── routes/            # SvelteKit pages and form actions
```

## Roadmap

1. Persist books and chapters (replacing the placeholder `task` table)
2. Book-level genre/subgenre classification across chapters
3. Expanded genre taxonomy and Amazon KDP category mapping
4. Charts: plotlines, character arcs, pacing, mood
5. Exportable reports for agent submissions

## Contributing

NookFit is in early development. Issues and ideas are welcome.

## License

TBD
