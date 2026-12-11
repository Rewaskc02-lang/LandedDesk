# Product selection for NewYproj

11 December 2026 · Recommendation: **BidDelta**

Build a pre-submission check for small interior fit-out contractors. An estimator loads the original scope, a single tender addendum, and the vendor quote or draft bid. BidDelta produces a review queue of changed requirements with the matching quote line, page references, and explicit gaps. The estimator confirms each finding or raises a clarification. The first buyer to test is a fit-out contractor who bids regularly and does their final review in PDFs and a spreadsheet.

## What the brief requires

The project is individual and due 18 December 2026. Select a startup or product funded or launched in the preceding six months, explain the problem, audience and business model, review a licensed open-source reference, and build an original full-stack product with meaningful AI. The final links are a working public deployment, public GitHub repo, a personal portfolio domain with a project link, and an accessible 5–10 minute YouTube video. The README needs the funding reference, source and license, screenshots, stack, AI implementation, installation instructions, live link, and future scope. [Challenge brief](https://groovy-harbor-371.notion.site/Assignment-8-AI-Powered-Startup-Replication-Challenge-432aad0730f180a999ace6331c6c8db1)

## Ranked options

Scores reflect product judgment for a solo builder with a clean workspace and a one-week launch window. I assumed no existing customer, production dataset, or API credentials. A credible pilot partner could change the ranking.

| Rank | Product | Recurring pain /25 | Differentiation /20 | One-week build /25 | Data and pilot access /20 | Room to grow /10 | Total |
|---|---|---:|---:|---:|---:|---:|---:|
| 1 | BidDelta | 23 | 15 | 22 | 14 | 9 | **83** |
| 2 | QuoteProof | 20 | 10 | 23 | 16 | 8 | **77** |
| 3 | ShiftBrief | 21 | 12 | 15 | 16 | 9 | **73** |

### 1. BidDelta

**Startup evidence.** Telamont announced admission to Y Combinator's Fall 2026 batch on 22 September. The company has a Launch YC announcement, and YC publishes its standard investment commitment. Telamont markets document risk detection and management to construction project teams, including general contractors and subcontractors, through a demo-led sale. Public pricing was unavailable on the company pages reviewed. Quotr is a corroborating example of funded preconstruction software. Its September 2026 announcement names the Berkeley SkyDeck Fund and Llama Ventures, and it publishes per-seat takeoff software prices and per-project estimation fees. [Telamont announcement](https://www.telamont.com/telamont-joins-y-combinator) · [Launch YC](https://www.ycombinator.com/launches/Wzh-telamont-sentry-for-errors-in-construction-documents) · [YC investment terms](https://www.ycombinator.com/deal) · [Telamont](https://www.telamont.com/) · [Quotr funding](https://quotr.ai/blog/quotr-raises-4m-seed/) · [Quotr pricing](https://quotr.ai/pricing)

**Where we can compete.** TenderDive already advertises addendum comparison, quote reconciliation, scope gaps, and evidence traceability. Togal addresses the related workflow of deciding which measurements and assumptions to revisit after an addendum. Our hypothesis is that a small fit-out estimator will pick a three-document, single-trade review they can run without onboarding. Test repeat use after the first tender before committing to a feature roadmap. The Indian MC² Foundation packet provides a real RFP, bill of quantities and corrigendum for intake evaluation. This corrigendum revises submission paperwork and leaves trade scope unchanged, so it is a useful negative fixture for scope extraction. For a positive benchmark, get a real trade-scope revision and a permissioned bid from an estimator. [TenderDive](https://www.tenderdive.com/) · [Togal’s pre-bid workflow](https://www.togal.ai/blog/pre-bid-rfis-in-construction) · [MC² Foundation tender packet](https://www.mc2plus.in/engagements/procurements/) · [Corrigendum](https://www.mc2plus.in/wp-content/uploads/2026/10/Corrigendum_01_MC2F-INT-FITOUT-2026-27-003.pdf)

**Product and business model.** Start with one English-language civil/interior trade, such as joinery. Label changes covered, quantity mismatch, explicit exclusion, or needs review. Open the evidence alongside the finding and let the estimator make the decision. Test pay-per-bid with occasional bidders and a small team plan with repeat bidders. Expansion follows the same buyer into reusable trade checklists and revision history.

**Open source.** PDF.js (Apache-2.0) is the browser PDF reader. Transformers.js (Apache-2.0) with a sentence-embedding model is a candidate for nearby clause retrieval. An embedding similarity alone cannot decide that a requirement was fulfilled. Benchmark any JavaScript inference implementation on its own. [PDF.js](https://github.com/mozilla/pdf.js) · [Transformers.js](https://github.com/huggingface/transformers.js) · [MiniLM model card](https://huggingface.co/Xenova/all-MiniLM-L6-v2)

### 2. QuoteProof

**Product.** Compare one purchase request with two vendor quotes for small buyers. Match parts across supplier naming, reconcile pack sizes, surface absent items, and keep mixed currencies out of a winner comparison. The practical niche is recurring orders where pack conversions and a reusable audit trail matter. Start from pasted rows or CSV with the unit count supplied, then earn more input formats. Offer a lightweight team plan if repeat purchasing turns out to justify it. SourcingHQ already offers free quote comparison and flags pack-size or currency differences, so commodity comparison has little room on its own. [SourcingHQ comparison](https://sourcinghq.ai/tools/compare-supplier-quotes)

**Startup evidence and technology.** Aron launched on 14 September with $8 million announced across seed and pre-seed. It sells procurement workflow automation to mid-market and enterprise procurement teams, with a demo-led motion and no public pricing found on the reviewed site. Unsiloed AI provides a complementary document-intelligence example, with a $7.5 million seed reported on 18 November and usage-based pricing for enterprise document parsing. Docling (MIT for its codebase) is an open-source path to multi-format parsing later. [Aron launch and funding](https://www.globenewswire.com/news-release/2026/09/14/3361376/0/en/founded-by-apple-s-ex-head-of-worldwide-logistics-procurement-aron-launches-with-first-ai-chief-of-staff-for-procurement-teams-and-raises-8-million-in-funding-from-menlo-ventures-and-storm-ventures.html) · [Aron product](https://www.aron.ai/) · [Unsiloed funding and pricing](https://techcrunch.com/2026/11/18/felicis-leads-7-5m-bet-on-unsiloed-ai-to-make-enterprise-documents-usable-by-ai-agents/) · [Docling](https://github.com/docling-project/docling)

### 3. ShiftBrief

**Product.** Turn an outgoing hostel or small hotel's shift notes into a short list of confirmed handover tasks with the source sentence and an acknowledgement from the incoming shift. Start with pasted transcripts, then validate a short voice recording on the devices staff actually use. Test per-property pricing only after teams use it across several handovers. hotelkit already offers digital handovers and task coordination. The initial hypothesis is that a faster voice-to-acknowledgement flow could work at smaller properties. [hotelkit collaboration](https://hotelkit.net/products/collaboration/)

**Startup evidence and technology.** Relay raised $36 million announced on 30 September. It sells connected frontline radios with cloud software and quotes pricing based on customer needs. Its release identifies structured records from voice as part of the opportunity, including industrial and hospitality buyers. The proposed software can start with a transcript. Whisper.cpp (MIT) is a candidate for audio ingestion. [Relay funding](https://www.prnewswire.com/news-releases/relay-raises-36-million-in-new-funding-from-industry-leaders-to-drive-frontline-safety-productivity-and-operational-intelligence-302893591.html) · [Relay pricing](https://relaypro.com/pricing/) · [Whisper.cpp](https://github.com/ggml-org/whisper.cpp)

## Other candidates considered

| Candidate | Why it did not make the shortlist |
|---|---|
| Docupath | A verified $3 million July seed. Generic document extraction would compete with several funded APIs and is hard to validate as a business without a downstream job. [Company announcement](https://docupath.ai/news/docupath-raises-3-million-to-accelerate-european-expansion-and-product-development) |
| Quotr-style automated takeoff | An attractive funded problem, but reading drawings and verifying measurements require more infrastructure and labeled trade data. [Quotr pricing and features](https://quotr.ai/pricing) |
| Desible.ai-style live voice agent | A locally relevant October funding example. Real-time conversation, telephony and enterprise workflows add dependencies before the core value can be demonstrated. [FT Partners funding review](https://ftpartners.com/eecwih1bhiad/129s7YTGwW9Di7BNnB8KZY/8a88c57d908b99e6a00ba50f05c290e0/FT_Partners_FinTech_November_2026.pdf#page=124) |
| Punctua-style enterprise AI rollout | A verified December launch with backing from Lightspeed and Anthropic. The broad deployment problem requires enterprise access to test well. [Axios launch coverage](https://www.axios.com/2026/12/09/anthropic-lightspeed-punctua-ai-startup) |

## Experiments

I ran 18 hand-labeled synthetic cases with Apple’s on-device model. Each case asked the model to choose a source line or abstain. Simple rules then handled the synthetic quantities, currencies, exclusions and status markers. A full pass required both the expected line and the expected outcome. The keyword column reports correct line selection. The second prompt required the model to describe mismatches before selecting a line. Both prompts used the same cases. [Fixtures](experiments/cases.json) · [Runner](experiments/run.swift) · [Final output](experiments/results.json)

| Product | Keyword matches | First model pass | Final model pass | What failed in the final run |
|---|---:|---:|---:|---|
| BidDelta | 1/6 | 3/6 | **4/6** | Picked a wall-panel line over a ceiling-panel shortage. Matched corridor storage to reception storage. Both cases incorrectly returned coverage. |
| QuoteProof | 5/6 | 5/6 | **5/6** | Chose stackable aluminum chairs for folding aluminum chairs. The fixture returned needs review because there was no matching pack data, but the evidence selection was wrong. |
| ShiftBrief | 3/6 | 3/6 | **5/6** | Treated a working television as proof of a repaired remote. |

BidDelta exercised searchable PDF text extraction with PDFKit using 18 synthetic pages. The revised scope line was supplied directly. Automatic original-versus-addendum extraction, OCR, and browser PDF.js integration remain untested. QuoteProof received already structured pack data and did not exercise quote parsing or a full procurement comparison. ShiftBrief began with text and did not exercise recording, transcription, accents, or audio noise. The public tender was reviewed as research. The tests show specific failure modes on a small development set. A separate pilot dataset is needed for accuracy and time-savings estimates.

BidDelta’s first release should use AI to propose relevant evidence. Independent checks should flag location, unit, quantity and scope conflicts. The coverage status should become confirmed only through an estimator decision, even when the proposed evidence looks plausible.

## What would justify making BidDelta our main project

Recruit three estimators who bid on small fit-outs. Run five permissioned packets with a separately agreed answer key. Compare BidDelta with the ordinary review process, logging time, missed material changes and false coverage. Alternate which workflow is used first and use comparable packets to limit the effect of seeing an answer twice. Proceed if median review time drops by at least 30% in the trial, no material omission is silently marked covered, and two estimators request a second live bid review.

If fit-out users and packets are inaccessible but a buyer can provide recurring vendor quotes, choose QuoteProof. If the team already has access to a property willing to pilot within several shifts, ShiftBrief merits re-ranking. Prioritize verified repeat use over polishing the demo.

For the first release, keep the demo packet synthetic and the upload flow private. Use Next.js and Supabase Postgres for the review queue, user decisions and evidence references. Put the public demo, GitHub README, personal domain and video into the release checklist early. The current GitHub CLI credential failed its status check. GitHub publication, the portfolio domain and the video remain open delivery items. [Supabase Next.js guide](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs) · [Implementation plan](tasks/plan.md) · [Checklist](tasks/todo.md)
