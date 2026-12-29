# French Phonetics Zero-to-A1/A2 Guided Course — Design Spec & Roadmap

Date: 2026-12-29.

## Intent

A student arriving with **zero knowledge of French** currently opens `/phonetics` and sees a flat grid of 15 standalone lessons (`alphabet`, `a`, `ou`, `au`, `u`, `oi`, `silent-final-letters`, `ei-ai`, `eu-eau`, `de-des`, `ez-e-er`, `s-z`, `g`, `c`, `h-muet`), only three quiz formats, and examples drawn from mixed A0–B1 vocabulary (_dessous, basque, visser, hêtres_). Essential A0–A1 sounds are missing — including basic oral vowels (`i`, `o`, `é/è/ê`, `e caduc`), all **nasal vowels** (`on`, `an/en`, `in/un`), the `ui` glide (_je suis, huit, nuit_), core consonants (`ch/j`, `r`, `gn/ill/ph`), and **prosody** (rhythm, question intonation, elision, liaison, enchaînement).

This design turns `/phonetics` into a **step-by-step FLE-aligned learning path** that takes an absolute beginner from their first letter to fluent A1–A2 reading and listening — while **recycling useful beginner vocabulary and first grammar steps** at every stage, keeping sessions short and fun, and preserving full teacher/student freedom to jump directly to any lesson.

## Goals

- **Complete zero-to-A1/A2 French phonetic syllabus** across **7 ordered stages (32 lessons total: 15 existing slugs preserved + 17 new lessons)** mirroring the progression of standard FLE textbooks (_Édito A1_, _Alter Ego+ A1_, _Cosmopolite A1_, _Défi A1_, _Phonétique progressive du français A1_).
- **Cumulative vocabulary & grammar spiral:** every stage only introduces words whose reading rules have already been unlocked (plus transparent cognates), displays 7-language meanings on word cards, embeds A0–A1 grammar micro-patterns directly into phonetics drills, and cross-links to matching `/everyday-french` and `/verbs` lessons.
- **Guided bite-sized lesson flow** (Hear → Read words with meanings → Don't confuse → Short varied exercises → Decodable mini-dialogue) with a one-tap toggle to view the full single-page reference (for teachers and quick review).
- **12 distinct, zero-AI exercise mechanics** covering ear training, decoding, grammar-by-ear, tactile silent-letter/liaison markup, tile spelling, and optional private self-recording (`MediaRecorder`).
- **Intrinsic motivation & retention system:** guided roadmap with soft unlocks, a top **"Next step"** card, per-stage progress bars, lesson mastery stars, a running **"Words you can now read"** counter, spaced review of missed sound pairs, and unlockable 100%-decodable stage mini-dialogues.
- **Zero paid AI calls, fast bundle:** lazy-load individual lesson data modules on demand so `/phonetics` stays well inside `yarn perf:budget`.

## Non-goals

- Replacing `/everyday-french` or `/verbs` with a merged top-level mega-course (they remain independent sections connected via explicit cross-links).
- Hard-locking lessons behind mandatory tests (teachers and returning students can always open any lesson freely).
- Automated microphone pronunciation scoring or cloud audio uploads (browser speech recognition is unreliable on Safari; optional self-recording stays 100% local in memory and compares **Model → Yours** by ear).
- Cringe gamification (no hearts/lives punishment, leaderboards, or synthetic XP inflation).

## Anti-goals

- Breaking any existing `/phonetics/<slug>` route or resetting saved sound-colour / translation preferences.
- Throwing unlearned nasal/digraph traps or rare B2 words into Stage 0–2 reading lists.
- Shipping a giant monolithic `phonetics` JS chunk that blows past the secondary chunk gzip budget.

## Decisions made with the owner

1. **Progression model:** Guided path with **soft unlocks** — ordered stages, "Next step" card, mastery stars, and stage checkpoints, while still letting teachers or students open any lesson freely.
2. **Vocabulary & grammar integration:** **Integrated FLE spiral inside Phonetics + cross-links** — every stage teaches and recycles useful A0–A1 vocabulary (with word meanings on cards) and beginner grammar micro-patterns, linking directly to matching Vocabulary and Verbs lessons.
3. **Lesson experience & exercises:** **Guided bite-sized lesson flow + 10–12 varied exercises**, keeping the full reference view accessible.
4. **Motivation & retention:** **Intrinsic mastery + spaced sound review + optional local self-recording** (stage progress bars, mastery stars, cumulative "words you can read" counter, automatic recycling of missed sound pairs, private record-and-compare playback with zero AI cost).

---

## 1. The 7-Stage FLE-Aligned Curriculum Roadmap (32 Lessons)

Every modern CEFR A0→A1 FLE textbook follows the same communicative spiral: _First contact → Everyday objects → Introducing yourself → Family & home → Daily routine & verbs → City, café & shopping → Connected speech & travel_. Each stage below locks **sounds**, **useful vocabulary**, and **first grammar** together so students constantly re-encounter what they already know.

> **Decodability rule:** A word used in Stage _N_'s reading list or mini-dialogue may only contain sounds taught in Stages `0..N` (except clearly marked formulaic phrases in Stage 0 such as _bonjour_ and _merci_, and explicit contrast words inside _Don't confuse_ / _Odd one out_).

