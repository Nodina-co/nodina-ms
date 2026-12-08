# Editorial plan — NODINA journal, FR and EN

Status: **approved 2026-10-26** (proposed the same day from [research/research-report.md](../research/research-report.md) and [research/clusters.md](../research/clusters.md); accepted by Chloe Alpert as operator, cluster order and queues unchanged). This is the active publishing plan. Rules in [editorial-rules.md](editorial-rules.md) apply to every item below. Each post still goes through a brief and JD's review before it is published; the plan fixes topics and order, not publication dates.

Objective (from [goals.md](goals.md)): qualified project requests. The journal serves that by earning visits from buyers who are deciding something, and by being the page an assistant cites when a buyer asks it. Traffic is a means; the measure is contact requests that pass qualification.

## 1. How the queues work

Two independent queues, one per language. They are **not** translations of each other. "Write the next post" means: take the next unwritten item in the FR queue and the next unwritten item in the EN queue. An item can be skipped or reordered by JD; the change is logged in [decisions.md](decisions.md). A topic may appear in both queues (PoC → production does); the two posts are written separately for their own market and SERP, and share only the `key` in front matter so the language switch links them.

Cadence: one post per language per week for the first eight weeks, then every two weeks, with the gained time going to the page work in §4. A week without a post that meets §2 is a week without a post; the cadence never overrides the rules.

Order within each queue follows the cluster score, then adjusted for: what the site can already prove (facts in [product-truth.md](product-truth.md) and [claims.csv](claims.csv)), seasonal relevance (AI Act dates, e-invoicing calendar), and alternation between the two offers so neither waits more than two posts.

## 2. Rules for a post (what makes it rankable and citable)

Everything in [editorial-rules.md](editorial-rules.md), plus:

1. **One query, one answer.** Each post has a primary query from [research/keywords.csv](../research/keywords.csv) and answers it in the first 60 words, in a sentence that stands alone when quoted. Secondary queries become H2s or FAQ entries, worded as the searcher words them.
2. **Definition first.** Any term in the title gets a one-sentence definition in the opening (assistants quote definitions more than anything else). Glossary-type posts carry `DefinedTerm` schema.
3. **One dated statistic with a primary source, or none.** Never a recycled "80 %". Link the report, name the year, say what was measured.
4. **A comparison table or a checklist** where the question is a decision. Both sides' strengths stated; no competitor named negatively.
5. **A hypothetical example, labelled as such**, until a client case is approved. No invented metrics, clients or results (editorial rule 4).
6. **Author and date.** Jean-David Collard as author with `Person` schema linked to the about block; `datePublished` and `dateModified` equal the `article:` meta dates.
7. **FAQ block** of three to six questions in the searcher's words, marked up `FAQPage`.
8. **Internal links**: to the offer page the post serves, to one other post, and to Contact with the page's natural CTA ("Which process should go first?", "How many engineers do you need?").
9. **Length by intent**: decision and guide posts 1,200–1,800 words; definitions 600–900; opinion pieces 800–1,200. No padding.
10. **What we do not write**: tool listicles, "top 10 agences", city pages, anything that needs a price or a client number we do not have.
11. **Human voice, no machine fingerprint** (added 2026-10-27). No em dashes anywhere in a post, title, description or social text; use a comma, a full stop or parentheses. Vary sentence length on purpose and let a few sentences run long, the way someone explains a thing they know well in one breath, instead of cutting everything to the same clipped rhythm. Nothing that reads as generated: no "In today's fast-paced world", no "it's important to note", no "delve", no "landscape", no triads of adjectives, no bullet lists where a paragraph would do, no closing summary that restates the post, no "In conclusion". No disclosure, badge, metadata, hidden text, or boilerplate that marks the text as AI-assisted; the author on the page is Jean-David Collard and the text is his to sign. The pre-publish check greps the post for `—` and for the phrases above and fails on any hit.

Before writing, a brief in `content/briefs/<slug>.md` states: primary and secondary queries, the question forms, the must-contain facts from the cluster, the sources to cite, the CTA, and the internal links. The brief is reviewed by JD when it contains any claim about NODINA that is not already in [claims.csv](claims.csv).

## 3. The queues

Formats: **guide** (how-to with checklist), **decision** (comparison table), **definition** (glossary-style), **opinion** (first-hand reasons, sourced). Target slugs are proposals; the brief fixes them. Cluster IDs refer to [research/clusters.md](../research/clusters.md).

