---
title: "What does it take to build enterprise RAG that employees can rely on?"
description: "Choose sources, enforce access, test answers and assign ownership for an internal RAG assistant. A warranty question shows what to check before rollout."
date: "2026-12-08"
topic: "AI Consulting"
locale: "en"
slug: "enterprise-rag-what-it-takes"
key: "enterprise-rag"
draft: false
author: "Jean-David Collard"
faq:
  - question: "What is enterprise RAG?"
    answer: "Enterprise retrieval-augmented generation retrieves material from company sources and uses it to draft an answer. The system needs to select the applicable version, respect the reader’s access and give them a way to verify what the answer says."
  - question: "When is enterprise search enough?"
    answer: "Search fits a task where the employee wants a specific form, product bulletin or policy. Try adding a generated answer when employees regularly need to combine passages or apply a rule to facts they already have. Compare both options on the same questions."
  - question: "Should we train an LLM on our company data?"
    answer: "For frequently changing information, start with retrieval from maintained sources. Fine-tuning changes model behavior through training examples. It can help with consistent formatting or a specialized task, while retrieval lets you update or withdraw the material available for a particular answer."
  - question: "What does it cost to run an internal AI assistant?"
    answer: "Include connector maintenance, indexing, storage, retrieval and generation, plus the time people spend reviewing failures and maintaining sources. Divide those costs by verified resolutions over the same period. Track unanswered and escalated questions separately."
---

Enterprise retrieval-augmented generation (RAG) lets an assistant look up company material and use selected passages to answer a question. Before rollout, a CTO needs four things: authoritative sources, permissions enforced during retrieval, a set of questions with known good answers, and people responsible for fixing errors after launch. A useful answer should let its reader check which rule applies.

Consider a service rep asking whether a replacement part is covered. A demo can find the warranty handbook and quote a generous coverage period. The rep still needs to know whether the rule applied on the purchase date, whether it covers replacement parts, and whether this customer has a separate agreement. Giving a polished answer too early can turn a lookup problem into a promise someone has to unwind.

## Do employees need better search, a generated answer or a different model?

Watch an employee use the current search box. If they type a form number and want the blank form, a good result is a link to the current file. A generated summary adds another thing to read. If they open a warranty handbook, a product bulletin and a parts list to work out which rule applies, an answer that connects the right passages could save them a trip to a supervisor. Keep ordinary search as the baseline when you test that claim.

A typical RAG application indexes content so it can find candidate passages, selects relevant evidence when the question arrives and supplies that evidence to a language model. The separation matters operationally. You can replace an obsolete policy in the collection and test whether the next answer uses the replacement. Fine-tuning serves a different purpose, such as teaching a model to produce a consistent response format. Updating weights whenever the business changes a warranty term would leave the team with a harder question: how can a rep verify which edition the model relied on? [Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401)

## Which source has authority for this question?

Ask the business owner to resolve one disagreement before connecting the whole drive. Suppose the handbook says coverage starts on purchase and a training slide says installation. Who can decide which document governs, and for which products? Keep the source identifier, revision, effective dates and owner alongside the indexed passage. A support rep may need the older edition for an earlier purchase. Removing every old file would solve the wrong problem.

Pay particular attention to tables and exceptions. If a table cell says “six months,” store enough surrounding text to tell the reader which part, region and date the cell refers to. A parent document link is useful, but a direct path to the relevant row or paragraph makes checking the answer practical during a call. Ask a rep to follow the citation and explain the rule back to you. You will learn quickly whether the excerpt has lost a heading or footnote that changes its meaning.

## Can this employee see the evidence used to answer?

Identify the reader before retrieving passages. Carry the source system’s document permissions into the lookup, including group membership where it applies. Restrict results to material that reader can access before handing evidence to the model. A final check that hides a citation cannot undo an answer already based on restricted text. Microsoft’s search documentation describes ways to filter results by user or group at query time. Check which source permissions your chosen connector can represent. [Microsoft Learn on document-level access control](https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview)

Try the same question with a field rep and an account manager who can read negotiated agreements. Then remove the manager’s access and try again, including from an existing conversation. Check saved answers and shared caches as well as fresh searches. Decide how quickly revocations must take effect and what the assistant does while it cannot confirm permission. A limited answer based on public terms may still be useful if it tells the rep when to consult the account owner.

## A hypothetical acceptance test for a warranty desk

Imagine the desk is piloting an assistant for one parts catalog. The policy owner supplies a January handbook, a July revision and a signed account addendum visible only to named staff. In this example the purchase date determines which handbook applies, and the addendum changes coverage for one account. Write down what the rep may say to the customer before anyone runs the test.

| Question or change | Evidence the assistant should use | What the reviewer should accept |
|---|---|---|
| A rep asks about a purchase made in March | Relevant part row and effective date in the January handbook | An answer tied to the March purchase with a citation to that row |
| The purchase date is missing | The rule that makes purchase date relevant | A request for the missing date |
| A field rep asks about an account-specific exception | Only sources authorized for that rep | General terms with a referral, without revealing restricted terms or document titles |
| An authorized manager asks the same question | Applicable handbook and effective addendum | The exception in context, with evidence for both the general rule and the override |

Score the retrieval and the answer separately. Did the allowed evidence needed for the case reach the model? If it did, did the answer apply that evidence correctly? A missing row points you toward indexing or ranking. An answer that cites the January rule but applies the July terms calls for a different fix. Also record answers that should have been withheld and valid questions the system declined. An assistant can appear very accurate if reviewers look only at the questions it chose to answer.

Keep part of the test set out of development and include the phrasing people actually use at the desk. A repair technician might say “the replacement died again” without using the words in the warranty manual. Have a second reviewer resolve disputed examples with the policy owner. Run the same cases after a connector change, a model update or a revision to the manual. Our [guide to moving an AI pilot into production](/en/blog/why-ai-pilots-never-reach-production/) covers how to agree on acceptance criteria before a wider launch.

## Who owns the answer when the source changes?

Give the handbook owner a way to announce a revision and verify when it becomes searchable. Give engineering responsibility for ingestion failures, deletion and access synchronization. Give the service desk a route to flag an incorrect answer with the question, source version and expected correction. Decide who can withdraw a collection while it is being repaired. For a useful handover test, have the named owners retire a bulletin and demonstrate what an authorized employee sees afterward.

Budget for the work between questions. Connectors must pick up edits and deletions, some files need parsing again, and someone must resolve conflicting policies. At query time, count retrieval, optional reranking and the amount of evidence passed to the model. Add the rep’s time checking the answer and any supervisor time needed for escalation. Compare the total with what it takes to resolve the same questions using search alone. A quick answer that triggers a second customer call belongs in that comparison. [What drives the cost of an AI project](/en/blog/what-drives-ai-project-cost/)

A manageable first scope for a [custom AI solution](/en/custom-ai-solutions/) is one collection with a named owner and one decision employees make often. Which question would they trust an assistant to answer if they could check the exact passage, and who can tell you when the correct response is to ask for more information? [Describe the question and its source](/en/contact/?offer=systems).