### Stage 0 — Premier contact : Alphabet, rythme et mélodie (A0 · Day 1)

- **FLE textbook parallel:** _Unité 0 — Premiers contacts_
- **Useful vocabulary (~20 words):** _bonjour, salut, bonsoir, au revoir, merci, oui, non, pardon, s’il vous plaît, ça va, comment, prénom, nom_, numbers `1–5`.
- **First grammar step:** `tu` vs `vous`, formulaic greetings, **intonation as grammar** (statement `↘` vs Yes/No question `↗` without changing word order).
- **Lessons:**
  1. `alphabet` _(existing)_ — **L’alphabet français (A–Z)**: 26 letters, 6 vowels, accents, tricky pairs (`G/J`, `E/I`, `U/V/W`).
  2. `rhythm-intonation` _(new)_ — **Rythme et intonation (`↘` / `↗`)**: equal-length syllables, gentle stress on the final syllable of a phrase, rising melody for questions (`Tu vas bien ? ↗` vs `Tu vas bien. ↘`).
- **App cross-links:** `/everyday-french/saluer-et-etre-poli`
- **Stage 0 Checkpoint:** 4-line café greeting dialogue + _Question or Statement?_ ear drill.

### Stage 1 — Premiers mots : Voyelles simples et lettres muettes (A0)

- **FLE textbook parallel:** _Unité 1 — Premiers mots, objets de la classe et du quotidien_
- **Useful vocabulary (~120 cumulative words):** Concrete everyday nouns & cognates (_papa, ami, chat, table, salade, banane, café, livre, stylo, midi, vélo, moto, photo, porte, école, pomme, bus, rue, lune, soupe, rouge, sac, mer, hôtel, petit, grand, vert_).
- **First grammar step:** Singular articles `le / la` (intro), possessives `ma / ta / sa`, `C’est…`, `Papa a…`, and **first gender sound rule** (silent final consonant in masculine → adding `-e` makes it audible: _petit / petite_, _grand / grande_, _vert / verte_).
- **Lessons:** 3. `a` _(existing — 40 simple words)_ — **A — `[a]`** (`a`, `à`): 40 starter words (`la, là, papa, ami, chat, table, salade, banane, chocolat…`). 4. `i-y` _(new — 30+ simple words)_ — **I / Y — `[i]`**: crisp smiling `[i]` (`ami, ici, midi, lire, livre, stylo, merci, gris, lit, riz, taxi, valise, mardi, film, kilo, pyjama…`). 5. `o` _(new — 30+ simple words)_ — **O — `[o]` / `[ɔ]`**: closed `[o]` (`vélo, moto, photo, zéro, dos, mot, hôtel, piano, radio`) vs open `[ɔ]` (`porte, école, pomme, poste, robe, bol, sport, tomate, chocolat`). 6. `ou` _(existing, enriched with A0 meanings)_ — **OU — `[u]`**: `bonjour, vous, rouge, soupe, route, jour, loup, poule, où, goût`. 7. `u` _(existing, enriched)_ — **U — `[y]`**: tongue forward like `[i]` + rounded lips like `[u]`; `[y]` vs `[u]` (`tu/tout`, `rue/roue`, `vu/vous`, `bus, lune, salut, menu, jus, sûr`). 8. `silent-final-letters` _(existing)_ — **Lettres muettes à la fin (`-s, -t, -d, -p, -x, -z, -e` & CaReFuL)**: core decoding rule + masculine/feminine audible consonant shift (`petit/petite`, `grand/grande`).
- **Stage 1 Checkpoint:** **"Un café et une salade"** — 100% decodable mini-dialogue using only Stage 0–1 sounds + _Silent Letter Tap_ round.

### Stage 2 — Se présenter : Accents sur E, glissantes et élision (A0–A1)

- **FLE textbook parallel:** _Unité 1–2 — Se présenter, identité, pays, nationalités, nombres 0–20_
- **Useful vocabulary (~200 cumulative words):** Identity, countries & nationalities (_France, Italie, Espagne, français/française, anglais/anglaise, étudiant/étudiante, professeur, prénom, nom, ville, rue, hôtel, école_), numbers `0–20` (_trois, huit, seize_), core pronouns (_moi, toi, lui_).
- **First grammar step:** `être` (`je suis, tu es, il/elle est`), `avoir` (`j’ai, tu as, il/elle a`), **elision** (`j’ai, j’habite, je m’appelle, l’ami, l’école, c’est`), masculine/feminine agreement.
- **Lessons:** 9. `e-accents` _(new)_ — **É / È / Ê — `[e]` vs `[ɛ]`**: closed `[e]` (`café, été, école, téléphone, cinéma, vélo, déjà, étudiant`) vs open `[ɛ]` (`mère, père, frère, fenêtre, tête, fête, crème, règle`). 10. `ei-ai` _(existing)_ — **EI / AI — `[ɛ]`**: `neige, chaise, lait, fraise, maison, j’ai, français/française, seize`. 11. `oi` _(existing)_ — **OI — `[wa]`**: `moi, toi, trois, bonsoir, voiture, boire, voir, au revoir, poisson`. 12. `ui-oui` _(new)_ — **UI / OUI — `[ɥi]` vs `[wi]`**: essential A0 glide (`je suis`, `huit`, `nuit`, `pluie`, `cuisine`, `fruit`, `aujourd’hui`, `lui`) vs `oui`, `Louis`, `kiwi`. 13. `elision` _(new)_ — **L’élision (`l’`, `j’`, `c’`, `d’`, `m’`)**: two written words spoken as one smooth syllable (`j’ai`, `j’habite`, `je m’appelle`, `l’ami`, `l’école`, `l’hôtel`, `c’est`).
- **App cross-links:** `/everyday-french/se-presenter-et-parler-de-soi`, `/verbs/etre`, `/verbs/avoir`
- **Stage 2 Checkpoint:** **"Bonjour, je m’appelle Léa"** — Decodable self-introduction dialogue + _Hear the Grammar_ (`masc` vs `fem`, `j’ai / tu as / il a`).