### 3.1 French queue

| # | Working title | Primary query | Cluster | Format | Serves | Must-have facts and sources |
|---|---|---|---|---|---|---|
| 0 | Comment choisir le premier processus à automatiser *(published 2026-10-26)* | quel processus automatiser | F02 | guide | Conseil IA | — |
| 1 | Passer un POC IA en production : ce qu’il faut vérifier avant de construire *(published 2026-10-28)* | passer un POC IA en production | F07 | opinion + checklist | Conseil IA | First-hand blocking reasons; pre-build checklist; MIT NANDA 2025 / Gartner figures linked and qualified; what handover includes |
| 2 | Comment choisir une agence IA : sept questions avant de signer *(published 2026-11-05)* | comment choisir une agence IA | F01 | decision | Conseil IA | One-sentence definitions; the seven questions; what a proposal contains; "classements" are self-published |
| 3 | Ce qui fait le prix d'un projet IA (sans grille tarifaire) *(published 2026-11-10)* | combien coûte un projet IA | F09 | guide | Conseil IA | Cost drivers; build vs run; how NODINA prices (proposal, no equity, no fees); compute the cost of the problem today |
| 4 | Factures et documents : OCR ou LLM, et où mettre le contrôle humain *(published 2026-11-17)* | traitement de documents IA | F04 | guide | Conseil IA | IDP definition; OCR vs LLM table; checkpoint pattern; e-invoicing calendar linked (impots.gouv.fr) |
| 5 | Où héberger un LLM d’entreprise pour garder la maîtrise des données ? *(published 2026-11-25)* | intégrer un LLM dans son entreprise | F08 | decision | Conseil IA | Three hosting options compared; DPA and training-exclusion clauses; CNIL fiches linked; "pas un cabinet d'avocats" |
| 6 | Agence IA ou freelance : comment renforcer son équipe produit ? *(published 2026-12-01)* | agence IA ou freelance | F10 + F11 | decision | AI-native Teams | Six-criteria table; embedded team described factually; three-week timeline with conditions; IP and access terms |
| 7 | Quand faut-il un agent IA en entreprise ? *(published 2026-12-08)* | agent IA entreprise | F06 | decision | Conseil IA | Definitions (assistant, agent, workflow agentique); variability × cost-of-error rule; checkpoint; risks with mitigations |
| 8 | Développeur AI-native : définition, et ce que nous examinons | développeur AI-native | F12 | definition | AI-native Teams | Definition sentence; context / verification / evaluation; NODINA Select six dimensions; METR 2025 and DX/Jellyfish studies dated |
| 9 | RAG en entreprise : un assistant interne sur vos documents, ce que ça demande vraiment | RAG entreprise | F05 | guide | Conseil IA | Definition; sources, droits d'accès, jeu d'évaluation, propriété; why ten PDFs is not a system; cost drivers |
| 10 | Cahier des charges d'un projet IA : ce qu'il doit contenir (modèle) | cahier des charges projet IA | F09 | guide + template | Conseil IA | Usable checklist; success criteria; data and access section; links to post 3 |
| 11 | Évaluer une IA avant la mise en production : tests, jeu d'évaluation, hallucinations | évaluer une IA | F13 | guide | Conseil IA | Evaluation set owned by the business; offline/online; human sampling; thresholds in the proposal |
| 12 | Intégrer l'IA dans une ETI : par où commencer | intégrer l'IA dans une ETI | F03 | guide | Conseil IA | Sponsor / data / measurability test; ETI vs PME difference; France Num and Bpifrance linked, dated |
| 13 | IA sur mesure ou outil du marché : comment trancher | développement IA sur mesure | F15 | decision | Conseil IA | Five criteria; "if a tool does the job we say so"; ownership; no superiority claim |
| 14 | Automatisation IA, RPA ou no-code (n8n, Make) : quand faut-il coder | automatisation IA vs RPA | F02 | decision | Conseil IA | Three approaches compared; when no-code is enough; when it breaks |
| 15 | Évaluer un développeur senior quand l'IA écrit une partie du code | évaluer un développeur | F14 | guide | AI-native Teams | Six criteria groups; work samples over puzzles; how AI use is observed; no acceptance rates |
| 16 | AI Act : ce qui change pour un projet IA interne, et à partir de quand | AI Act entreprise | F08 | guide | Conseil IA | Risk tiers; official application dates linked (eur-lex); obligations for deployers; "pas un avis juridique" |
| 17 | Pourquoi des ingénieurs en Europe et en Amérique latine | développeurs Amérique latine | F11 | definition | AI-native Teams | Time-zone overlap facts; selection across regions (site FAQ); no availability promises |

