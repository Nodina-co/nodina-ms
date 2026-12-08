# Brief EN #7 | What enterprise RAG needs before rollout

Prepared December 8, 2026 for JD’s review. AI Consulting guide, 1,200–1,800 words with FAQ.

- **Primary query** “enterprise RAG” (E05). Secondary queries include “RAG vs enterprise search”, “how to train an LLM on company data”, “enterprise RAG architecture” and “how much does an AI assistant cost”. [Search research](../../research/clusters.md)
- **Decision** Help a CTO decide whether to offer search results or a synthesized answer, and whether a first collection is ready. Organize the decision around authoritative sources, permissions, a representative evaluation set and ownership after launch.
- **Questions** What goes into the index? How do we enforce revocation? Did retrieval miss the source or did generation misread it? Who resolves contradictory policies and what does a resolved question cost?
- **Hypothetical example** A service desk needs to resolve warranty eligibility for a replacement part. Vary the purchase date, audience and source version. Show the expected passage and the answer that should reach each user.
- **Primary sources checked December 8** [Lewis et al., NeurIPS 2020](https://arxiv.org/abs/2005.11401) (C276) for retrieval during generation. [Microsoft Learn, document-level access control](https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview) (C277) for query-time filtering. Neither source supplies a NODINA result. Ownership, tests and operating-cost method are proposed practices.
- **Destination** Slug `enterprise-rag-what-it-takes`, key `enterprise-rag` for future FR #9. Internal links to AI pilot readiness, AI project costs, Custom AI Solutions and Systems contact.

JD approved publication on December 8, 2026. [What does it take to build enterprise RAG that employees can rely on?](https://nodina.com/en/blog/enterprise-rag-what-it-takes/).