### Stage 3 — La famille, la maison et les nasales : Voyelles nasales et pluriel (A1)

- **FLE textbook parallel:** _Unité 2–3 — La famille, la maison, les goûts, nombres 20–69_
- **Useful vocabulary (~290 cumulative words):** Family (_maman, enfant, cousin, oncle, tante, grand-père_), home (_maison, chambre, salon, jardin, balcon_), food (_pain, vin, croissant, bonbon, orange_), numbers `20–60` (_vingt, trente, quarante, cinquante_), core adjectives (_bon/bonne, grand/grande, content/contente, brun/brune_).
- **First grammar step:** Singular vs plural articles (`le/les`, `un/une/des`, `de/des`, `ce/ces`, `mon/ma/mes`), **nasal ↔ oral gender alternation** (`un/une`, `bon/bonne`, `italien/italienne`, `voisin/voisine`, `américain/américaine`), `ils sont / ils ont / ils vont`.
- **Lessons:** 14. `on` _(new)_ — **ON / OM — `[ɔ̃]`**: `bonjour, bon, non, nom, prénom, maison, garçon, poisson, salon, mon/ton/son, ils sont / ont / vont`. 15. `an-en` _(new)_ — **AN / EN / AM / EM — `[ɑ̃]`**: `France, français, ans, blanc, grand, maman, enfant, temps, chambre, trente, comment, dans, dimanche`. 16. `in-un` _(new)_ — **IN / AIN / EIN / UN — `[ɛ̃]`**: `un, lundi, matin, pain, main, train, vin, cinq, vingt, jardin, bien, demain, magasin, cousin`. 17. `nasal-vs-oral` _(new)_ — **Voyelle nasale ou orale ? (`un / une`, `bon / bonne`)**: **Grammar × Phonetics bridge** — why adding `-e` or doubling `n/m` cancels nasality (`un [ɛ̃]` → `une [yn]`, `bon [bɔ̃]` → `bonne [bɔn]`, `italien` → `italienne`, `banane` vs `banc`). 18. `de-des` _(existing)_ — **DE / DES · LE / LES · CE / CES (`[ə]` vs `[e]`)**: hearing singular vs plural when final `-s` is silent (`le chat / les chats`, `ce sac / ces sacs`, `mes / tes / ses`).
- **App cross-links:** `/everyday-french/faire-les-courses`
- **Stage 3 Checkpoint:** **"Dans ma maison"** — Decodable family & home mini-story + _Hear the Grammar_ (`1` vs `2+`, `Masc` vs `Fem` nasal/oral).

### Stage 4 — Le quotidien : Premiers verbes, voyelles arrondies et E caduc (A1)

- **FLE textbook parallel:** _Unité 3–4 — La journée, l’heure, les jours de la semaine, les loisirs_
- **Useful vocabulary (~380 cumulative words):** Days of the week (_lundi–dimanche_), time (_heure, matin, soir, semaine_), high-frequency `-er` verbs (_parler, aimer, habiter, travailler, manger, écouter, regarder, jouer, chanter, acheter, chercher_), colors & weather (_bleu, jaune, beau, chaud, manteau, fleur_).
- **First grammar step:** Present tense of regular `-er` verbs (`je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent`), **silent `-ent`**, negation `ne… pas`, telling time (`il est deux heures`), `il fait beau / chaud`.
- **Lessons:** 19. `au` _(existing)_ — **AU / EAU / Ô — `[o]`**: `aussi, beaucoup, eau, chaud, beau, bateau, gâteau, château, nouveau, jaune, au café`. 20. `eu-eau` _(existing)_ — **EU / ŒU — `[ø]` / `[œ]` (vs `EAU [o]`)**: `deux, bleu, peu, feu, je veux, il peut` vs `heure, fleur, sœur, cœur, peur, neuf`. 21. `e-caduc` _(new)_ — **Le E muet / caduc (`[ə]` vs `∅`)**: when `e` is pronounced (`je, me, te, le, petit, demain, menu`) vs dropped in natural rhythm (`samedi [sam.di]`, `petit café`, `fenêtre`, `acheter`). 22. `ez-e-er` _(existing)_ — **`-EZ / -É / -ER` — `[e]`**: one sound for three key verb forms (`parler`, `vous parlez`, `parlé`, `chez`, `nez`) vs pronounced `-er` (`mer, hiver, cher`). 23. `silent-ent` _(new)_ — **Le `-ent` muet des verbes (`il parle = ils parlent`)**: silent 3rd-person plural verb `-ent` (`ils parlent, ils aiment, ils regardent`) vs pronounced `-ment` / `-ent` (`vraiment, lentement, vent, enfant, client`) and audible irregular plurals (`ils finissent, ils viennent, ils prennent`).
- **App cross-links:** `/verbs/premier-groupe`, `/verbs/vouloir`, `/verbs/pouvoir`, `/everyday-french/parler-de-la-meteo`
- **Stage 4 Checkpoint:** **"Une journée à Paris"** — Decodable daily-routine dialogue + _Silent Letter Tap_ on a `-er` verb paragraph.