### 3.2 English queue

| # | Working title | Primary query | Cluster | Format | Serves | Must-have facts and sources |
|---|---|---|---|---|---|---|
| 0 | How to pick the first process to automate *(published 2026-10-26)* | which processes to automate | E03 | guide | AI Consulting | — |
| 1 | Why AI pilots stall before production, and what we check before building *(published 2026-10-28)* | ai poc to production | E07 | opinion + checklist | AI Consulting | First-hand reasons; pre-build checklist; MIT NANDA 2025, Gartner, RAND figures linked with caveats; what handover includes |
| 2 | What is an AI-native engineer? *(published 2026-11-05)* | ai native engineers | E12 | definition | AI-native Teams | `DefinedTerm`; AI-native vs AI-enabled vs AI engineer; context / verification / evaluation; METR 2025 RCT and DX reports dated; NODINA Select lens |
| 3 | How to evaluate an AI consulting firm: the questions to ask before you sign *(published 2026-11-10)* | how to choose an ai consulting company | E01 | decision | AI Consulting | Provider-type definitions; questions; red flags; what a proposal contains; when NODINA is not the fit |
| 4 | What drives the cost of an AI project *(published 2026-11-17)* | how much does an ai project cost | E09 | guide | AI Consulting | Cost drivers; build vs run; pricing models explained; NODINA's model; ROI from the cost of the problem; external benchmarks linked, not restated |
| 5 | Staff augmentation vs outsourcing vs an embedded senior team *(published 2026-11-25)* | hire vs outsource developers | E10 | decision | AI-native Teams | Six-criteria table; embedded model facts (week three, your repos, no equity); TCO logic with public salary sources linked; exit terms |
| 6 | OCR or LLM for invoices and contracts? Where to put the human check *(published 2026-12-01)* | ai document processing | E04 | guide | AI Consulting | IDP definition; OCR / template IDP / LLM table; thresholds, exception queue, sampling; ERP integration; hypothetical numbers labelled |
| 7 | What does it take to build enterprise RAG that employees can rely on? *(published 2026-12-08)* | enterprise rag | E05 | guide | AI Consulting | Definition; four decisive factors; why "train on our data" is usually wrong; evaluation; run cost drivers |
| 8 | When an AI agent is the wrong answer | ai agents for business | E06 | decision | AI Consulting | Definitions; variability × cost-of-error rule; checkpoint patterns; what agents are bad at, dated; HN production lessons linked |
| 9 | Private LLM options compared: API with a DPA, private cloud, on-prem | integrate llm into business | E08 | decision | AI Consulting | Data path, capability, cost, operations per option; DPA / retention / training exclusion; OWASP LLM Top 10 linked |
| 10 | How to hire AI engineers in 2026: roles, red flags, evaluation | hire ai engineers | E11 | guide | AI-native Teams | Role definitions; red flags; NODINA Select; one-week approval, week-three start with conditions; time zones |
| 11 | AI coding tools for engineering teams: adoption that works beyond solo use | ai coding tools for engineering teams | E12 | guide | AI-native Teams | Policy, review, measurement steps; evidence read honestly (METR vs DX/Google); tools as dated examples |
| 12 | Build, buy, or assemble: a decision framework for AI | build vs buy ai | E02 | decision | AI Consulting | Five criteria; custom LLM vs custom system; ownership at the end |
| 13 | How to scope an AI project: what a proposal must contain | how to scope an ai project | E09 | guide + template | AI Consulting | Scoping checklist; success criteria; data and access; links to post 4 |
| 14 | LLM evals for a business system: what to measure before and after launch | llm evaluation | E13 | guide | AI Consulting | Evaluation set owned by the business; offline/online; LLM-as-judge limits; hallucination controls; hypothetical rubric |
| 15 | How we evaluate senior engineers when AI writes the code | how to evaluate software engineers | E14 | guide | AI-native Teams | Six dimensions; work samples; observing AI use; peer review by CTOs; HN hiring-signal threads linked |
| 16 | The EU AI Act for an internal AI project: what applies, from when | eu ai act compliance | E08 | guide | AI Consulting | Risk tiers; deployer obligations; official dates linked; minimal governance checklist; "not legal advice" |
| 17 | AI automation for a mid-sized company: a 90-day roadmap | ai automation for mid-sized companies | E03 | guide | AI Consulting | Phases matching the site's process; what to measure; RPA / no-code / AI compared |

