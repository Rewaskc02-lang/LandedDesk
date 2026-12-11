# Product discovery and delivery plan

**Selected project:** QuoteProof. The active implementation plan and delivery checklist are in [QuoteProof plan](quoteproof/plan.md) and [QuoteProof checklist](quoteproof/todo.md).

Research recent startup funding and launches, compare competing workflows, and run three small prototypes. The selection criteria prioritize recurring user pain, access to pilot users and data, meaningful AI, and the ability to ship an individual full-stack product by 18 December 2026.

## Experiment design

- **BidDelta** takes an original tender specification, one addendum, and one submitted quote. Find which changed requirements the quote covers and which still need review. Check true paraphrases, unrelated clauses, wrong quantities, explicit exclusions, and quotes that use future tense.
- **QuoteProof** takes a purchase request and two vendor quote exports. Match descriptions, normalize pack quantities, retain currency and shipping assumptions, and flag ambiguous or absent rows. Check duplicate SKU candidates and mismatched currencies.
- **ShiftBrief** takes an existing task and dot-point transcripts from an outgoing hostel shift. Route the notes, distinguish resolved from open items, and preserve source evidence. Check negation and missing owners. Track audio ingestion as a separate dependency.

Start with a local language model or on-device embeddings. Compare retrieval with token overlap. Keep numbers, explicit status, and confirmation outside the model. Use synthetic cases and report failures, so the results can guide a later blind test with real documents.

## Production path if BidDelta is selected

1. **15 minutes to first result.** Start a project and load a sample packet or select three searchable PDFs. Use PDF.js to extract page text in a browser worker. Show unsupported or empty files with a useful error. Start with one fit-out trade and English text.
2. **One evidence-backed report.** Align addendum changes to the quote with a model, carry exact page text into every finding, and let the estimator mark it confirmed or needing clarification. Persist the review and decisions in Postgres through a Next.js API. Scope every private project to its owner.
3. **One usable release.** Add a read-only synthetic demo, review export, repeatable tests, a public GitHub README, and a hosted URL. Connect or link the deployment from the personal developer domain and verify it separately. Record a 5–10 minute demo and test the links logged out.

For launch week, use 12–13 December for ingestion and real-user recruiting, 14–15 December for decisions and persistence, 16 December for deployment and fresh fixtures, 17 December for the demo and link checks, and 18 December as submission buffer. Future commercial work depends on design-partner evidence and access to real tender packets.