### Stage 5 — En ville et au café : Les consonnes qui changent (A1)

- **FLE textbook parallel:** _Unité 4–5 — En ville, achats, au café/restaurant, transports_
- **Useful vocabulary (~470 cumulative words):** Places & transport (_gare, cinéma, pharmacie, boulangerie, marché, quartier, restaurant, magasin, billet, train, métro, valise_), café & market (_poisson, fromage, citron, cerise, champignon, jus, thé_), family & nature (_famille, fille, soleil, montagne, campagne, travailler_).
- **First grammar step:** `aller`, `faire`, `prendre`, `venir`, contracted articles (`au, à la, à l’, aux`), partitives (`du, de la, des`), question words (`qui, que, quand, qu’est-ce que`).
- **Lessons:** 24. `ch-j` _(new)_ — **CH `[ʃ]` vs J / G `[ʒ]`**: voiceless vs voiced pair (`chat, chaise, chocolat, chaud, marché, chercher` vs `je, bonjour, jour, jardin, jupe, jaune, jus, manger`; pairs `chou/joue`, `chez/j’ai`, `cache/cage`). 25. `s-z` _(existing)_ — **S / SS / Z — `[s]` vs `[z]`**: `sac, poisson, dessert, bus` vs `maison, poison, désert, cousin, zéro, onze`. 26. `c` _(existing)_ — **C / Ç / QU — `[k]` vs `[s]`**: `café, carte, qui, quatre` vs `cinéma, citron, cerise, ça, garçon, français`. 27. `g` _(existing)_ — **G / GU / GE — `[ɡ]` vs `[ʒ]`**: `gare, gâteau, guitare, guide` vs `girafe, gel, orange, nous mangeons`. 28. `r-french` _(new)_ — **Le R français — `[ʁ]`**: soft back-of-tongue friction (never rolled) across initial, medial, final, and cluster positions (`rue, rouge, Paris, merci, frère, train, trois, prendre, partir, parler`). 29. `gn-ill-ph` _(new)_ — **GN `[ɲ]`, ILL `[j]` et PH `[f]`**: the three remaining high-frequency spellings (`montagne, campagne, Espagne, champignon`; `famille, fille, billet, soleil, travailler` vs exceptions `ville, mille`; `photo, pharmacie, téléphone`).
- **App cross-links:** `/everyday-french/prendre-les-transports`, `/everyday-french/prendre-un-taxi`, `/everyday-french/a-la-pharmacie`, `/verbs/aller`, `/verbs/prendre`, `/verbs/faire`
- **Stage 5 Checkpoint:** **"Au marché et à la gare"** — Decodable city & café dialogue + _Consonant Sound Sorter_.

### Stage 6 — Le français connecté : Liaisons, H et vitesse réelle (A1–A2)

- **FLE textbook parallel:** _Unité 6–8 — Raconter, voyager, faire des projets, comprendre le français réel_
- **Useful vocabulary (~550+ cumulative words):** Travel, hotel, time expressions, polite questions, future & past plans (_les amis, les hôtels, les heures, deux ans, trois euros, petit ami, un homme, les héros, les haricots, demain je vais…, hier j’ai…_).
- **First grammar step:** `futur proche` (`je vais aller`), `passé composé` intro (`j’ai parlé`, `nous avons visité`, `vous êtes allé`), polite questions (`comment allez-vous ?`, `vous avez… ?`), plural agreement carried by liaison.
- **Lessons:** 30. `liaison` _(new)_ — **Les liaisons obligatoires (`[z]`, `[n]`, `[t]`)**: mandatory links (`les ‿ amis [z]`, `nous ‿ avons [z]`, `vous ‿ êtes [z]`, `deux ‿ ans [z]`, `un ‿ ami [n]`, `mon ‿ ami [n]`, `c’est ‿ un [t]`, `petit ‿ ami [t]`) and forbidden links (`et | un`, `un garçon | intelligent`). 31. `h-muet` _(existing)_ — **H muet ou H aspiré ? (`l’hôtel` vs `le héros`)**: elision and liaison vs blocked links. 32. `enchainement-spoken` _(new)_ — **Enchaînement et français parlé**: consonant carry-over (`une ‿ amie`, `il ‿ habite`, `elle ‿ aime`, `pour ‿ aller`) + **listening-only** ear awareness for natural spoken contractions (_je suis_ → _chuis_, _tu as_ → _t’as_, _il y a_ → _y a_, dropped _ne_ in _je sais pas_).
- **App cross-links:** `/everyday-french/a-l-aeroport`, `/everyday-french/faire-la-conversation`, `/verbs/venir`, `/verbs/savoir`
- **Stage 6 Final Milestone:** **"Week-end à Lyon"** — Full connected-speech A1–A2 dialogue + _Liaison Builder_ + course completion summary.