## 3b. Publishing checklist (every post, every time)

Rule added 2026-10-26 by the operator. Applies to every post in either queue, in this order. The assistant runs the steps and writes the hand-offs to JD in the chat; nothing here is automatic.

1. **Build, review, deploy.** Brief approved, post written to the §2 rules, `npm run build` passes, JD has reviewed the draft, the release is deployed by the usual procedure. The post is live before any step below.

2. **Show JD the raw URL.** Print the full public URL on its own line, for example `https://nodina.com/fr/blog/<slug>/`, and say explicitly: *this is the URL to paste into Google Search Console → URL inspection → Request indexing* (one language version at a time; each locale has its own URL). Search Console has no API for this on a new property, so JD does it by hand.

3. **Submit to IndexNow.** IndexNow is installed: the ownership key is in `tools/forms/production/.local/indexnow-key.txt` (gitignored) and the key file is published at the site root by `build-release.py`. Give JD a ready-to-paste command, with the key read from the file so it is never typed into the chat:

   ```bash
   curl -s -o /dev/null -w "%{http_code}\n" "https://api.indexnow.org/indexnow?url=https://nodina.com/fr/blog/<slug>/&key=$(cat tools/forms/production/.local/indexnow-key.txt)"
   ```

   One command per URL (FR and EN are separate URLs). `200` or `202` means received; it does not prove indexation. Bing, Yandex, Seznam and Naver share the submission. Log the response code in §8 of this file.

4. **Ask about LinkedIn.** Ask JD, in one line: *"Add this post to the NODINA LinkedIn page queue?"* Do nothing on LinkedIn without a yes.

   On yes, a browser agent schedules the post on the NODINA company page, <https://www.linkedin.com/company/nodina> (not JD's personal profile), as the next free slot in the LinkedIn schedule:
   - **Slots:** Tuesdays and Thursdays, 08:00 Europe/Paris, for every post type. Never two items in one slot; never a third slot in a week. The next free slot is the first Tuesday or Thursday after the last scheduled item (or after today if the queue is empty).
   - **Content:** the post's language is the post's language. Text written from the post's first-60-word answer, two to four lines, no hashtags beyond two, link to the raw URL, no claim that is not in the post. The link preview uses the auto-generated Open Graph image; no separate image is made.
   - **Tool:** LinkedIn's native scheduler on the company page ("Schedule post"). The agent reports back the scheduled date and time it set and the queue position; JD can verify in the page's Scheduled posts view. The agent never publishes immediately and never edits or deletes an existing scheduled item.
   - **Log** the slot in §8 of this file with the post key and language.

5. **Record it.** `content/publication.json` row and PLAN.md table updated with the real date; §8 log line: date, key, language, URL, IndexNow code, LinkedIn slot or "declined".

What this checklist does not do: it never requests indexing of a page that is not deployed, never submits URLs in bulk "by principle" (see SUMMARY.md), and never posts to LinkedIn, Clutch or any directory without JD's explicit yes for that item.

### November LinkedIn posts

JD supplied a screenshot of LinkedIn Content engagement on November 24. The selected reporting period is November 9–23. The post dates below come from the “Posted by” rows. The November 24 post is visible with dashes in its metrics. JD confirmed 08:00 Europe/Paris as the scheduled time for the November 17, 19, 24 and 26 posts. The screenshot shows publication dates only.

| LinkedIn date | Article | Language | Status | Impressions shown | Clicks shown |
|---|---|---|---|---:|---:|
| 2026-11-10 | Comment choisir une agence IA | FR | Published | 12 | 0 |
| 2026-11-12 | What is an AI-native engineer? | EN | Published | 7 | 0 |
| 2026-11-17 | Ce qui fait le prix d'un projet IA | FR | Published | 11 | 0 |
| 2026-11-19 | How to evaluate an AI consulting firm | EN | Published | 18 | 1 |
| 2026-11-24 | Factures et documents : OCR ou LLM, et où mettre le contrôle humain | FR | Published | Unavailable | Unavailable |
| 2026-11-26 | What drives the cost of an AI project | EN | Scheduled by JD | | |

