# Brief EN #6 | Document extraction with a human checkpoint

Prepared December 1, 2026 for JD’s review. AI Consulting guide, 1,200–1,800 words including FAQ.

- **Intent** Help a finance or operations lead decide which records can enter an ERP and which need a reviewer. Primary query “ai document processing” (E04). Secondary queries “intelligent document processing”, “invoice extraction AI”, “LLM document extraction” and “AI contract review accuracy”. [Search research](../../research/clusters.md)
- **Title and URL** “OCR or LLM for invoices and contracts? Where to put the human check”. Slug `llm-vs-ocr-document-extraction`, translation key `document-extraction`, shared with [FR #4](../blog/fr/traitement-documents-ia.md).
- **Outline** Define IDP, compare raw OCR, templates and LLM extraction by failure mode and cost. Follow an invoice to a staging record, or a renewal clause to a proposed CRM reminder. Cover field evidence, mandatory review, calibrated thresholds, exception queues, sampling and a retry-safe handoff.
- **Worked example** Fictitious weekly invoice volume. Calculate reviewer time for exceptions and a separate sample of accepted records. Name exclusions. No observed performance or client result.
- **Questions** What is IDP? When is OCR enough? How accurate is contract extraction? How should we choose a threshold? What should we budget per accepted document?
- **Primary sources checked December 1** [Microsoft transparency note](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/document-intelligence/transparency-note) (C267) on piloting confidence thresholds and human review. [Google Cloud Document AI evaluation](https://docs.cloud.google.com/document-ai/docs/evaluate) on precision, recall and threshold choice. Use these as examples of evaluation practice. Product scores are specific to their system.
- **Internal links** AI project cost, Custom AI Solutions and Systems contact. Ask the reader to identify the field that requires sign-off and its destination.

JD approved publication on December 1, 2026. [OCR or LLM for invoices and contracts? Where to put the human check](https://nodina.com/en/blog/llm-vs-ocr-document-extraction/).