---

## 2. Complete Exercise Taxonomy (12 Mechanics, Zero AI Cost)

Every exercise works offline/locally with deterministic grading, instant feedback with IPA + audio + 7-language meaning, keyboard navigation, and a graceful fallback when `useVoiceAvailability()('fr')` is false (gating audio-only drills on voice availability per `CODE_STYLE.md`).

| #   | Exercise                                              | Category            | How it works                                                                                                                                                                                                                                                     | Pedagogical goal                                                                                      | Audio required?                                              | Best stages          |
| --- | ----------------------------------------------------- | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ | -------------------- | ---- |
| 1   | **Same or Different?** (_Pareil ou différent ?_)      | Ear training        | Hear two words or short phrases (`la / là`, `tu / tout`, `il parle / ils parlent`), tap **Same** or **Different** before text is revealed.                                                                                                                       | Pure auditory discrimination before spelling interferes; confidence-boosting warm-up.                 | Yes (gated)                                                  | 0–6                  |
| 2   | **Sound Radar** (_Tu entends `[a]` ?_)                | Ear training        | Hear a single word (hidden text), tap **Yes** or **No** for whether it contains the target sound. Text + IPA reveal after grading.                                                                                                                               | Fast reflex recognition of a brand-new vowel (`[a]`, `[y]`, `[ɔ̃]`, `[ɑ̃]`, `[ɛ̃]`).                     | Yes (gated)                                                  | 1–5                  |
| 3   | **Listen and Choose** _(existing)_                    | Ear training        | Hear one word (normal or slow replay), pick 1 of 3 written minimal-pair options.                                                                                                                                                                                 | Links heard phoneme to written spelling under distraction.                                            | Yes (gated)                                                  | 0–6                  |
| 4   | **Intonation Arrow** (_Question ou phrase ?_)         | Prosody & grammar   | Hear a short sentence (`Tu habites à Paris ? ↗` vs `Tu habites à Paris. ↘`), pick **Question (`↗`)** or **Statement (`↘`)**.                                                                                                                                 | Trains French melody and rising-question grammar from Day 1.                                          | Yes (gated)                                                  | 0, 2, 6              |
| 5   | **Odd One Out** _(existing)_                          | Decoding            | Four written words: tap the 1 that breaks the sound or rule.                                                                                                                                                                                                     | Visual-phonological scanning without relying on audio.                                                | No (audio on reveal)                                         | 0–6                  |
| 6   | **Identify the Pronunciation** _(existing)_           | Decoding            | Word with highlighted letters; pick the matching hidden audio recording (`Sound 1..4`, shuffled; IPA fallback when no voice).                                                                                                                                    | Pure grapheme → phoneme recall without spelling-hint giveaways.                                       | Optional (IPA fallback)                                      | 0–6                  |
| 7   | **Silent Letter Tap** (_Barre les lettres muettes_)   | Decoding            | Tap the silent letters in a word or short sentence (`p e t i t  c h a t`, `i l s  p a r l e n t`), press **Check** to see crossed-out letters and hear it read aloud.                                                                                            | Tactile mastery of French silent endings (`-e, -s, -t, -d, -ent`) and silent `h`.                     | No (audio on reveal)                                         | 1, 4, 6              |
| 8   | **Sound Sorter** (_Trie les mots_)                    | Decoding            | Sort 6–8 simple words into 2–3 sound buckets (`[y]` vs `[u]`, `[a]` vs `[ɑ̃]`, `[s]` vs `[z]`, `[ɡ]` vs `[ʒ]`). Keyboard and tap-to-assign friendly (no drag-only barrier).                                                                                       | Rapid categorization and pattern consolidation across many words.                                     | No (audio on tap/reveal)                                     | 1–6                  |
| 9   | **Grapheme Tile Dictation** (_Construis le mot_)      | Spelling & decoding | Hear a word (`bateau`, `salade`, `bonjour`) and tap grapheme tiles (`b` · `a` · `t` · `eau` + 2 distractors) to build it.                                                                                                                                        | Bridges listening to spelling without overwhelming absolute beginners with accents/keyboard typing.   | Yes (gated)                                                  | 1–5                  |
| 10  | **Hear the Grammar** (_Écoute la grammaire_)          | Grammar × phonetics | Audio-only grammar choice: **Singular vs Plural** (`le livre / les livres`, `l’ami / les amis`), **Masc vs Fem** (`petit / petite`, `bon / bonne`, `français / française`), or **1 person vs several** (`il finit / ils finissent` vs `il parle / ils parlent`). | Proves to beginners that phonetics carries real French meaning and grammar.                           | Yes (gated)                                                  | 1–4, 6               |
| 11  | **Liaison Builder** (_Lier ou séparer ?_)             | Connected speech    | Short phrase with clickable slots between words (`les [?] amis`, `le [?] héros`, `un [?] hôtel`); pick **Link `‿ [z]/[n]/[t]`** or \*\*Separate `                                                                                                                | `\*\* and hear the result.                                                                            | Makes elision, liaison, and aspirated H concrete and visual. | No (audio on reveal) | 2, 6 |
| 12  | **Shadowing: Record & Compare** (_Répète et compare_) | Production          | Optional local `MediaRecorder` widget on sentences & mini-dialogues: hear the model sentence, tap **Record**, speak, and play **Model → Mine** back to back. Audio stays in memory only (revoked on unmount, never uploaded, hidden when mic/API unavailable).   | Gives learners real speaking practice and self-correction with zero AI cost and Safari compatibility. | Yes (gated + mic permission)                                 | 0–6                  |