## 4. Page work the research justifies (not posts)

| Work | Why | Cluster |
|---|---|---|
| Author page for Jean-David Collard with `Person` schema, `sameAs` (LinkedIn, personal site, Google Scholar if public), photo with permission | Every citation and every post points at one entity; assistants ask for proof of seniority | all |
| "How it is priced" section on both offer pages (model, what is included, what is not; no figures) | Pricing is the second most visited page type; rule forbids figures, not explanation | F09 / E09 |
| Glossary entries: AI-native engineer, agent vs workflow, RAG, IDP, staff augmentation, régie (FR), POC | Definitions are the most-quoted sentence type | E12, F12, F05/E05, F04/E04, F11/E11 |
| Comparison page (EN): embedded AI-native team vs staff augmentation vs outsourcing vs hiring, with a verified-facts table | Perplexity builds its answers from vendor comparison pages | E10 |
| FAQ hub per language collecting every FAQ entry from posts and pages, `FAQPage` schema | Question queries and assistant matching | all |
| Blog category pages with an intro and `ItemList` (Conseil IA / AI Consulting; AI-native Teams) | Hub structure already planned in site-architecture.md | — |
| OG images: nothing to do, generated at build | — | — |

## 5. What stays out until the facts exist

Case studies (need client permission and numbers with scope), pricing figures, acceptance rates or candidate counts for NODINA Select, "top agencies" rankings, city or country landing pages, anything presenting the follow-up schedule in the operating guide as approved dates.

## 6. Off-page targets (where assistants look)

From the 26 October observations in [research/ai-queries.md](../research/ai-queries.md): **France Num** directory listing (francenum.gouv.fr, "Trouvez une solution IA" / Activateur) is the dominant source for French provider questions; **Clutch** and **Crunchbase** profiles with the canonical description; a **LinkedIn company page** with the same description; the agency roundups that cite peers (Castelis, Digitiz, o137, La Fabrique du Net, Claude Partners) once NODINA has three published posts to point at. Each listing uses the canonical description from [product-truth.md](product-truth.md) word for word. Requests for inclusion are sent by JD, not by the site.

## 7. Measurement

From the first Search Console export (around 6 November): impressions and clicks per post, queries with impressions and no clicks (become FAQ entries), posts ranking 5–20 (strengthen first). From GA4: contact form views and `generate_lead` events with the journal page as the landing or prior page, read with the limits in [analytics.md](analytics.md). From the assistant protocol: citations of nodina.com per prompt, re-run quarterly. A post is reviewed after 28 days and again after 90; nothing is judged earlier.

## 8. Log

