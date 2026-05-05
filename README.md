# ContribuX

ContribuX is a student skill exchange. A teacher posts a skill, sets an hourly credit rate, and chooses a session length. A learner requests the session. When the teacher marks it complete, ContribuX transfers credits between their wallets and records both sides of the exchange.

## Run locally

You'll need Node.js 22.12 or newer, Bun, and a running MySQL 8 database. Create an empty database named `contribux` and a database user with permission to create tables and read and write data in it.

1. Run `bun install --frozen-lockfile`.
2. Copy `.env.example` to `.env.local`. On PowerShell, use `Copy-Item .env.example .env.local`. On macOS or Linux, use `cp .env.example .env.local`. Git ignores this file. The tracked `.env` supplies the public development URL.
3. Set `DATABASE_URL` to the connection string for your database. Generate a secret with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"` and paste it into `BETTER_AUTH_SECRET`. For a deployment, set both `BETTER_AUTH_URL` and `NEXT_PUBLIC_APP_URL` to its origin. The local origin is `http://localhost:3000`.
4. Run `bun run db:setup` to create any missing tables. Run `bun run dev` and open [localhost:3000](http://localhost:3000).

To load the five sample profiles from the coursework, run `bun run seed`. Existing profiles and balances are preserved. Use the sign-up page to create a login.

## Try an exchange

Use two browser profiles so each student has a separate session.

1. Sign up as the teacher and publish a 60-minute listing at two credits per hour.
2. Sign up as the learner, find the listing under **Explore skills**, and request it. Each student starts with five credits.
3. In the teacher's **My bookings** page, open the teaching tab, accept the request, and mark the session complete.
4. Open each wallet. The learner should have three credits and the teacher seven. Both should see a ledger entry for the session.

The wallet also offers free demo top-ups. No payment processor is connected.

## Project layout

| Location | Contents |
| --- | --- |
| [src/app](src/app) | Next.js pages and HTTP route handlers |
| [src/features](src/features) | Account forms, bookings, listing validation, and wallet transfers |
| [src/components](src/components) | Shared navigation and footer |
| [src/lib](src/lib) | Authentication, MySQL pool, and transaction handling |
| [database](database) | Schema and optional sample profiles |
| [docs/design](docs/design) | Original screen studies and design notes |
| [docs/coursework](docs/coursework) | Project report, slides, and SQL exercises. Run the SQL exercises on a disposable database. |

Run `bun run lint` to check the source and `bun run build` to create a production build. Start that build with `bun run start`.

## Contributors and history

**adx69** and **Vidya Singh** contributed to ContribuX. For this shareable edition, the Git history was reconstructed into milestones spanning March 13 through May 5, 2026. Dates and equal commit counts reflect how the edition was organized. They do not measure individual hours or the dates on which each feature was originally written.