### Per-Lesson Exercise Recipe (Avoiding Fatigue)

Each lesson does **not** dump all 12 exercises at once. Instead, every lesson ships with a **curated set of 3–5 short exercises** (4–6 items each, ~1–2 min per drill) tailored to its skill:

- **Vowels (`a`, `i-y`, `o`, `ou`, `u`, `on`, `an-en`, `in-un`, `au`, `eu-eau`):** _Same or Different_ (warm-up) → _Listen & Choose_ → _Sound Sorter_ or _Odd One Out_ → _Identify the Pronunciation_ (or _Tile Dictation_ for Stage 1–3 starter vowels).
- **Silent letters & verb endings (`silent-final-letters`, `e-caduc`, `silent-ent`):** _Silent Letter Tap_ → _Hear the Grammar_ → _Odd One Out_ → _Identify the Pronunciation_.
- **Grammar-linked contrasts (`de-des`, `nasal-vs-oral`, `ez-e-er`):** _Same or Different_ → _Hear the Grammar_ → _Listen & Choose_ → _Identify the Pronunciation_.
- **Consonants (`ch-j`, `s-z`, `c`, `g`, `r-french`, `gn-ill-ph`):** _Sound Radar_ / _Listen & Choose_ → _Sound Sorter_ → _Identify the Pronunciation_ → _Shadowing_.
- **Prosody & connected speech (`rhythm-intonation`, `elision`, `liaison`, `h-muet`, `enchainement-spoken`):** _Intonation Arrow_ or _Liaison Builder_ → _Listen & Choose_ → _Odd One Out_ → _Shadowing_.

---

## 3. Guided Bite-Sized Lesson Flow (vs. Full Reference View)

An A0 learner opening a lesson with 40 words, rules, pairs, sentences, and exercises can feel overwhelmed on a 390 px screen. At the same time, teachers and returning learners love scanning the full reference page.

### Solution: Dual Mode Inside `PhoneticsDetail`

Default for beginners (remembered per device via `localStorage`): **Guided Stepper** (5 compact steps with a top step indicator `1 / 5` and **Back / Continue** buttons), plus a compact segmented toggle at the top of the lesson: **`Guided` | `Full page`**.

1. **Step 1 — Hear & Feel (~20 sec):** Target sound hero card (`A — [a]`), large Play / Slow Replay button on the model word, concise 2–3 bullet articulation & spelling rules, and a single **"First contrast"** pair (e.g. _chat_ `[ʃa]` ≠ _chaud_ `[ʃo]`).
2. **Step 2 — Read Simple Words (~1–2 min):** Progressive word grid grouped into short bands when a lesson has 15+ words (e.g. _2–3 letters_ → _Everyday nouns_ → _2–3 syllables_), with **Colour-code sounds** toggle and **7-language translation gloss** (toggleable _Show meanings_ or tap-to-reveal per card, using `useTranslationLanguage()('fr')`, so students learn useful vocabulary while decoding!).
3. **Step 3 — Don’t Confuse (~30 sec):** Minimal pairs with normal & slow side-by-side comparison, plus an inline 3-item **Same or Different?** micro-check (when French voice is available).
4. **Step 4 — Quick Practice (~2–3 min):** The lesson's 3–5 tailored exercises with per-exercise completion ticks (`✓`) and best score. Passing at least 2 exercises (or the lesson's **Quick Check**, ≥80% accuracy) marks the lesson **Mastered ★**.
5. **Step 5 — Real French Moment (~1 min):** Practice sentences + optional **Shadowing (Record & Compare)** + links to the matching **Vocabulary** / **Verbs** lesson and the **"Next lesson →"** CTA button!

In **`Full page`** mode, every section renders continuously just like today (zero workflow regression for teachers using the page during live calls!).

---

## 4. Motivation, Mastery & Spaced Retention System

Designed specifically for **adult & teen zero-knowledge beginners** — encouraging, visible, and grounded in real communicative ability:

### A. Guided Roadmap Index (`/phonetics`)

Replace the flat 15-card wall with a structured, motivating **Path View**:

