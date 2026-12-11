# QuoteProof implementation plan

## Product

QuoteProof helps small furniture and hardware buyers compare suppliers when the same item appears under different names, in different pack sizes, or with different minimum orders. The buyer gets a side-by-side comparison showing the required quantity, what each supplier would actually deliver, the cash outlay, leftover units, and the quote row behind each number.

The first customer hypothesis is a buyer at a small furniture workshop or cabinet maker who repeats orders for handles, knobs and other fittings. The earliest test is whether that buyer can finish a real comparison faster than their spreadsheet and use the saved record again. Aron is our startup inspiration. SourcingHQ is a direct reference point because it already offers free quote comparisons and flags differences in pack sizes. QuoteProof's proposed advantage is calculating the actual order cost after pack sizes and minimum orders, with comparisons the buyer can review and reuse. Test that advantage with buyers before pricing a subscription. [Research and funding sources](../../research.md) · [SourcingHQ comparison workflow](https://sourcinghq.ai/tools/compare-supplier-quotes)

## First release

1. Start with an example or enter one purchase list. Load two supplier quotes using a QuoteProof CSV template or editable rows. Show import errors by row and preserve the original line.
2. Review suggested matches with the original supplier text visible. Accept, correct or leave each row unresolved. Record which attributes matter to the buyer, such as size, finish, material and folding mechanism.
3. Compare complete eligible quotes under the same cost basis. Show item subtotal, shipping, tax, order quantity and surplus independently. Ties are shown as ties. Compare a single line separately from an entire quote. Save and export the snapshot with its source rows and assumptions.

Use English text and countable units. A quote may specify any supported currency, but comparisons require a shared currency. Use explicit supplier-provided shipping and tax totals, including confirmed zero where applicable. Buyers can enter data from a PDF into the grid. Automatic PDF and image extraction, exchange-rate conversion, split awards and purchase execution belong after the pilot.

## How the comparison works

- **Matching:** Use exact SKU when it is unique and attributes agree. Then rank likely matches with semantic similarity using item descriptions. Display the original descriptions with candidate row IDs. The buyer confirms matches before they participate in price rankings. Duplicate SKU matches, uncertain matches and material conflicts require review. A known incompatible item can only be considered by recording the buyer's acceptance as a separate substitute, outside like-for-like ranking. An accepted source row can cover only one requested line in a comparison.
- **Pack math:** Every row has one explicit selling unit, a price per pack (a single item is a pack of one), and a units-per-pack count. Convert any minimum order to a minimum pack count and round up. Purchase the greater of that minimum and the number of packs needed. If maximum availability or a binding pack limit cannot meet it, flag the shortage. Keep requested, purchased and surplus units visible.
- **Money:** Represent money using integer minor units for the currencies explicitly supported in the first release. Validate decimal precision on import and block out-of-range values. Take tax and shipping from the buyer-confirmed quote totals. Record whether prices are tax inclusive or exclusive and whether shipping is included, added or unknown. Add each charge exactly once. Whole-quote rankings require complete quantities, a common currency, the same cost basis and confirmed charges. Missing amounts stay unknown, including tax for an incomplete quote.
- **Example:** Need 100 handles. A sells 12 per pack at ₹540. Nine packs deliver 108, with eight left over. With ₹300 shipping and taxes included, A costs ₹5,160. B sells 100 individual handles at ₹50 with shipping and tax included, for ₹5,000. B is cheaper by ₹160 despite A's lower per-handle price. If A's shipping is unknown, show the known ₹4,860 subtotal and leave the whole-quote ranking unresolved.
- **Failure recovery:** Manual matching, editing and calculation stay available if the model is slow or unavailable. Every revision opens a draft and invalidates decisions affected by edited quantities, descriptions or prices. Finalize against the current revision in a single database transaction. Retrying a save must return the same snapshot, and a stale comparison tab must ask the buyer to reload.

## Implementation

- **Next.js and TypeScript** for the comparison interface, login and saved review API. Keep the calculation engine as pure TypeScript functions, shared between preview and server-side finalization. [Next.js with Supabase](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
- **Supabase Postgres and Auth** for private comparisons, requested items, supplier quotes and rows, match decisions, and versioned export snapshots. Enforce owner isolation with database row-level security. The public demo opens synthetic data through the same matcher and calculator without a database write. Accept a private project only after sign-in.
- **Papa Parse (MIT)** for the CSV template. Validate headers, numeric fields, encoding, row count and size at intake. Escape user-supplied spreadsheet formulas in exported CSV. Keep original source rows attached to the project and omit their contents from logs. [Papa Parse](https://github.com/mholt/PapaParse)
- **Transformers.js and a pinned MiniLM model** as the first candidate for local semantic ranking. Run it in a browser worker and load it on demand. Compare it against exact SKU plus keyword overlap before committing. Saved project previews should remain usable while the model loads. Record the model version with the retained suggestions. [Transformers.js pipeline](https://huggingface.co/docs/transformers.js/pipelines) · [MiniLM model card](https://huggingface.co/Xenova/all-MiniLM-L6-v2)

## What must pass

The first prototype passed **5 of 6 synthetic cases**, the same score as the keyword baseline on those cases. It incorrectly matched stackable aluminum chairs to folding aluminum chairs. The trial used structured pack data and did not test CSV import, pricing, persistence or the proposed browser model. Use that chair example as a regression test and use a separate evaluation set for the browser model. [Prototype results](../../experiments/results.json)

| Verification | Pass condition |
|---|---|
| Calculator | Exact expected totals, quantities and surplus across at least 20 fixed cases. Include minimum order, partial quantity, ties, 0 charges, unknown charges and pricing precision. |
| Ranking | No ranked winner when a quote is incomplete, incompatible, mixed-currency or missing a charge needed for comparison. Raw quotes and reasons remain visible. |
| Match quality | Test at least 30 hand-labeled rows held out from development. Measure top-three recall, unresolved rows and manual review time against exact SKU plus keyword overlap. Target at least 90% top-three recall on eligible paraphrases with a measured advantage over the baseline. Conflicts and confirmed substitutes remain outside the like-for-like comparison. |
| Persistence | Save, reopen and export with the same decisions and totals. Repeated finalization creates one snapshot. A second account cannot view or modify the private comparison through direct links or the API. |
| Browser | Run a signed-out public example and a signed-in private comparison on desktop and mobile. Test malformed CSV, offline model load, manual correction and repeat export. |
| Pilot | Compare six permissioned quote sets across three buyers, using the buyer's reviewed spreadsheet as ground truth. Target 30% lower median review time, no material total errors in the trial, and at least two buyers who return with a second comparison. |

## Release sequence

- **12–13 December:** Build the sample, CSV import, editable rows and calculation engine. Work through the false-cheapest example before adding model suggestions.
- **14–15 December:** Add semantic suggestions, buyer confirmation and the private save flow. Verify the model against the baseline and complete account-isolation checks.
- **16 December:** Run the signed-out sample on the deployed build, test fresh CSV fixtures and prepare the GitHub README. Recheck account access and portfolio domain ownership early in the week.
- **17 December:** Record a 5–10 minute video covering the workflow, Aron reference, live demo, AI and remaining scope. Verify the public deployment, README, domain link and video in a signed-out session.
- **18 December:** Submission buffer. Capture known limits in the README. Continue the real-buyer pilot after the first release if recruiting needs more time.

The prior GitHub CLI status check found an invalid credential. Publication also depends on hosting access and control of the portfolio domain. The local app and tests can proceed while those are resolved.
