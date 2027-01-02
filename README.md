# Cahier de français

A study app for French, English, German, Spanish, Portuguese and Italian lessons kept in a Google Doc or a Notion page. The teacher writes lessons in the document; the app turns each lesson into vocabulary, verb tables and exercises for the student.

React + TypeScript + Vite in the browser, small Vercel serverless functions in `api/`. The Anthropic API key stays on the server and never reaches the browser.

## Contents

- [Features](#features)
- [How to write the lesson document](#how-to-write-the-lesson-document)
- [Deploy](#deploy)
- [Infrastructure as code (planned)](#infrastructure-as-code-planned)
- [Using it with students](#using-it-with-students)
- [Optional: high-quality voices (Google Cloud Text-to-Speech)](#optional-high-quality-voices-google-cloud-text-to-speech)
- [Optional: feedback from students in Telegram](#optional-feedback-from-students-in-telegram)
- [Optional: lessons in Notion](#optional-lessons-in-notion)
- [Optional: Zoom calls inside the app](#optional-zoom-calls-inside-the-app)
- [Optional: video calls on Jitsi inside the app](#optional-video-calls-on-jitsi-inside-the-app)
- [Optional: a live board for teacher and student](#optional-a-live-board-for-teacher-and-student)
- [Pages](#pages)
- [Local development](#local-development)
- [Project structure](#project-structure)
- [Costs](#costs)
- [Limits](#limits)

## Features

**Lesson history**

A download arrow next to a lesson in the list marks one already prepared on the device (its words are on the Downloaded lessons tab), so it opens without waiting for Claude. A red badge before that arrow marks a downloaded lesson whose homework (`Devoirs:`) isn't all ticked yet, with the number of tasks left in it (its tooltip: “Homework: 2 of 3 left”); it counts down as tasks are ticked and goes with the last one, on Home or in the lesson's Homework tab (the Homework tab lists the teacher's own tasks from that block, with Claude's note on what each asks, so the tab, Home and the dot always tick the same list; ticks are compared ignoring case, punctuation, list marks and the kind of apostrophe). On a computer, two buttons at the start of the list show it as a row above the lesson instead of a column beside it, and fold it away (« / ˄) to give the lesson the room; both are kept on the device (`src/pages/lessons/model/listLayout.ts`). A phone always shows the row. In a set of lesson tabs, use the arrow keys to move focus and Enter or Space to open the focused tab.

- **Words**: vocabulary extracted by Claude, with translations in the language chosen in Settings (Russian for students from before it could be chosen; ones Claude added are marked ✱), pronunciation 🔊, and ☆ to save a word to Words to learn. The words are sorted into groups by meaning (Food, Time…), named in the interface language by a small separate Claude call (the fast model) and kept per word on the device, so a word is grouped once; a **group** chosen next to Filter words shows only its words, and the exercises use only them. **Exercise** next to a group's name appears when at least three selected words in one language have translations. It makes a 15-question round by Claude (choose the answer, fill the gap, translate a sentence with word-by-word colour feedback, a tip and editing to try again; each answer explained), as Create an exercise does in the lesson space. Words to learn is grouped the same way. **✕** on a word in a lesson's list (or a verb in the Verbs tab), after asking under the row (✓ or a red ✕, `InlineConfirm`), takes it out of that lesson's list and every exercise, on the device (`removed` in `src/entities/lesson/model/removed.ts`, by lesson key, so it stays out after the lesson is edited and read again); **Bring back removed words** under the list puts them back.
- **Grammar**: every grammar point of the lesson explained in the interface language (how it's formed, when it's used, examples, the usual mistake), with **Practise this rule** for gap sentences on it.
- **Phonetics**: the lesson's pronunciation points (a sound and how it's written, reading rules, silent letters, liaison, stress), each explained like a grammar rule with transcribed examples and 🔊, and **Practise** for a round of choice questions by Claude on it (which word has the sound, which transcription is right, which word was heard, read aloud). Rules and practice use the translation language. The first visit reuses compatible cached explanations (`phonetics:<lesson hash>:<effective translation language>` on the device).
- **Homework**: the tasks the teacher set, with what each asks; each actionable task opens its exercise right below the list and ticks itself off when finished.
- **Book exercises**: exercises from the student's book in the lesson. **Import from the book** reads photos or PDF pages and copies out what is ticked (the exercises, the reading text and/or the grammar) without answers, ready to review and copy.
- **My notes** also shows the lesson board and the lesson-mode notes from that day, as saved on the device.
- **Exercises**: quiz, flashcards, translation matching, synonym/antonym matching, fill-the-gap sentences, **Build the phrase** (drag or tap shuffled word tiles into order from a translated sentence, with colour feedback on check and retries), **Listen** (the ticked words read aloud, each followed by its translation after a pause to say it back: 1, 2, 3 or 5 seconds, kept on the device; in order or shuffled; browser voices only, so the screen stays on), dictation (a French adjective, whose masculine and feminine often sound alike, says which form to write, read from its translation when that language shows gender: Russian, Spanish, Italian, Portuguese).
- **Verbs** (every language but English): the lesson's verbs as a list, in alphabetical order (a reflexive verb under the verb itself) or by group (French 1, 2, 3, an -ir verb placed by its nous form once its table is loaded; -ar/-er/-ir, -are/-ere/-ire for the others; `src/entities/verb/lib/verbGroups.ts`), the choice kept on the device; ✕ takes a verb out of the lesson like a word, and **Bring back removed verbs** puts it back. Then conjugation tables in the language's main tenses (French in seven, affirmative and negative, the futur proche built by the app from the infinitive instead of asked of Claude; German, Spanish, Italian and European Portuguese in five or six), a typing drill per tense, and a quick quiz.
- **My notes** (a notepad per lesson) and **Original** (the lesson exactly as written).
- **Word menu**, everywhere outside exercises: select a word or phrase in a language being learned (double-click; on a phone, hold it) and choose **Translate** (in its sentence, with the dictionary form, tense and a short note), **Define** (in that language, with a translation), **Examples** or **Conjugate**, plus 🔊 and ☆. One Claude answer covers all four and is kept on the device. On the Text page a single click on a word opens it too, and the words looked up there are listed under the text. On Words to learn, **Look up a word** opens it for a word typed by hand.

**Practice across lessons**

- **Home**: a daily round of up to 10 mixed questions, a due count, a 🔥 streak and a daily goal. After reserving up to two verb slots, Home selects the oldest due words, then new vocabulary and finally extra practice. A first correct answer schedules tomorrow. Successful reviews increase the interval to 3, 7, 14 and 30 local calendar days, then keep it at 30. Early correct answers leave the date alone. A wrong answer in any scored vocabulary activity schedules tomorrow. Older progress starts one day after the last answer. The schedule stays in the student's browser, separate for each document and language. On the day of a lesson and the day after, a **summary** of it (new words, verbs, grammar) with **Start revising**; in the 24 hours before the next lesson, **Revise before the lesson** (the last lesson's words and the hard words). Above it, the **homework** the teacher wrote in the newest lesson (`Devoirs: …`) as a checklist with the days left until the next lesson; each task opens its exercise (the words of a lesson, gap sentences, verb forms, or a written answer that Claude corrects and explains like a tutor), and finishing it ticks the task. The lesson space shows the corrected written answers to the teacher. In a lesson's **Homework** tab, **Make homework with Claude** writes such a block from the lesson's words and grammar (key words ★ first), with as many sentences to translate (2–8), in the language and at the level the teacher picks, ready to check and copy; it is a teacher's tool, shown only after the teacher code is entered in Settings (see `APP_TEACHER_CODE`). **Send to the teacher** (under the homework and in Stats) builds a short report — homework done, answers and mistakes since the lesson, and corrected written answers — ready to review and copy.
- **Games** (`/games`): word games built from recent lessons — currently a **crossword** of the words of the last two lessons (in the last lesson's language): the clues are the words' translations, the answers are typed into the grid (articles and accents aren't needed; the cursor moves on by itself, arrow keys move it by hand), **Check** marks the wrong letters, **Show answers** fills the grid and **Start over** clears it (`src/pages/games/`; the grid is laid out from the words each time, so the same words give the same grid).
- **Downloaded lessons** (the second tab of Lesson history): practise words from all downloaded lessons or the ones you pick. Vocabulary is displayed 50 words at a time. Search, selection and exercises span every page. If your selection spans several languages, **Fill the gap** and **Build the phrase** ask you to choose one for the round. **Words to learn**, **Mistakes** and **Stats** are also available.

**From paper**

- **Photo parsing → underlined words**: photos of book pages (up to 10 at once, read one by one) give a translation, dictionary form, tense and short explanation for every underlined word, in one table without repeats.
- **Photo parsing → handwritten notes**: photos of handwritten notes (up to 10 pages, read 4 at a time) become a lesson with the same exercises.
- **Photo parsing → textbook PDF**: the pages of a textbook chapter become lesson notes (words, phrases, grammar, examples) and then a lesson.
- **Photo parsing → translate a photo**: take or choose a photo of a page, sign or note to read the text and translate it into the chosen language, with the original and translation side by side.

**From a text you found**

- **Text analysis**: paste an article or any text and read it in the app. Click a word or select a phrase for the word menu (the words looked up are listed under the text); translate the whole text paragraph by paragraph; and get words worth learning (with all the usual exercises), questions about the text and a true-or-false exercise.

**Around the lessons**

- **A question for discussion**: a discussion question for the start of a lesson, for a chosen level, a vocabulary topic from the list or the student’s own (“the TV series Dexter”) and a grammar point, with follow-up questions, sentence starters, useful words and a fold-out explanation of the grammar rule (the translations follow Translations in, the rule and the grammar tip the interface language); **Ask a question** writes another with the same choices. In the menu it sits with Words to learn and Mistakes.
- **Level test** (`/level-test`): six French tests, including two mixed A1–B1 diagnostic tests (**Grammar** and **Vocabulary**, 45 mixed questions across 15 themes each) plus complete level tests for **A1 grammar** (90 questions across 45 themes), **A2 grammar** (60 questions across 30 themes), **A1 vocabulary** (64 questions across 32 themes), and **A2 vocabulary** (56 questions across 28 themes, 2 per theme) in exam mode with an **I don’t know** option, automatic CEFR level estimation, a prioritized list of weak themes to revisit, mistake review and a copyable plain-text report for the teacher. A standalone A2 result below the mastery threshold recommends taking the A1 test. Opening `/level-test` directly also works without connecting a lesson document.
- **Document** (`/document`, hidden from the menu until it is redone): the Google Docs editor inside the app.
- **Top bar:** your picture and the document's name with **↻** (sync) on the left, the **next lesson** widget with **Enter the lesson** in the middle (both read from the document; while it says **Lesson now**, the app syncs by itself every minute, so the teacher's new words reach the student with their exercises), **Feedback** and **⚙️ Settings** on the right. The menu is a column on the left: **«** folds it to a thin strip, **☰** opens it again, and the choice is remembered. On a phone it is a drop-down list that closes once a section is picked. Its sections are grouped: lessons, words, reading tools, and help.
- **News**: what changed in the app, day by day, on two tabs (**What’s new** and **Bug fixes**); a dot in the menu marks news not seen yet. A student of several languages picks one and sees its news plus the news for every language (a student of one sees only that); the teacher also picks students’ or teachers’ news. An entry about some languages only lists them in `languages`, and one about the teacher’s tools has `audience: 'teacher'`. Add an entry to `src/pages/news/model/news.ts` (all seven interface languages) with every change students will notice. When adding a new dated block, replace the previous block’s `LATEST_NEWS_DATE` with its old date, use `LATEST_NEWS_DATE` on the new block, and update the constant in `src/entities/news/model/seen.ts`.
- **Lesson space** (`/call`): the call, the teacher’s notes and the lesson’s words on one screen. The way into the call sits beside the title (a name and **Join the call** for Jitsi or Zoom in the page, **Google Meet ▾** with its three ways to open, or Open in Zoom; **Leave the call** while it runs), and a call running in the page shows above two tabs of cards: **Lesson** (Create an exercise, written homework, the lesson’s words, the book) and **Warm-up and games** (the warm-up, the quiz game, A question for discussion); switching tabs never closes the call, and the tab is remembered on the device. Every card folds by its title, and a folded card stays folded on that device. **A question for discussion** comes after the warm-up and the quiz game, as on its own page. **Create an exercise** (for the teacher and the student alike) makes a round on a grammar point and/or the newest lesson's words, at a chosen level and number of questions (choose the answer, fill the gap, translate with word-by-word colour feedback, a tip and retries), which the student does right there, each answer checked and explained; the last one is kept on the device. **Import from the book**, under the lesson's words, does what the Book exercises tab of a lesson does (photos or PDF pages of the book, what is ticked copied without answers), without leaving the call. A **Homework** card at the end lets you jot down tasks one per line for the next lesson, saved on the device. A **quiz game** plays 10 questions on the lesson's words against the clock (15 seconds each, more points for a fast answer) and keeps a records table on the device. A **warm-up** starts the lesson: about 5 minutes of questions on the previous lesson and on the student's mistakes since, ending with a list of what didn't stick for the teacher to see on the shared screen (run it on the student's device, where the mistakes are kept). Google Meet opens as a small window beside the app (Google doesn’t allow Meet inside other sites); Zoom runs inside the page (optional setup). **Lesson notes** save automatically on the device with time stamps and Clear confirmation. Below them, a **board** (Excalidraw) to write and draw on, shared live between the teacher and the student (optional setup), or shown through screen sharing.
- **Tutorial**: a guide to every section, written for students.
- **On a phone's home screen**: Share → Add to Home Screen (iPhone) or ⋮ → Add to home screen (Android) puts the app there with its icon (two people over one book: the teacher and the student), and it opens without the browser's bars. The tab icon is `public/icon.svg` (white on black, or black on white in a dark browser); the PNGs next to it (iPhone, Android) are drawn from it, so redraw them when it changes. `public/manifest.webmanifest` names the app and lists them.
- **Reading aloud** (🔊, Listen, read-aloud questions): when `GOOGLE_TTS_API_KEY` is set on the server, `/api/speech` synthesizes MP3 audio with Google Cloud Text-to-Speech WaveNet voices for all seven languages (4M characters/month free, $4/1M after) and caches each phrase in the browser's Cache Storage and in serverless memory so it is only synthesized once (`src/shared/lib/speech.ts`). When the key isn't set or the student is offline, it falls back to the browser's own voices. When the browser can't read, a note at the top says why and what to do (`SpeechNote`): no voices at all, no voice for the language, an error from the browser (its code shown, for the teacher), or a read that never starts within 5 seconds. Closed with ×, the same problem stays quiet until the page is reloaded; a read that works takes the note away.
- **Settings** (⚙️ on the right of the top bar), top to bottom: **Profile** (picture, name, daily goal, speech speed) beside **Interface** (interface language: English, Russian, French, German, Spanish, Portuguese, Italian, the browser’s by default; Translations in; theme: System, light or dark); **Learning**, only the languages being learned, each with its level and the tenses quizzes ask verb forms in (those of the level, unless ticked by hand) and ✕ to stop learning it (the last one stays), and **+ Add a language**, which asks for the same before adding one (practice and Discuss show only these languages); which sections the menu shows; which tabs a lesson page shows (Words, Verbs, Grammar, Phonetics, Homework, Book exercises, My notes, Original; at least one stays); Teacher; and the document at the bottom (open it, copy the student link, change it). **Translations in** picks the language of word and verb translations (one of the seven interface languages; Russian for students from before it existed, the interface language for new ones; a word is never translated into its own language, it then gets the interface language). The analysis and verb-table caches keep their keys for Russian and add the language otherwise, so a change prepares each lesson again when it is opened. The word menu, Photo, Text and textbook pages follow it too (the word menu keeps its saved cards per language, Russian under the key it always had). So do gap sentences, grammar practice, Create an exercise and Discuss; grammar explanations stay in the interface language.

**Vocabulary** is available in the sidebar when English or French is selected in Settings. Students learning both can switch languages above the topic cards. Every Vocabulary lesson includes the sticky, collapsible **Lesson notes** card on the right (stacking below on narrow screens) — the same `LessonNotesCard` widget used in Lesson space, staying open during exercises as well as lesson reading, with time stamps, Clear confirmation and per-lesson device storage (`everyday-notes:<lessonId>`).

**English** (`/everyday-english`) presents a step-by-step **grammar and vocabulary learning path** (14 live lessons across Stages 0–2 from A0 to A1, designed to grow to A2, with a **Next step** card, mastered lesson count, stage-coloured stops badged **Grammar** or **Vocabulary**, soft unlocks so any lesson opens freely, and a stage overview below the road). Passing two exercises (≥80%) marks a lesson mastered on the device (`english-roadmap-progress`). Vocabulary grows gradually from 15 core English words in Lesson 1 and adds at most 15–25 new words per lesson while recycling earlier lessons coherently. Stage 0 and Stage 1 cover the nine A0 topics (greetings and introductions, present forms of **be** and **have** grouped in two columns, countries and nationalities, questions, possessive adjectives, classroom English, adjectives and colours, **in/on/under** in a room, and feelings), with picture matching for room, feelings and adjectives. Stage 2 adds five A1 lessons (**Present Simple: I work, she works**, **Daily routine and telling time**, **Always, sometimes, never**, **Free time and hobbies**, and **Do you…? Does she…?**) with structured **Grammar and usage rules** cards, **Don’t confuse** contrast pairs, compact flippable word cards, spoken phrases, dialogues, and six built-in zero-AI exercises (**Choose the right answer**, **Build the sentence**, **Fix the mistake**, **Complete the dialogue**, **Put the dialogue in order**, and **Match the translation**). **Put the dialogue in order** and **Complete the dialogue** draw from two separate sets with no repeats. All 14 lessons use four situated conversations each, with translated contexts, role-play prompts and natural-reply choices. Vocabulary remains independent of scene count, including illustrated cards. Every lesson also provides **Listen and understand** (two audio-first questions and one typed dictation, using the existing speech service or installed browser voice; hidden transcript, optional translations, unscored reading fallback) and **Interactive conversation** (two possible reply paths, contextual repair turns, no speaking assessment). Model dialogues can be listened to as a whole before revealing their text. Listening and conversation practice do not change the existing mastery rule. Every topic loads lazily on demand without an AI generation request. Sentence-building accepts explicitly authored alternative natural word orders; dialogue gap and ordering tasks display the situation, and English ordering identifies the speakers. Dictation accepts explicitly authored equivalent spellings (for example, “eight” / “8”).

**French** (`/everyday-french`) includes twenty topics from A0 to B1 — **Se présenter et parler de soi** (A0), **Prendre un taxi** (A1), **Prendre les transports en commun** (A1), **Parler de la météo** (A1), **À l’aéroport** (A1), **À la frontière et à la douane** (A1), **Saluer, prendre congé et être poli** (A1–B1), **Faire la conversation** (A1–B1), **Les rencontres amoureuses** (A1–B1), **Faire les courses** (A1–A2), **Acheter des vêtements** (A1–B1), **Aller au musée et au cinéma** (A2–B1), **Commander et recevoir une livraison** (A2–B1), **Aller à la pharmacie** (A2–B1), **Commander une boisson** (A1–A2), **Au restaurant** (A1–A2), **Chez le primeur** (A1–A2), **L’alimentation et la cuisine** (A1–A2), **Aller au marché aux puces** (A1–A2) and **Faire et recevoir des compliments** (A1–A2) — each with flippable vocabulary cards (tap the eye icon for the translation), ready-to-use phrases with pronunciation, short dialogues, a **Colour-code sounds** toggle with a colour legend that highlights multi-letter sounds (`ou`, `au`/`eau`, `eu`/`œu`, `oi`, `oin`, `ai`/`ei`, `an`/`en`, `on`, `in`/`ain`/`ein`) and crosses out silent letters, and three built-in exercises (put dialogue phrases in order, complete a dialogue with missing words, and match translation pairs). The introduction, definitions and exercise hints use **Translations in**. Check a dialogue to see a translation below each correctly placed line or fully correct gap sentence. The lessons ship with the app and make no AI calls of their own. The French library uses the same serpentine roadmap as English, with five colour-coded daily-life categories, a suggested topic, a count of displayed topics (not mastery), free navigation and diacritic-insensitive search. The French, English and DELF B1 tabs share one navigation row. The A1–A2 topics **Commander une boisson**, **Faire les courses**, **Au restaurant**, **Chez le primeur**, **L’alimentation et la cuisine** and **Faire et recevoir des compliments** add scenario-level filters, context and independent role-play prompts, contextual word examples, hidden audio-first transcripts with optional translations, two listening questions and one dictation each, and an unscored branching conversation with alternative successful replies. Reading remains available when audio is unavailable; canceled or failed playback cannot earn a listening score. Existing topic URLs and practice remain available. The separate **DELF B1** section (`/everyday-french/preparation-b1`) provides a full original practice subject modelled on the DELF B1 tout public format: three oral comprehension documents (25 points, 25 minutes), three reading exercises using a decision matrix and two articles (25 points, 45 minutes), one written production of at least 160 words (45 minutes) and oral production in three parts (about 15 minutes, plus 10 minutes of preparation for the monologue). Listening has seekable locally synthesised French recordings with native play/pause/seek and questions visible from the start; the official exam allows two listens, while practice permits replay. The oral and written productions require teacher evaluation, not an automated proficiency grade. The A1–A2 flea-market lesson is part of the daily-life shopping category and keeps its existing URL. See the [official candidate manual](https://www.france-education-international.fr/document/manuel-candidat-delf-b1) for the official exam format and scoring; the original practice questions are not official FEI exam material.

**Verbs** sits below Vocabulary in the sidebar for students studying French. It covers nine essential irregular verbs (`aller`, `faire`, `avoir`, `être`, `vouloir`, `pouvoir`, `prendre`, `venir`, `savoir`) plus first-group (`-er`) verbs in the present tense, each with affirmative/negative conjugation tables, audio, key notes, and five built-in exercises (match forms, find the wrong form, choose in a phrase, complete sentences, complete a short text).

**Phonetics** (`/phonetics`) sits below Verbs in the sidebar for students studying French. It presents a step-by-step **seven-stage French reading path** (33 lessons, with a **Next step** card, mastered lesson count, stage progress bars, soft unlocks so any lesson stays freely openable, and cross-links to matching Vocabulary and Verbs topics). Each lesson loads on demand without an AI call. It starts with **the French alphabet** (`/phonetics/alphabet`, all 26 letters with IPA names, vowel highlights, accents, full-alphabet audio and tricky pairs) and Stage 1 starter vowels (**A [a]**, **I / Y [i]**, **OU [u]**, **U [y]**, **OU / U [u] vs [y]**, and the closed-vowel comparison **[i] – [y] – [u]**), followed by Stage 2 position-based consonants (**C / Ç**, **G**, **S / Z**), Stage 3 E and EU vowels (**-EZ / -É / -ER**, **EI / AI**, **[e] – [ɛ]**, **EU / ŒU [ø] vs [œ]**, **DE / DES, LE / LES, CE / CES**), Stage 4 rounded vowels and OI (**AU / EAU [o]**, **[o] – [ɔ]**, **EU / EAU**, **/E/ – /Œ/ – /O/**, **OI [wa]**), Stage 5 **nasal vowels** (**ON / OM [ɔ̃]**, **AN / EN [ɑ̃]**, **[ɔ̃] – [ɑ̃]**, **IN / AIN / UN [ɛ̃]**, **[ɛ̃] – [ɑ̃] – [ɔ̃]**, **oral vs nasal pairs**, and masculine/feminine gender pairs `bon/bonne`, `un/une`), and Stage 6 **silent letters, elision & liaisons** (**silent final -e** `mariée`, `célibataire`, **silent final consonants** including CaReFuL, **elision** `j’aime l’été`, `l’hiver`, **unstable [ə]** `petit`, `samedi`, **silent and aspirated H**, and **Les liaisons — [z], [n], [t]**). Passing two exercises (≥80%) marks a lesson mastered on the device. Each lesson comes with spelling rules, highlighted examples with IPA and audio (or the 26-letter alphabet grid), minimal pairs, practice sentences, and three built-in exercises (listen and choose, find the odd one out, and identify the pronunciation — where sound questions play shuffled, hidden audio recordings to compare and check before revealing each sound). Rules, hints and feedback use **Translations in**. Turn on **Colour-code sounds** (synced with Vocabulary) to show a compact colour legend, highlight multi-letter sounds with consistent colours and cross out silent letters across examples, word pairs, practice sentences and the **Read aloud together** passages. Quiz prompts keep their original highlights. Correct answers reveal the meaning. Listen to pairs together at the usual speed or in slow replay. Below the lessons, **Read aloud together** offers five short texts, each with a two-person dialogue, line and passage audio, optional sound colour-coding, and an optional translation. The lessons ship with the app and make no AI calls of their own.

## How to write the lesson document

| What           | Write in the document                                                                        | Notes                                                                                                                                                                                                                                                                                                                                                                                               |
| -------------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Start a lesson | `14.10.2026 1 Leçon`, or `Lesson`, `Lektion`, `Lección`, `Clase`, `Lição`, `Aula`, `Lezione` | Everything below it belongs to that lesson.                                                                                                                                                                                                                                                                                                                                                         |
| A word         | `bonjour — привет`                                                                           | Messier notes work too; this is clearest.                                                                                                                                                                                                                                                                                                                                                           |
| Pronunciation  | `bonjour [bɔ̃ʒuʁ] — привет`                                                                   | In square brackets, IPA or Cyrillic.                                                                                                                                                                                                                                                                                                                                                                |
| Key word       | `★ la boulangerie — пекарня`                                                                 | Asked more often in exercises and the warm-up, with a **key** badge. `⭐` works too.                                                                                                                                                                                                                                                                                                                |
| Phonetics      | `Phonétique: le son [ʒ] — j, g + e/i/y: jour, manger`                                        | Shown on the lesson's **Phonetics** tab as a rule with examples, and a round of questions. Or `Phonetics:`, `Phonetik:`, `Fonética:`, `Fonetica:`                                                                                                                                                                                                                                                   |
| Homework       | `Devoirs: verbes être, avoir — présent; mots de la leçon 5; 5 phrases au passé composé`      | Shown on Home as a checklist. Or `Homework:`, `Hausaufgaben:`, `Deberes:`, `Trabalho de casa:`, `Compiti:`, `ДЗ:`, also with an article (`les devoirs:`); items split by `;` or one per line under the label (`- …` or `1. …`). The label alone on its line, without a colon, works as a heading when a list follows it (`Les devoirs`, then `1. …`). Only the newest lesson's homework is on Home. |
| Next lesson    | `le cours prochain: 22.11.2026 18:00 de Paris`                                               | Or `le prochain cours: …`, `next lesson: …`, `nächste Stunde: …`, `próxima clase: …`, `próxima aula: …`, `prossima lezione: …`; the year may have two digits (`22.11.26`). The newest line counts.                                                                                                                                                                                                  |
| Video call     | `https://meet.google.com/abc-defg-hij`                                                       | Anywhere; the newest link is used.                                                                                                                                                                                                                                                                                                                                                                  |

With a city after the time (`de Paris`, `Moscow`…), students see the next lesson in their own time.

## Deploy

About 10 minutes.

1. **Get an Anthropic API key** at console.anthropic.com and add some credit.
2. **Push this folder to a GitHub repository.**
3. **Import it on vercel.com** (New Project → pick the repo). Vercel detects Vite; keep the defaults.
4. **Add environment variables** (Project → Settings → Environment Variables):

   | Variable                                             | Required    | What it is                                                                                                                                                |
   | ---------------------------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | `ANTHROPIC_API_KEY`                                  | yes         | Your Anthropic key.                                                                                                                                       |
   | `APP_ACCESS_CODE`                                    | recommended | A class code students enter once, so strangers can’t spend your credit.                                                                                   |
   | `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | recommended | [Upstash Redis REST](https://upstash.com/docs/redis/features/restapi) endpoint and write token for shared limits.                                         |
   | `KV_REST_API_URL`, `KV_REST_API_TOKEN`               | alternative | The equivalent pair from a Vercel integration. The Upstash pair takes priority.                                                                           |
   | `APP_TEACHER_CODE`                                   | no          | The teacher's own code, entered once in **Settings → Teacher**; it unlocks the teacher's tools (Make homework with Claude). Without it, nobody sees them. |
   | `CLAUDE_MODEL`, `CLAUDE_FAST_MODEL`                  | no          | Model overrides.                                                                                                                                          |
   | `CLAUDE_METRICS`                                     | no          | Set to `1` to log Claude request durations, outcomes and token counts without logging lesson content.                                                     |
   | `GOOGLE_TTS_API_KEY`                                 | no          | Synthesizes speech via Google Cloud Text-to-Speech WaveNet (`/api/speech`, setup below); without it, the app uses browser voices.                         |
   | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`             | no          | Sends students’ bug reports and ideas to your Telegram (setup below).                                                                                     |
   | `ZOOM_SDK_KEY`, `ZOOM_SDK_SECRET`                    | no          | Runs Zoom calls inside the app, in the lesson space (setup below).                                                                                        |
   | `JAAS_APP_ID`, `JAAS_KEY_ID`, `JAAS_PRIVATE_KEY`     | no          | Video calls on Jitsi inside the app, in the lesson space, with nothing to install (setup below).                                                          |
   | `SUPABASE_URL`, `SUPABASE_ANON_KEY`                  | no          | Shares the lesson board live between teacher and student (setup below).                                                                                   |
   | `VITE_SENTRY_DSN`                                    | no          | Public DSN for optional browser error reports in production builds.                                                                                       |
   | `NOTION_TOKEN`                                       | no          | Reads lessons from Notion pages instead of a Google Doc (setup below).                                                                                    |

5. **Deploy**, then redeploy once after adding variables so the functions pick them up.

To enable browser error reporting, create a Sentry browser project and set `VITE_SENTRY_DSN` in Vercel Production before redeploying. Use the public client DSN only. For other regions or self-hosting, allow the DSN origin in `connect-src` in `vercel.json`. Leave the variable unset to disable reporting.

The SDK loads on the first uncaught error, unhandled rejection, React boundary failure or language startup failure. Reports use fixed error categories and positions in built JavaScript assets. They omit raw messages, page URLs and breadcrumbs. Session replay, source map uploads and API monitoring are off.

All POST endpoints require JSON and a matching HTTPS Origin, with HTTP allowed on loopback for local development. Keep the class code enabled. A client outside a browser can supply its own Origin.

Use one Redis database per environment across all instances. The server counts requests per IP hash over ten minutes using an atomic sliding window. AI operations share a budget of 40 requests. Speech, document access, call tokens, feedback and failed code guesses have separate budgets. A partial configuration or a Redis failure returns 503 on limited requests. With both pairs absent, limits apply only within a warm instance and reset on cold starts.

## Infrastructure as code (planned)

Vercel continues to host the app and serverless functions. [`vercel.json`](vercel.json) and the [CI workflow](.github/workflows/ci.yml) describe existing deployment configuration and checks. Terraform is a proposed addition, not a requirement for running the app.

- Learn the workflow in a local [Terraform lab](https://developer.hashicorp.com/terraform/cli/run) using the built-in `terraform_data` resource. Review the plan, inspect the state, and remove the lab cleanly without touching cloud resources.
- Once the local lab is complete, evaluate a separate sandbox for the infrastructure behind [lesson search](RAG.md), using synthetic data only. If the selected provider supports it, Terraform can manage the sandbox project and its infrastructure settings; keep Postgres schema, RLS policies, and indexes in versioned SQL migrations.
- Commit HCL and the provider lock file, not state, saved plans, or credentials. Before any shared deployment, use protected remote state, separate staging and production, and review the plan in a pull request before an approved apply.

## Using it with students

1. In Google Docs, set the lesson document to **Share → General access → Anyone with the link → Viewer**.
2. Open the app, paste the document link, then open **⚙️ Settings → Document** and press **Copy student link**. It looks like `https://your-app.vercel.app/?doc=DOCUMENT_ID`.
3. Send that link to the student (or the whole class, if they share one document). They open it, enter the class code once, and see every lesson.
4. On your own device, open **⚙️ Settings → Teacher** and enter the teacher code (`APP_TEACHER_CODE`) to turn on the teacher's tools. Don't give this code to students.

When you add a lesson to the document, students press **↻** (sync) next to the document's name to get it. The **Tutorial** page explains the rest of the app to them.

## Optional: high-quality voices (Google Cloud Text-to-Speech)

With `GOOGLE_TTS_API_KEY` set, every 🔊 button, Listen read-through and read-aloud exercise uses Google Cloud WaveNet voices across all seven languages (4 million characters/month free, $4 per million after). Each phrase is cached in the browser and in serverless memory so it is only synthesized once.

1. Open [console.cloud.google.com](https://console.cloud.google.com) and make sure a billing account is linked (Google requires one even for the free tier).
2. Open **APIs & Services → Library**, search for **Cloud Text-to-Speech API**, and press **Enable**.
3. Open **APIs & Services → Credentials → + Create credentials → API key**.
4. Click the new key → **API restrictions → Restrict key** → choose only **Cloud Text-to-Speech API**, then **Save**.
5. In Vercel (**Project → Settings → Environment Variables**), add `GOOGLE_TTS_API_KEY` with that key (and optionally to `.env.local` for local `yarn start`), then redeploy.

Keep the key private and never commit it. Without it, the app automatically falls back to browser voices.

## Optional: feedback from students in Telegram

With these two variables set, a **Feedback** button appears in the top bar. Students can report a bug, suggest a change or write anything, with up to 3 screenshots (attached, pasted or dropped). Each message arrives in your Telegram with the page it was sent from and the browser. Without them, the button is hidden.

1. In Telegram, open [@BotFather](https://t.me/BotFather), send `/newbot` and follow the steps. It gives you a token like `123456789:AA…`: that is `TELEGRAM_BOT_TOKEN`.
2. Open your new bot and press **Start** (a bot can't write to you first).
3. Open `https://api.telegram.org/bot<TOKEN>/getUpdates` in a browser, with your token in place of `<TOKEN>`. Find `"chat":{"id":…}`: that number is `TELEGRAM_CHAT_ID`. To get reports in a group instead, add the bot to the group, send a message there, and use the group's id (it starts with `-`).
4. Add both variables in Vercel and redeploy.

Keep the token private: anyone with it can send messages as the bot.

## Optional: lessons in Notion

Instead of a Google Doc, the app can read a Notion page: paste its link on the first screen (or in **Settings → Change document**). The lessons are written the same way, `12.11.2026 1 Leçon` and everything under it, and the page can hold them in any of these shapes:

- one under another on the page;
- as **sub-pages**, each titled like `12.11.2026 1 Leçon`;
- as rows of a **database**: a row titled `12.11.2026 1 Leçon`, or any title plus a **Date** column (the app builds the heading from the date).

Tables become “word — translation — transcription” lines, toggles and columns are read too, and a Meet or Zoom link hidden behind text still counts for **Enter the lesson**. Notion pages can’t be edited inside the app; the Document page links to Notion instead.

Notion only lets apps read pages through an integration, so this needs a one-time setup:

1. Open [notion.so/my-integrations](https://www.notion.so/my-integrations) → **New integration**, type **Internal**, any name (for example “Cahier”), your workspace.
2. Under **Capabilities**, keep **Read content**.
3. Copy the **Internal Integration Secret** and add it in Vercel as `NOTION_TOKEN`. Redeploy.
4. In Notion, open the lesson page → **•••** (top right) → **Connections** → add the integration. Sub-pages and databases inside it are included.

Every student link for that page (**Settings → Copy student link**) works like the Google Doc one. If the app says it can’t see the page, step 4 was skipped for that page.

## Optional: Zoom calls inside the app

Google Meet links always open in a small separate window: Google doesn’t let Meet run inside other websites. Zoom can run inside the page with Zoom’s Meeting SDK, which needs a free Zoom developer app:

1. Sign in at [marketplace.zoom.us](https://marketplace.zoom.us) with your Zoom account → **Develop → Build App → General App**.
2. Under **Features → Embed**, turn on **Meeting SDK**.
3. Copy the app’s **Client ID** and **Client Secret** (under **App Credentials**).
4. In Vercel, add `ZOOM_SDK_KEY` (the Client ID) and `ZOOM_SDK_SECRET` (the Client Secret). Redeploy.

Then a Zoom link in the document (`https://…zoom.us/j/12345678901?pwd=…`, with `Passcode: …` next to it if the meeting has one) shows **Join here** in the lesson space. Without these variables, Zoom links simply open in Zoom.

Limits to know:

- The app joins as a **participant**. Start the meeting as host from the Zoom app, or turn on **Allow participants to join before host** for the meeting. Hosting from the app would need a Zoom sign-in (OAuth), which isn’t built yet.
- Zoom only lets an unpublished developer app join meetings of its **own account**. For students joining your meetings that’s fine; joining other people’s meetings needs Zoom’s app review.
- The SDK is large (about 1 MB compressed), so it downloads only when someone presses **Join here**.
- Embedded Zoom and its renderer use a dedicated, pinned React 18 runtime. Recheck the SDK’s React 19 support at each upgrade before removing the two Zoom aliases and the runtime plugin.

## Optional: video calls on Jitsi inside the app

The lesson space can run the call itself, on Jitsi as a Service (JaaS, by 8x8): the teacher and the student open the lesson space on the same document and press **Join the call**, with nothing to install and no account. Both land in the same room, a new one each day; the teacher (with the teacher code on that device) joins as its moderator. The free **Developer** plan covers **25 monthly active users** (everyone who joins at least one call that month, the teacher included) with unlimited minutes; above that, plans start at $99 a month for 300 (see 8x8's prices).

1. Create a free account at [jaas.8x8.vc](https://jaas.8x8.vc) and copy the **AppID** (`vpaas-magic-cookie-…`).
2. Make a key pair on your computer:
   `ssh-keygen -t rsa -b 4096 -m PEM -f jaas-key` and then `openssl rsa -in jaas-key -pubout -outform PEM -out jaas-key.pub`.
3. In the JaaS console, **API Keys → Add API key**: upload `jaas-key.pub`, and copy the **Key ID** it shows (`vpaas-magic-cookie-…/1a2b3c`).
4. In Vercel, add `JAAS_APP_ID`, `JAAS_KEY_ID` and `JAAS_PRIVATE_KEY` (the whole content of `jaas-key`, from `-----BEGIN` to `-----END`). Redeploy. Keep `jaas-key` private and out of the repository.

Without these variables the lesson space shows the document's Meet or Zoom link as before; with them, the Jitsi call comes first and the document's link stays below it. Recording, streaming and phone dial-in are off: they cost extra on JaaS.

## Optional: a live board for teacher and student

The board in the lesson space works on its own device without any setup; the student sees it when the teacher shares the screen. With [Supabase](https://supabase.com) connected, the teacher and the student draw on **the same board at once** and see each other's pointer and name. Strokes travel through Supabase Realtime and are merged on each device, so drawing at the same time loses nothing; nothing is stored at Supabase.

1. Create a free account at [supabase.com](https://supabase.com) and a **New project** (any name, any region close to you; the database password isn't needed by the app).
2. Open **Project Settings → API** (or **API Keys**) and copy the **Project URL** and the **anon** / **publishable** key. That key is public by design: it is sent to the browser.
3. In Vercel, add `SUPABASE_URL` and `SUPABASE_ANON_KEY`. Redeploy.

Then both open the lesson space (**Lesson space**) and press **Open the board**; the line above it turns green and lists who is there. Everyone with the student link to the same document joins the same board, one board a day. The free plan's limits (hundreds of people at once, millions of messages a month) are far above a class's needs. Pictures over about 180 KB stay on the device that pasted them.

During local development without Supabase, two tabs of the same browser share the board, to try it out.

## Pages

Every section has its own address, so links can be shared and the browser’s Back button works.

| Page                      | Address                                                                                                                                                                           |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home                      | `/`                                                                                                                                                                               |
| Lesson history            | `/lessons` (newest), `/lessons/2026-11-12_7` (one lesson)                                                                                                                         |
| Downloaded lessons        | `/all-lessons` (a tab of Lesson history)                                                                                                                                          |
| Vocabulary                | `/everyday-english` (A0–A1 grammar & vocabulary path, 14 topics) and `/everyday-french` (French topic roadmap and links) and `/everyday-french/preparation-b1` (DELF B1 practice) |
| Verbs                     | `/verbs`, `/verbs/aller`… (core French verbs in the present tense and built-in exercises)                                                                                         |
| Phonetics                 | `/phonetics`, `/phonetics/alphabet`, `/phonetics/a`… (French alphabet, core sounds and exercises)                                                                                 |
| Games                     | `/games` (Crossword built from the vocabulary of studied languages)                                                                                                               |
| A question for discussion | `/discuss`                                                                                                                                                                        |
| Level test                | `/level-test` (also works standalone without a document)                                                                                                                          |
| Document                  | `/document`                                                                                                                                                                       |
| Words to learn            | `/my-words`                                                                                                                                                                       |
| Mistakes                  | `/mistakes`                                                                                                                                                                       |
| Stats                     | `/stats`                                                                                                                                                                          |
| Text analysis             | `/text`                                                                                                                                                                           |
| Photo parsing             | `/photo`                                                                                                                                                                          |
| Tutorial                  | `/tutorial`                                                                                                                                                                       |
| News                      | `/news`                                                                                                                                                                           |
| Settings                  | `/settings`                                                                                                                                                                       |
| Lesson space              | `/call` (opened by **Lesson space**, not in the menu)                                                                                                                             |

`vercel.json` sends every address except `/api/…` to the app, so refreshing any page works.

## Local development

```bash
yarn install
echo "ANTHROPIC_API_KEY=your-key" > .env.local
yarn start   # the UI and the api/ functions together (vercel dev)
```

| Command                             | What it does                                                                                                  |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `yarn start`                        | Runs the app with its API functions (needs `.env.local`).                                                     |
| `yarn dev`                          | UI only (Vite); documents won’t load without the API.                                                         |
| `yarn build`                        | Type-checks and builds into `dist/`.                                                                          |
| `yarn typecheck`                    | Checks the app, API, Vite config, build tools and TypeScript skill scripts.                                   |
| `yarn lint` / `yarn lint:fix`       | ESLint includes Prettier and fails on warnings. `:fix` repairs what it can.                                   |
| `yarn format` / `yarn format:check` | Prettier on every file, or only a check.                                                                      |
| `yarn check:texts`                  | Checks all 7 interface languages and News for missing/unused keys, placeholders, quotes and typos.            |
| `yarn check:api-security`           | Checks API handler guards and error handling against the conventions in [TESTING.md](TESTING.md).             |
| `yarn check:duplicates`             | Reports both locations of repeated blocks of at least 150 tokens in `src/` and `api/`.                        |
| `yarn verify`                       | Runs lint, CSS lint, format, types, FSD, Knip, `check:texts`, API guards, duplicate detection and unit tests. |
| `yarn test`                         | Runs the Vitest suite.                                                                                        |
| `yarn perf:budget`                  | Checks startup JavaScript, catalogs, CSS, Zoom and other lazy chunk gzip budgets.                             |

`resolutions` in `package.json` forces patched versions of `nanoid`, `lodash-es` and `katex`, which Excalidraw 0.18.1 (the newest) pulls in with known vulnerabilities; `yarn audit --groups dependencies` then finds none. Remove them when an Excalidraw release brings those versions itself, and check the board’s Mermaid tool (More tools → Mermaid to Excalidraw) after changing them.

In VS Code, the workspace settings in `.vscode/` format and fix files on save (needs the ESLint and Prettier extensions, which VS Code suggests).

### Code style

The rules for the code are in [CODE_STYLE.md](CODE_STYLE.md). A pre-commit hook (`.husky/pre-commit`, installed by `yarn install`) enforces the checkable ones: it fixes and lints the staged files, then runs the typecheck, FSD rules, Knip, `check:texts`, API guard checks, duplicate detection and unit tests. A commit that fails is refused; fix what it reports, or run `yarn lint:fix`, and commit again.

### Testing

What checks the code now and the plan for tests (Vitest, component tests, Playwright, CI): [TESTING.md](TESTING.md).

### Claude Code

Agent instructions and session hygiene live in [AGENTS.md](AGENTS.md).

Antigravity and Codex share scripts in `.agents/hooks/` through symlinks in `.codex/hooks/`. Each keeps its own `hooks.json` and message format. The project includes hooks (format after each edit, guard, typecheck, `check-texts` and News reminder at the end of a turn, session briefing), the skills `run-languageswithvlad`, `check-a11y`, `audit-app` (a whole-app pass for bugs, exercise and text mistakes, and UI/UX problems), `commit-message` and `commit-and-push`, and the `translator` subagent (`.agents/agents/translator.md`), which fills in and reviews the seven interface languages.

Set up personally, in `~/.claude/` (not in the repo): the status line in the terminal (folder, branch, model, how full the context is, session age, the 5-hour usage limit; context and age turn yellow, then red), the session-age reminder and notifications.

Not used yet, most useful first:

1. **`/code-review` and `/security-review`** on a change before committing it. `/security-review` matters most for `api/`, which holds the Anthropic key, the class-code check and the Google service account.
2. **Plan mode** (Shift+Tab) for the big TODO items: the exercise builder, the student roadmap, translation languages beyond Russian.
3. **The Notion connector**, authorised through `/mcp`, so Claude can read lessons from Notion while debugging. Google Docs and Drive are already connected.
4. **Worktrees** for working on two independent TODO items at the same time.
5. **Automation:** `/schedule` for a weekly check of outdated or vulnerable dependencies; `claude -p` in GitHub Actions to review every pull request.
6. **Rewind** (Esc Esc): rolls the conversation and file changes back to an earlier point.

## Project structure

```
api/                serverless functions (Vercel)
  _lib/http.ts      what every endpoint shares: class code check, input reading, errors
  _lib/claude.ts    calls to Claude, photo checks
  _lib/google.ts    writing to Google Docs with the service account
  _lib/prompts.ts   every prompt sent to Claude
  _lib/telegram.ts  sending feedback to the teacher’s Telegram
  _lib/zoom.ts      signing Zoom Meeting SDK joins
  _lib/jitsi.ts     signing Jitsi (JaaS) call tokens
  _lib/notion.ts    reading a Notion page as lesson text, adding lessons to it
  _lib/lessons.ts   finding one lesson's heading in a document, to write under it
  _lib/tts.ts       Google Cloud Text-to-Speech WaveNet synthesis and cache
  doc.ts            reads the Google Doc (or the Notion page)
  analyze.ts        prepares a lesson (words, pairs, verbs, extras, phonetics, homework, exercises, groups), verb tables and discussion questions
  gaps.ts           fill-the-gap sentences
  paper.ts          from paper: underlined words on a photo, handwritten notes, textbook pages
  text.ts           a selected word's card (the word menu); a pasted text translated, exercises
  speech.ts         synthesizes MP3 speech audio via Google Cloud WaveNet
  append.ts         adds a lesson to the Google Doc
  feedback.ts       bug reports and ideas from students, to Telegram
  call-token.ts     a Zoom signature or a Jitsi (JaaS) token for joining a call inside the app
  health.ts         what the server is set up for
src/                the app in Feature-Sliced Design layers; a layer imports only from the layers below it
  app/              the shell: App.tsx (top bar, menu, routing, syncing the document), main.tsx, styles.css,
                    TooltipLayer
  pages/            one slice per section: home, lessons (Lesson history with its two tabs, Lessons and
                    Downloaded lessons), document, call (the lesson space, with the board, video calls, Make an
                    exercise and the quiz game), my-words, mistakes, stats, photo, text, tutorial, news,
                    settings, connect, code-gate; code and texts (i18n/) only one page needs stay inside it
  widgets/          big blocks several pages share: word-list (a word list with its exercises, flashcards,
                    match and groups by meaning), lesson-view (a lesson with its tabs; the page hands it the
                    word list and homework exercises), lesson-notes (collapsible Lesson notes card shared by
                    Lesson space and Vocabulary lessons), homework-exercise, word-menu, discussion,
                    word-notes, next-lesson-badge, feedback
  features/         one thing the student or teacher does, each a slice with its UI and logic: import-book,
                    send-to-teacher, look-up-word, star-word, conjugate-verb (a verb list with tables, drill
                    and quiz), quiz, gap-fill, writing-task
  entities/         the app's things, each with its types, Claude normalizers, logic and small UI;
                    used from outside only through its index.ts (@x/ holds what one entity lends another)
    lesson/         Lesson, reading the document, the lesson bank, removed words, quizzes, warm-up, next lesson,
                    the grammar rule box
    word/           Word, progress, transcription, word notes and cards (from photos, texts, the word menu),
                    the list of mistakes
    verb/           verb types, tenses, negation, futur proche, verb groups, the conjugation table
    homework/       the homework line and written answers
    board/          what the live board sends and saves, checked
    news/           the News entries
  shared/           code that knows nothing of lessons or words (Feature-Sliced Design's lowest layer)
    api/            the client for the functions in api/, and the live board's connection
    config/         routes, settings, the teacher code, languages and tenses, Tutorial cards
    i18n/           interface languages: core.tsx, and messages/ with the texts several slices use, in en, ru,
                    fr, de, es, pt, it
    lib/            storage, dates, the router, speech, images, PDF pages, grading, JSON helpers
    ui/             PageHead, HelpLink, WaitingFact, Speak, SpeechNote, ExerciseHead, CallCard, LanguagePicker, Avatar
public/             the app icon (icon.svg and the PNGs drawn from it) and manifest.webmanifest
```

## Costs

Claude is called when a lesson is first prepared, when a verb is first opened, for each new set of gap sentences, for each photo or PDF, for each discussion question, and on the Text page for each explained word, each translation and each set of exercises; for each written homework answer checked and each homework made from a lesson. Lessons and verbs are cached in each student’s browser, and warm server instances reuse identical answers, so a class sharing one document mostly pays for each lesson once per student device. Set a monthly spend limit in the Anthropic console.

## Limits

- Progress, stars, notes, streaks and lessons from photos or PDFs live in each browser (localStorage), so they don’t follow a student to another device.
- Progress updates appear across tabs using the same document. On browsers with Web Locks, simultaneous answers are written one tab at a time. Older browsers refresh from the latest saved progress before writing.
- Private documents can’t be read; they must be shared by link.
- **Exercise** on a group of words needs at least 3 ticked words in one language, and sends Claude at most 30 of them (the weaker ones first, among those with a translation). In development (`yarn start`), React's StrictMode asks Claude twice for each round; the first answer is ignored, and production asks once.
- A textbook PDF is read 20 pages at a time; scanned pages are heavy, so a long scanned chapter may need to be split.
- The Google Docs editor in **Document** may not load in browsers that block third-party cookies (often Safari); the page links to the document in a new tab instead.

### Sharing the public level test

The production build generates `level-test.html` with its own preview image, adds an absolute sitemap link to `robots.txt` and lists only `/level-test` in `sitemap.xml`. Vercel rewrites the public test URL to this HTML. The home route opens a notebook by default.

For custom domains set the build variable `SITE_ORIGIN` to the public HTTPS origin. By default the build uses `VERCEL_PROJECT_PRODUCTION_URL`, then `VERCEL_URL`. Local preview builds use `http://localhost:4173`.