1. **Hero Strip ("Your French Reading Journey"):**
   - **"Next step" CTA card** pointing to the first unmastered lesson in sequence (e.g., _Stage 1 · Lesson 4: I / Y — `[i]` · ~4 min_).
   - **Tangible progress counters:**
     - `Mastered: X / 32 lessons`
     - **`Words you can now read: ~N`** (calculated strictly from the cumulative unique words of mastered lessons — jumping from 0 → 20 → 60 → 90 → 120+ in the first week gives immediate, authentic pride!).
   - **Quick Sound Review button** (appears whenever missed sound pairs are due for spaced review, showing the due count badge).
2. **7 Collapsible/Visible Stage Cards (Stages 0 → 6):**
   - Stage title, CEFR tag (`A0`, `A0–A1`, `A1`, `A1–A2`), communicative "Can-do" goal (_"Read your first 120 words and order a simple coffee"_), progress bar (`3 / 6`), and stage cross-links (`Vocabulary`, `Verbs`).
   - Inside each stage: ordered lesson cards showing state (**New**, **In progress**, **Mastered ★**), **Next** highlight badge on the recommended lesson, and the **Stage Checkpoint Mini-Dialogue** card at the end of the stage (soft-highlighted once the stage's lessons are mastered, yet always clickable for teachers).
3. **Read Aloud Together (`READINGS`)** stays below the path (and can be tagged with recommended stages so beginners know which passage matches their current stage).

### B. Spaced Sound-Pair Review (Zero AI, Local Calendar Days)

Modelled directly on `src/entities/word/model/review.ts` (1, 3, 7, 14, 30 day schedule):

- Whenever a student finishes any phonetics exercise, record per-lesson mastery and **any missed items** (e.g., missed `tu` vs `tout` in `u`, or missed `banane` in `a`).
- Missed sound items enter a lightweight local review queue (`phonetics-review` in `localStorage`) scheduled for **tomorrow**, advancing `1 → 3 → 7 → 14 → 30` days on clean recalls and resetting to `1` day on a miss.
- Clicking **"Quick Sound Review"** on `/phonetics` launches a 6–8 question mixed warm-up drawing overdue missed items first, then random mastery-check items from already-completed stages.
- Zero AI calls, zero server changes, survives reloads, and works standalone even without a Google/Notion lesson document!

### C. Subtle Micro-Feedback (No Cringe Gamification)

- Inside an exercise round: quiet inline progress (`3 of 6`), green check + audio + **meaning reveal** on correct answers, gentle mouth-position / rule hint on mistakes (never shaming, never losing lives).
- Completing a lesson for the first time shows a compact milestone card: _"Lesson mastered ★ — You can now read +40 new French words! Next: I / Y — `[i]`."_
- Completing all lessons of a Stage unlocks a celebratory **Stage Checkpoint** summary listing the real-world things the student can now read and understand.

---

## 5. Data, Storage & FSD Architecture

### FSD Placement & Bundle Strategy

Everything stays inside `src/pages/phonetics/` (lowest layer that needs it; only promote reusable pieces later if another page adopts them):

```text
src/pages/phonetics/
├── i18n/phonetics.ts                  # All 7 UI languages
├── model/
│   ├── types.ts                       # Lesson, Stage, Exercise union types, Progress types
│   ├── stages.ts                      # 7-stage metadata, lightweight lesson cards, cross-links, checkpoint stories
│   ├── loader.ts                      # Lazy dynamic import() loader + in-memory cache per lesson slug
│   ├── progress.ts                    # useSyncExternalStore mastery + decodable-word count + spaced sound review
│   ├── soundColours.ts                # Split or per-lesson optional colour map so base chunk stays tiny
│   ├── pronunciation.ts               # SOUND_RECORDINGS + spokenExample + explainSound
│   ├── answerMeanings.ts              # Shared core meanings + per-lesson word meanings on PhoneticsExample
│   ├── lessons/                       # One lazy-loaded file per lesson (alphabet.ts, soundA.ts, soundIY.ts, ...)
│   └── checkpoints/                   # 7 decodable stage checkpoint mini-dialogues + mixed review items
└── ui/
    ├── PhoneticsPage.tsx              # Thin orchestrator (≤ 180 lines)
    ├── PhoneticsRoadmap.tsx           # Hero progress strip + 7 stage groups + soft-unlock badges
    ├── PhoneticsDetail.tsx            # Guided stepper / Full-page toggle orchestrator
    ├── LessonStepHear.tsx             # Step 1: sound intro, articulation, first contrast
    ├── LessonStepWords.tsx            # Step 2: progressive word groups + meanings + colour toggle
    ├── PhoneticsQuizExercise.tsx      # Existing choice/audio-choice runner
    ├── SameDifferentExercise.tsx      # Mechanics #1 & #2 & #4 (binary ear-training runner)
    ├── SilentLetterExercise.tsx       # Mechanic #7 (tactile tap-to-cross-out)
    ├── SoundSorterExercise.tsx        # Mechanic #8 (bucket sorting, tap + keyboard)
    ├── TileDictationExercise.tsx      # Mechanic #9 (grapheme tile builder)
    ├── LiaisonBuilderExercise.tsx     # Mechanic #11 (slot link/break builder)
    ├── ShadowingCard.tsx              # Mechanic #12 (local MediaRecorder record & compare)
    └── StageCheckpointView.tsx        # Decodable mini-dialogue + stage mixed check
```

### Key Architectural Improvements

1. **Lazy-load lesson payloads (`model/loader.ts`):** Mirrors `src/pages/everyday-french/model/lessons.ts`. The `/phonetics` roadmap only imports lightweight `stages.ts` metadata (`slug`, `stageId`, `symbol`, `title`, `eyebrow`, `summary`, `wordCount`, `crossLinks`). Opening `/phonetics/a` dynamically `import()`s `./lessons/soundA.ts` with a `<PageLoading>` / error-retry fallback (same `<main>` + `<h1>` guarantees). Keeps the `/phonetics` chunk tiny even with 32 rich lessons!
2. **Word meanings directly on `PhoneticsExample`:** Add optional `meaning?: Record<UiLanguage, string>` on `PhoneticsExample` (or look up `ANSWER_MEANINGS` as fallback) so every example word card in Step 2 can display its 7-language translation without duplicating dictionaries, AND every newly learned lesson contributes accurately to the **"Words you can now read"** counter.
3. **Co-located `colourSpellings` on lessons (optional):** Allow each lazy-loaded lesson to provide its own `colourSpellings` map merged with the shared `SPELLINGS` dictionary, so adding 17 new lessons doesn't bloat a single eager `soundColours.ts` file.
4. **Defensive `localStorage` persistence (`model/progress.ts`):**
   - Key: `'phonetics-progress'` (through `load` / `save` in `@/shared/lib/storage`).
   - Versioned shape (`version: 1`):
     ```ts
     type LessonProgress = {
       completedExercises: readonly string[];
       bestScore?: number; // 0..100
       masteredAt?: string; // local YYYY-MM-DD
     };
     type ReviewItem = {
       id: string; // "<slug>:<kind>:<key>"
       due: string; // local YYYY-MM-DD
       step: number; // index into [1, 3, 7, 14, 30]
     };
     type PhoneticsProgress = {
       version: 1;
       viewMode: 'guided' | 'full';
       showMeanings: boolean;
       lessons: Record<string, LessonProgress>;
       review: ReviewItem[];
     };
     ```
   - `asPhoneticsProgress(raw: unknown)` validates every field defensively, drops unknown/corrupt entries, ignores storage write failures (`QuotaExceededError` / private mode), and exposes `usePhoneticsProgress()` via `useSyncExternalStore`.
5. **Routes & Backwards Compatibility:**
   - Every existing slug in `PHONETICS_SLUGS` (`src/shared/config/routes.ts`) stays valid with its exact URL (`/phonetics/alphabet`, `/phonetics/a`, `/phonetics/ou`, ...).
   - New slugs (`rhythm-intonation`, `i-y`, `o`, `e-accents`, `ui-oui`, `elision`, `on`, `an-en`, `in-un`, `nasal-vs-oral`, `e-caduc`, `silent-ent`, `ch-j`, `r-french`, `gn-ill-ph`, `liaison`, `enchainement-spoken`, plus `stage-0..stage-6` checkpoint routes) are registered in `PHONETICS_SLUGS` only as each phase ships, so `parsePath` never accepts an unbuilt slug.

## 6. Accessibility, Multi-Language & Audio Safeguards

- **All 7 languages:** Every UI string, rule, summary, word meaning, and News entry lives in `i18n/phonetics.ts` / lesson models in `en, ru, fr, de, es, pt, it` (English written first, remaining six via the `translator` subagent, checked by `yarn check:texts`).
- **Voice gating:** Pure-audio exercises (_Same or Different_, _Sound Radar_, _Intonation Arrow_, _Listen and Choose_, _Tile Dictation_, _Hear the Grammar_) gate cleanly on `useVoiceAvailability()('fr')`; non-audio exercises (_Odd One Out_, _Silent Letter Tap_, _Sound Sorter_, _Liaison Builder_, and IPA-fallback _Identify the Pronunciation_) remain 100% playable without a French voice.
- **No-spoiler labels:** Every `<Speak>` button inside an ungraded exercise uses a neutral `label` (never the answer word).
- **Keyboard & touch parity:** _Sound Sorter_, _Silent Letter Tap_, _Tile Dictation_, and _Liaison Builder_ all work via single tap/click and keyboard (`Tab`, `Enter`/`Space`), never requiring pointer drag; global `keydown` listeners ignore focused controls; every icon uses `lucide-react` (`aria-hidden="true"`) and `data-tooltip` (never `title`).
- **MediaRecorder safety:** _Shadowing_ checks `typeof MediaRecorder !== 'undefined' && navigator.mediaDevices?.getUserMedia`, stops tracks and revokes `URL.createObjectURL` on unmount/navigation, and handles denied microphone permission with an inline `role="status"` note.
- **390 px & 1280 px, Light & Dark:** Zero sideways scroll, CSS variables only (`var(--…)`), `prefers-reduced-motion` respected, zero axe-core WCAG 2.1 A/AA violations.
