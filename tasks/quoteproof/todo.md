# QuoteProof delivery checklist

- [x] **1. Ship a read-only sample comparison.** Verified the rendered sample, pack rounding, minimum orders and the ₹5,000 versus ₹5,160 total in the calculator suite.
- [ ] **2. Import and edit a private comparison.** Sign in, import three CSVs, correct a malformed row, and retain source row references. Verify owner access and confirm that a second user cannot read the project. Dependencies: 1.
- [ ] **3. Review semantic matches.** Show evidence and conflicts, let the buyer confirm or correct, and compare the held-out match set against the baseline. Verify the folding versus stackable chair case and manual matching during a model outage. Dependencies: 2.

## Checkpoint

- [ ] A user can complete and review one comparison from fresh CSVs. Invalid or incomplete quotes never enter whole-quote rankings.

- [ ] **4. Save and export an auditable result.** Reopen a finalized snapshot and reproduce the calculation. Verify a concurrent stale save fails cleanly, duplicate saves are idempotent and imported formula-like cells export safely. Dependencies: 3.
- [ ] **5. Release publicly.** Run the signed-out sample, signed-in save flow, and mobile smoke test on the deployed build. Publish the source and README, connect the portfolio link, and verify the 5–10 minute demonstration video. Dependencies: 4, GitHub and hosting access, portfolio domain access.
- [ ] **6. Validate repeat use.** Run the six-packet pilot, compare outcomes and review time against the buyer's spreadsheet, and record requests to use QuoteProof for another order. Start recruiting as soon as the sample runs. Dependencies: 1 for recruiting and 4 for live comparisons.

## Implementation status

- CSV import and row correction through the editable CSV fields pass the parser suite. Hosted sign-in and browser interaction still need an end-to-end run.
- The embedding worker and manual approval are implemented. In 30 synthetic comparisons, top-three recall was 5/30 for keywords, 17/30 for the shipping MiniLM model and 20/30 for an alternate BGE model. The 90% target remains open. The folding/stackable regression passes.
- Snapshot persistence uses immutable records and idempotent IDs, so edits create a distinct snapshot instead of overwriting an older version. Temporary Postgres passed account isolation and duplicate-save tests. Reopening via the hosted app still needs configured Supabase Auth and deployment verification.
- Vercel production and the public GitHub repository are live. The signed-out sample, import screen and saved-list screen returned HTTP 200, and the production sample returned both expected totals. Interactive browser verification, the personal-domain release link and the video remain separate checks.

## Checkpoint

- [ ] The sample, private workflow and shareable deliverables pass their release checks. Use the pilot findings to decide whether to add formats or paid team features.
