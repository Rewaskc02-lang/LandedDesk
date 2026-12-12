# QuoteProof delivery checklist

- [x] **1. Ship a read-only sample comparison.** Verified the rendered sample, pack rounding, minimum orders and the ₹5,000 versus ₹5,160 total in the calculator suite.
- [x] **2. Import and edit a private comparison.** Chromium verified importing the example, editing its shipping charge, confirming both source rows and recalculating the total. Hosted authentication and owner isolation passed with synthetic accounts.
- [ ] **3. Review semantic matches.** Show evidence and conflicts, let the buyer confirm or correct, and compare the held-out match set against the baseline. Verify the folding versus stackable chair case and manual matching during a model outage. Dependencies: 2.

## Checkpoint

- [ ] A user can complete and review one comparison from fresh CSVs. Invalid or incomplete quotes never enter whole-quote rankings.

- [x] **4. Save and export an auditable result.** Hosted save, retry and reopen checks passed. Export retains original rows, reproduces totals and escapes spreadsheet formulas. Immutable snapshots give each edited comparison a separate record.
- [ ] **5. Release publicly.** Run the signed-out sample, signed-in save flow, and mobile smoke test on the deployed build. Publish the source and README, connect the portfolio link, and verify the 5–10 minute demonstration video. Dependencies: 4, GitHub and hosting access, portfolio domain access.
- [ ] **6. Validate repeat use.** Run the six-packet pilot, compare outcomes and review time against the buyer's spreadsheet, and record requests to use QuoteProof for another order. Start recruiting as soon as the sample runs. Dependencies: 1 for recruiting and 4 for live comparisons.

## Implementation status

- CSV import and row correction through the editable CSV fields pass the parser suite. Hosted sign-in and browser interaction still need an end-to-end run.
- The embedding worker and manual approval are implemented. In 30 synthetic comparisons, top-three recall was 5/30 for keywords, 17/30 for the shipping MiniLM model and 20/30 for an alternate BGE model. The 90% target remains open. The folding/stackable regression passes.
- Supabase Auth and Postgres are configured in production. Two synthetic accounts passed sign-in, save, retry, open, and account-isolation checks. Public email registration still needs custom SMTP.
- Vercel production, the public GitHub repository and the [personal portfolio link](https://www.rewaskhatri.dev/) are live. Chromium verified keyboard access, responsive layout from 320 to 1440 pixels, import, editing, manual matching and CSV export. The local production build also loaded the AI worker and returned suggestions. The video remains open.

## Checkpoint

- [ ] The sample, private workflow and shareable deliverables pass their release checks. Use the pilot findings to decide whether to add formats or paid team features.
