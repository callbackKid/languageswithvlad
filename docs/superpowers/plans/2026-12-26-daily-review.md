# Daily review implementation plan

**Goal** — Schedule vocabulary in Today’s practice and show how many words are due.

**Architecture** — The word entity stores an optional review interval and local calendar date per word. Home chooses words for its existing quiz. Other exercises continue to record answers through the same function.

**Tech stack** — React, TypeScript, browser storage and existing date helpers.

**Spec** — [Daily review](../specs/2026-12-26-daily-review-design.md)

## Global constraints

Use local days and keep old progress, language identities, verb slots and manual practice intact. No new paid calls. The owner writes permanent tests.

## Review focus

- Old entries become due one day after the last answer.
- An early correct answer keeps the original date.
- A mistake after mastery resets the next review to tomorrow.
- Midnight and daylight saving time follow the local calendar.
- Document and language switches must not mix identical words.

## Task 1 — Schedule scored answers

- [x] Add review calculation and validation in `src/entities/word/model/review.ts`.
- [x] Integrate with `progress.ts` on load and on each scored word answer. Check legacy records, repeats, resets and the 30-day cap.

## Task 2 — Select and display daily vocabulary

- [x] Add Home selection in `src/pages/home/model/dailyReview.ts`. Fill the vocabulary slots from overdue, new and extra practice pools in that order.
- [x] Update `Home.tsx` with a localized due count. Refresh at local midnight and preserve active rounds.
- [x] Update all seven interface languages, the tutorial, News and project docs.
- [x] Verify language and document isolation, keyboard and phone layouts in both themes, then run the project checks and commit.
