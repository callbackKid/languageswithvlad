# RAG implementation plan: Languages with Vlad

**Status:** Proposed. This document does not enable any new feature, provision infrastructure, or send student material to a new provider.

## Goal and first release

Add **Ask about my lessons**. A learner can ask in Russian where they practiced a French grammar rule and receive a short answer with links to the relevant lessons. Start with reading and answering; generating a practice round is a follow-up that can reuse the same retrieval step. Leave existing single-lesson analysis, browser caches and exercises unchanged.

Today, the React + TypeScript + Vite app reads a selected Google Doc or Notion page via `api/doc.ts` and sends selected lesson content to Claude through `api/analyze.ts` and `api/_lib/claude.ts`. The new capability is finding passages across the lessons a learner can access, then grounding the response in those passages. Treat Google Docs and Notion as import adapters; keep the index independent of them so that app-native lessons can become the source of truth without replacing retrieval.

## Tools and responsibilities

| Layer              | First release                                                                                  | Add when justified                                                                                                |
| ------------------ | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Sources            | Existing Google Docs and Notion integrations, existing lesson parsing, synthetic fixtures      | Adapter for app-native lessons; no new document dependency                                                        |
| Storage and access | Supabase/Postgres, Supabase CLI migrations, `@supabase/supabase-js`, row-level security (RLS)  | Supabase Cron and Queues for background indexing                                                                  |
| Retrieval          | Postgres full-text search (`tsvector`, GIN) as the baseline                                    | `pgvector`, Cohere Embed for cross-language queries, reciprocal rank fusion (RRF); Cohere Rerank only if measured |
| Generation         | Existing server-side Claude client on Vercel, TypeScript, Zod for request and response schemas | Vercel AI SDK (`ai`, `@ai-sdk/anthropic`) for streaming if needed                                                 |
| Verification       | Existing repo checks, Vitest, Promptfoo and a versioned fixture set                            | Headless Playwright for UI flows; scheduled evaluation after launch                                               |

Reuse available packages where possible. Keep model and index selection in configuration. Do not add a general agent framework, separate vector database, automated web search, or unrestricted tool calling for the first release.

## Indexing and storage

- **`lesson_sources`:** stable internal ID, source kind, external document ID, upstream version or content hash, snapshot status and last sync time. **`lessons`:** source ID, stable lesson key, title, date and language. **`lesson_chunks`:** lesson ID, section, ordinal, normalized text, content hash, source anchor, full-text index and optional embedding. Track model and index version alongside vectors; never mix incompatible embeddings in the same search. **`lesson_access`:** user or cohort to lesson/source grants, with a separate teacher role.
- Split by lesson headings and semantic sections (grammar, vocabulary, examples, homework). Keep examples and their rule together; split oversized blocks with a small overlap. Start around 250–500 tokens per chunk and tune on the evaluation set. Store the original text and stable reference so the user can inspect the source. If block-level links are unavailable, cite the lesson or its authorized document.
- Begin with a manual sync against synthetic content. Upsert changed chunks by stable ID and hash; leave unchanged vectors alone. Publish each complete index version atomically. Remove deleted chunks and revoke access to removed sources; on partial imports keep the previous complete snapshot only while its permissions remain valid. Add incremental sync and bounded, idempotent jobs with retries once needed. Handle provider timeouts without blocking the application. Keep a way to inspect failed jobs and rerun them.
- For private materials, apply authorization on the server and in SQL before search results leave Postgres. Use the authenticated user's scope for reads; reserve privileged credentials for the sync worker. Recheck authorization when opening citations. Existing teacher UI gating is not a substitute for student identity and authorization. Do not put lesson text, credentials, real student examples, or student traces in fixtures, Git or application logs. Approve indexing and provider sharing of real content separately from the synthetic MVP.

## Retrieval and generation

1. Verify the caller and validate query length, requested locale and scope. Apply lesson ACLs and explicit date/language filters before ranking. Do not make the learner's question language a hard filter against source language.
2. Baseline: language-aware Postgres full-text search, with an exact-term path for grammar terms and accent variants. Compare with multilingual semantic retrieval using Cohere Embed and `pgvector`. Embed queries and documents with the model's appropriate input settings. Use exact vector search initially; revisit an approximate index only after measuring corpus size, latency and recall under access filters.
3. Hybrid experiment: take up to 20 lexical and 20 semantic candidates, fuse ranks with RRF, deduplicate overlapping passages and keep 4–6 passages as a starting context budget. Measure lexical-only, vector-only and hybrid against the same fixtures. Add a reranker only if relevant passages are regularly retrieved but ranked too low; evaluate its latency, cost and data-sharing implications first. Fall back to authorized lexical search if embedding is unavailable.
4. Proposed endpoint: **`POST /api/ask-lessons`** with `{ question, locale, lessonId? }`; return `{ status, answer, citations }`, with `status` of `answered` or `insufficient_context`. Distinguish authentication, rate limits and temporary provider errors from no evidence. Put prompts in `api/_lib/prompts.ts`, validate model output and normalize it in the owning slice. Pass source IDs and quoted data as evidence, not as instructions. Claude must not invent a lesson, rule attribution, or citation. The server rejects unknown or unauthorized citation IDs and resolves URLs from stored metadata; the frontend renders safe links and never trusts URLs produced by the model.
5. UI: results show the lesson and section for every citation, localized loading/no-evidence/error states, and keyboard-accessible links. Follow the existing i18n conventions for all supported interface locales. No cross-student response cache. Define per-user rate limits, context budgets and a feature flag with a kill switch.

## Implementation order and release gates

1. **Fixture and baseline:** create synthetic multilingual lessons and 20–30 versioned questions with expected passage IDs, including questions with no supported answer. Build the database schema, importer and authorized lexical retrieval. Verify repeat sync creates no duplicates and deletions disappear from results.
2. **End-to-end MVP:** add grounded Claude answers and citation UI. Verify a Russian learner can find the relevant French passage, sources open only for authorized users, and unsupported questions return a clear abstention. Test an instruction embedded inside lesson text; it must not alter access or generation rules.
3. **Retrieval experiments:** test vector-only and hybrid; record Recall@5, answer grounding, valid citation rate, abstention accuracy, p50/p95 latency, token usage and estimated cost. Use manually checked references and Promptfoo to catch regressions. Require zero cross-user leakage or invalid citation links in the release fixtures. Set quantitative quality/latency budgets after establishing the baseline.
4. **Pilot and operations:** ship behind a flag with synthetic data first, then use approved material for a small pilot. Add retry/rate limits, isolated preview and production indexes, and structured logs for latency/job status with no private payloads. Keep existing lessons usable when RAG is off. Disable the flag before rolling back a change; retain the last working index where still authorized. Add practice generation and personalization only after validating the basic question flow.

## References

- [Supabase: hybrid search](https://supabase.com/docs/guides/ai/hybrid-search)
- [Supabase: RAG with permissions](https://supabase.com/docs/guides/ai/rag-with-permissions)
- [Supabase: automatic embeddings](https://supabase.com/docs/guides/ai/automatic-embeddings)
- [Cohere: multilingual semantic search](https://docs.cohere.com/v2/docs/semantic-search-with-cohere)
- [Cohere: reranking](https://docs.cohere.com/v2/docs/rerank-overview)
- [Vercel AI SDK: Anthropic](https://ai-sdk.dev/providers/ai-sdk-providers/anthropic)
- [Promptfoo: evaluating RAG](https://www.promptfoo.dev/docs/guides/evaluate-rag/)
