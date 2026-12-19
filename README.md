# LandedDesk

Compare how much a purchase will actually cost across two suppliers. LandedDesk helps small furniture and hardware buyers reconcile supplier terminology, pack counts, minimum orders, stock, shipping, and taxes.

The built-in sample compares ₹5,160 for 108 packed items with ₹5,000 for exactly 100 items. The original supplier lines and charge assumptions stay visible.

[Open the live sample](https://landeddesk.vercel.app/) · [Start a comparison](https://landeddesk.vercel.app/compare)

- **Live quantity comparison** shows how pack sizes can change which supplier is cheaper. Try 100 and 108 handles on the homepage.
- **What-if planner** recalculates pack quantities and compares each supplier against a budget. It uses the quoted tax and shipping amounts so the result is an estimate.
- **Supplier order sheets** export one supplier’s confirmed items, ordered packs, surplus, and the cost breakdown. A quote must have complete matches, stock, and charges to produce a sheet.

![LandedDesk sample showing two supplier totals, the order decision, and the original quote rows](docs/landeddesk-preview.webp)

## Portfolio walkthrough

The sample shows the central product decision. Atlas quotes a lower single-unit price, but its pack size pushes the order to 108 units. Once shipping is added, Foundry is ₹160 cheaper. Open a source row to see where an item name and pack price came from, then load the same inputs in the comparison workspace.

| Layer | What to inspect |
| --- | --- |
| Interface | [Comparison workspace](app/compare/workspace.tsx) moves from CSV review to match confirmation and restores input editing when needed. [Quote report](app/quote-report.tsx) presents the same calculations in the sample, current workspace, and saved reports. |
| Pricing | [Comparison engine](lib/comparison.ts) uses integer minor units. It leaves the result unresolved when a quote is incomplete or the currencies differ. |
| AI | [Browser worker](app/compare/matcher.worker.ts) ranks candidate matches with MiniLM. A buyer confirms the source row before it affects a total. |
| Backend | [Snapshot endpoint](app/api/snapshots/route.ts) validates the comparison before it writes. [Postgres policies](supabase/migrations/202612110001_quoteproof.sql) enforce account ownership and keep snapshots immutable. |

## Run locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use **New comparison → Fill with example** to try the import and matching workflow.

Enter a request and two supplier quotes using the displayed CSV headers. A quote price is the price per pack. For a single unit use a pack size of one. Enter a fixed confirmed amount or `included` for shipping and tax. Leave unconfirmed amounts blank. Mixed currencies, incomplete coverage and unknown charges prevent a whole-order ranking.

## Accounts and snapshots

For private saved comparisons, copy `.env.example` to `.env.local`, set the Supabase URL and publishable key, and apply the [database migration](supabase/migrations/202612110001_quoteproof.sql) to a LandedDesk Supabase project. Enable email/password and set the deployed site URL for email confirmation. Public account registration requires a custom SMTP provider. The built-in mail service limits delivery to project team addresses. A buyer may use the sample, imports, match review, and CSV export before signing in. The app sends a quote to the server when the buyer chooses **Save snapshot**. Snapshots are immutable, account-scoped, and safe to retry. [Supabase email delivery](https://supabase.com/docs/guides/auth/auth-smtp)

## AI and open source

The browser worker downloads a pinned quantized MiniLM model and ranks supplier wording against each requested item. Supplier text stays in the browser during inference. Confirmed matches drive the order comparison. Pure TypeScript functions calculate the actual totals. The first version of the AI benchmark is synthetic and measures whether a known equivalent appears in its top three suggestions. Suggested matches require buyer review. [Transformers.js](https://github.com/huggingface/transformers.js) · [MiniLM, Apache-2.0](https://huggingface.co/Xenova/all-MiniLM-L6-v2) · [Papa Parse, MIT](https://github.com/mholt/PapaParse)

The startup inspiration is Aron, which launched its enterprise procurement assistant in September 2026 and announced $8 million across two funding rounds. LandedDesk focuses on evaluating already received quotes for a small purchasing team. [Aron launch and funding](https://www.globenewswire.com/news-release/2026/09/14/3361376/0/en/founded-by-apple-s-ex-head-of-worldwide-logistics-procurement-aron-launches-with-first-ai-chief-of-staff-for-procurement-teams-and-raises-8-million-in-funding-from-menlo-ventures-and-storm-ventures.html) · [Research](research.md)

## Verification

```sh
npm test
npm run check
npm run build
sh tests/check-postgres.sh
node experiments/quoteproof-matching.ts
```

The Postgres test uses a temporary local database. The matching benchmark downloads public model weights if they are missing. In 30 synthetic cases, the deployed ranking algorithm placed the expected row in its top three 17 times, compared with five for keywords alone. The suggested rows remain optional and require buyer confirmation. Hosted testing with synthetic accounts verified authenticated saves, repeat requests, reopening reports, and account isolation. [Phase checklist](tasks/quoteproof/todo.md)

## Pilot scope

Start with CSV and countable units. Compare the workflow with buyers' existing spreadsheets before adding PDF extraction, exchange-rate conversion, split awards or purchasing integrations.