- 2026-12-08 — JD approved publication of [Quand faut-il un agent IA en entreprise ?](https://nodina.com/fr/blog/agent-ia-entreprise-quand/) and [What does it take to build enterprise RAG that employees can rely on?](https://nodina.com/en/blog/enterprise-rag-what-it-takes/). Both live and verified. IndexNow HTTP 200 (FR) and 200 (EN). JD confirmed requesting indexing of both URLs in Google Search Console; actual indexing still to be verified. JD will schedule both LinkedIn posts; the slots discussed are December 15 (FR) and December 17 (EN) at 08:00 Europe/Paris. [Publication report](../reports/posts-publication-20261208.md).

- 2026-12-08 — JD requested the weekly drafts. [FR #7 brief](briefs/agent-ia-entreprise-quand.md) covers agents versus fixed workflows (F06). [EN #7 brief](briefs/enterprise-rag-what-it-takes.md) covers enterprise RAG (E05). Both articles are dated for preparation and await JD’s review with `draft: true`. Sources C275–C277.

- 2026-12-01 — JD approved publication of [Agence IA ou freelance : comment renforcer son équipe produit ?](https://nodina.com/fr/blog/regie-esn-equipe-integree/) and [OCR or LLM for invoices and contracts? Where to put the human check](https://nodina.com/en/blog/llm-vs-ocr-document-extraction/). Both live and verified. IndexNow HTTP 200 (FR) and 200 (EN). JD reports scheduling both LinkedIn posts himself. The proposed slots were December 8 (FR) and December 10 (EN) at 08:00 Europe/Paris. JD confirmed that he requested indexing for both articles in Google Search Console. [Report](../reports/posts-publication-20261201.md).

- 2026-12-01 — JD requested the weekly drafts. [FR #6 brief](briefs/regie-esn-equipe-integree.md) pairs with published EN #5 through `engineering-team-models`. [EN #6 brief](briefs/llm-vs-ocr-document-extraction.md) pairs with published FR #4 through `document-extraction`. Both articles are dated for preparation and await JD’s review with `draft: true`.

- 2026-11-25 — JD approved publication of [FR #5](https://nodina.com/fr/blog/integrer-llm-entreprise-donnees/) and [EN #5](https://nodina.com/en/blog/staff-augmentation-vs-outsourcing-vs-embedded-team/). Both live and verified. IndexNow HTTP 200 for each URL. Google Search Console manual request pending. JD confirmed that he scheduled both LinkedIn posts himself. The slots discussed were December 1 (FR) and December 3 (EN) at 08:00 Europe/Paris. [Publication report](../reports/posts-publication-20261125.md).

- 2026-11-24 — FR #5 [hosting a business LLM](briefs/integrer-llm-entreprise-donnees.md) and EN #5 [choosing an engineering team model](briefs/staff-augmentation-vs-outsourcing-vs-embedded-team.md) drafted at JD’s request. Both await editorial review with `draft: true`. Research and preparation date: November 24.

- 2026-11-24 — JD shared the LinkedIn Content engagement screenshot confirming publication of the five November 10–24 posts listed above. The November 26 English cost article remains scheduled.

- 2026-11-17 — JD confirmed the LinkedIn mapping and time ("oui je confirme"): `document-extraction` FR on Tuesday 2026-11-24 and `ai-project-cost` EN on Thursday 2026-11-26, both at 08:00 Europe/Paris (CET, UTC+1), on the NODINA company page. Scheduled by JD, not independently verified; not yet published.
- 2026-11-17 — JD confirmed in chat that he requested Google indexing in Search Console for https://nodina.com/fr/blog/traitement-documents-ia/ and https://nodina.com/en/blog/what-drives-ai-project-cost/. Manual request confirmed by JD, not independently verified; indexation not confirmed.
- 2026-11-17 — JD confirmed in chat that he scheduled the LinkedIn relays for the November 17 articles himself, on November 24 and 26, 2026: `document-extraction` FR https://nodina.com/fr/blog/traitement-documents-ia/ and `ai-project-cost` EN https://nodina.com/en/blog/what-drives-ai-project-cost/. Time and date-to-article mapping not stated (presumed FR Tuesday 24, EN Thursday 26, 08:00 Europe/Paris, to confirm). Confirmation supplied by JD, not an independent browser verification; no LinkedIn action by the agent. Status: scheduled, not yet published.
- 2026-11-17 — `document-extraction`, FR, https://nodina.com/fr/blog/traitement-documents-ia/ ; `ai-project-cost`, EN, https://nodina.com/en/blog/what-drives-ai-project-cost/ : published after JD's approval, Cloudflare version `b5236de6-ff2d-4b1b-9f9f-2708e36d1505` at 100 %. Verified at 21:41:53 Europe/Paris: 21 resources HTTP 200, byte-identical to the frozen artifact; 30 sitemap URLs, 10 RSS items, author/date/FAQ verified, `ai-project-cost` alternates now reciprocal (FR #3 and EN #4). 60 tests and 30-page audit pass. IndexNow HTTP 200 at 20:42:10 UTC (FR) and 20:42:11 UTC (EN); indexation not confirmed. Google Search Console handoff manual. LinkedIn: handled by JD himself on his own initiative; no slot recorded and no LinkedIn action by the agent (first free plan slots: Tuesday 2026-11-24 and Thursday 2026-11-26, 08:00 Europe/Paris). [Report](../reports/posts-publication-20261117.md).
- 2026-11-17 — JD approved FR #4 and EN #4 and their publication with “Go pour publication sur le site. je me charge des publications LinkedIn”. Approved bodies preserved; slug `traitement-documents-ia` retained and no NODINA pricing-model sentence added, as reviewed. Only change: a non-breaking space before the colon of the FR title, so the OG image no longer starts a line with “:”. `draft: false`, publication rows dated November 17.
- 2026-11-17 — JD requested this week's two articles ("Go"). FR #4 (`traitement-documents-ia`, F04, key `document-extraction`) and EN #4 (`what-drives-ai-project-cost`, E09, key `ai-project-cost`) drafted with briefs; primary sources checked November 17 and registered as C266–C269. Both remain `draft: true`; the date is a preparation date, with text, signature, slugs and publication awaiting JD's review. FR slug departs from the keywords.csv target (`automatiser-traitement-factures-llm`) because the article covers more than invoices; to confirm. EN #4 does not state which pricing model NODINA uses (not recorded); question left to JD in the brief. No public price, client result or automation rate invented. No deployment, indexing submission or LinkedIn action; the November 17 and 19 slots are taken, so a relay for either article could start Tuesday 2026-11-24 at the earliest, after a separate yes. Next unwritten items: FR #5 (LLM hosting and data) and EN #5 (staff augmentation vs outsourcing vs embedded team).
- 2026-11-10 — JD confirmed manual LinkedIn scheduling on the NODINA company page: `ai-project-cost`, FR, https://nodina.com/fr/blog/prix-projet-ia/ ; IndexNow HTTP 200 received; LinkedIn scheduled for Tuesday 2026-11-17 at 08:00 Europe/Paris (CET, UTC+1). Confirmation supplied by JD in this chat, not an independent browser verification. Blog article remains published November 10; LinkedIn publication is still scheduled.
- 2026-11-10 — JD confirmed manual LinkedIn scheduling on the NODINA company page: `choosing-an-ai-partner`, EN, https://nodina.com/en/blog/how-to-evaluate-ai-consulting-firm/ ; IndexNow HTTP 200 received; LinkedIn scheduled for Thursday 2026-11-19 at 08:00 Europe/Paris (CET, UTC+1). Confirmation supplied by JD in this chat, not an independent browser verification. Blog article remains published November 10; LinkedIn publication is still scheduled.
- 2026-11-10 — JD requested ready-to-copy LinkedIn posts for FR `ai-project-cost` and EN `choosing-an-ai-partner`, to schedule manually on the NODINA company page. Proposed dates: Tuesday November 17 (FR) and Thursday November 19 (EN), 08:00 Europe/Paris (CET). These leave November 12 for the previously planned AI-native engineer relay. Queue not inspected; dates are proposals, not confirmed free slots or scheduled posts. Final copy and manual handoff in [publication report](../reports/posts-publication-20261110.md#relais-linkedin-programmés-par-jd). No LinkedIn action by the agent.
- 2026-11-10 — FR #3 (`ai-project-cost`, FR), https://nodina.com/fr/blog/prix-projet-ia/ ; EN #3 (`choosing-an-ai-partner`, EN), https://nodina.com/en/blog/how-to-evaluate-ai-consulting-firm/ : published after JD's approval, Cloudflare version `13311038-bdc5-44bd-a9fa-585850a2c35e` at 100 %. Verified at 17:14:35 Europe/Paris: 16 resources HTTP 200, byte-identical to the frozen artifact; 28 sitemap URLs, 8 RSS items, author/date/visible FAQ and reciprocal agency language links verified. 57 tests and 28-page audit pass; approved bodies unchanged. IndexNow HTTP 200 received separately at 16:15:47 UTC (FR) and 16:15:48 UTC (EN); indexation not confirmed. Google Search Console handoff remains manual; LinkedIn awaiting JD's decision for these two new articles, no slot assigned. [Report](../reports/posts-publication-20261110.md).
- 2026-11-10 — JD approved both #3 articles and publication with “Les deux articles sont validés, go pour publication.” Approved bodies and signature preserved; `draft: false`, publication rows prepared for November 10. Build, deployment and indexing results to be recorded after verification. No LinkedIn approval inferred for these two new items.
- 2026-11-10 — JD requested this week's two articles for review. FR #3 (`prix-projet-ia`, F09) and EN #3 (`how-to-evaluate-ai-consulting-firm`, E01) drafted with briefs and primary sources checked on November 10. Both remain `draft: true`; the date is a preparation date, with text, signature and publication awaiting JD's review. No public price range, client result or economic guarantee invented. The English agency article shares `choosing-an-ai-partner` with published FR #2 but remains excluded from public language alternates while a draft. No deployment, indexing submission or LinkedIn action. Next unwritten items: FR #4 (documents, OCR or LLM) and EN #4 (AI project cost). EN #4 remains the future counterpart of FR #3; the French AI-native engineer article remains FR #8.
- 2026-11-05 — JD requested the next two posts for review. FR #2 (`choisir-agence-ia`, F01) and EN #2 (`what-is-an-ai-native-engineer`, E12) drafted with briefs and checked primary sources. Both remain `draft: true`; dates are drafting dates, with publication and signature awaiting JD's review. METR's February 2026 update is included to qualify the older productivity result. No publication, indexing submission or LinkedIn scheduling. Next unwritten items: FR #3 (AI project cost) and EN #3 (choosing an AI consulting firm). Counterparts remain EN #3 for the agency topic and FR #8 for the AI-native engineer topic; their order is unchanged.
- 2026-10-26 — Plan proposed from Phase 3 research.
- 2026-10-27 — Rule 11 added (§2): no em dashes, deliberate run-on sentences, no AI watermark of any kind.
- 2026-10-26 — Publishing checklist (§3b) added: Search Console URL hand-off, IndexNow command, LinkedIn queue Tue/Thu 08:00 Paris on JD's yes.
- 2026-10-26 — Plan accepted by the operator without reordering. Next items: FR #1 (F07) and EN #1 (E07), briefs first in `content/briefs/`.
- 2026-10-27 — FR #1 and EN #1 drafted with briefs: `poc-ia-production` and `why-ai-pilots-never-reach-production`, shared key `poc-to-production`. Both remain `draft: true` for JD's review, without publication dates or indexing submissions. Next unwritten items are FR #2 and EN #2; these drafts still await review. Sources checked on drafting date; no client incident or measured NODINA outcome invented.

- 2026-10-28 — JD approved both #1 posts and explicitly requested production publication. Deployed Cloudflare version `cee38248-37d2-44d3-b067-d8e1cf9dac35` at 100%; both URLs verified HTTP 200, indexable, in sitemap/RSS. The required §3b post-publication handoff was initially omitted; JD's request to get the posts live did not waive it. Raw Search Console URLs and IndexNow commands were subsequently supplied in chat, and JD explicitly authorized LinkedIn scheduling for both posts.
- 2026-10-28 — `poc-to-production`, FR, https://nodina.com/fr/blog/poc-ia-production/ ; IndexNow: HTTP 200 received, confirmed by JD's terminal screenshot on 2026-10-28 (receipt only, indexation not confirmed); LinkedIn: scheduled on the NODINA company page for Thursday 2026-10-29 08:00 Europe/Paris (CET, UTC+1), queue position 1. Verified in LinkedIn's native Scheduled posts view with the generated article preview.
- 2026-10-28 — `poc-to-production`, EN, https://nodina.com/en/blog/why-ai-pilots-never-reach-production/ ; IndexNow: HTTP 200 received, confirmed by JD's terminal screenshot on 2026-10-28 (receipt only, indexation not confirmed); LinkedIn: scheduled on the NODINA company page for Tuesday 2026-11-03 08:00 Europe/Paris (CET, UTC+1), queue position 2. Verified in LinkedIn's native Scheduled posts view with the generated article preview.

- 2026-11-05 — JD approved FR #2 and EN #2 with “Go pour publication”. Approved article bodies are unchanged. Publication dates and manifest prepared for November 5; deployment and indexing receipts will be recorded after verification. LinkedIn scheduling still requires approval for these two items.

- 2026-11-05 — FR #2 (`choisir-agence-ia`) and EN #2 (`what-is-an-ai-native-engineer`) published after JD's approval. Cloudflare version `c8cbbe25-2d1d-4c2b-a7db-0b9a2783a726` verified at 100%; both URLs and 11 supporting resources HTTP 200 and byte-identical to the validated artifact. 56 tests and the 26-page audit pass. IndexNow: HTTP 200 received for each URL at 22:34:39 UTC; indexation not confirmed. Search Console URLs and ready commands handed off in chat. LinkedIn: awaiting JD's approval for these two items. [Publication report](../reports/posts-publication-20261105.md).
