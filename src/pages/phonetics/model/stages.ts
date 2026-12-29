import {
  AIRPORT_PATH,
  GROCERIES_PATH,
  INTRODUCE_YOURSELF_PATH,
  PHARMACY_PATH,
  POLITENESS_PATH,
  SMALL_TALK_PATH,
  TRANSPORT_PATH,
  VERBS_PATH,
  WEATHER_PATH,
} from '@/shared/config';
import type { UiLanguage } from '@/shared/i18n';

import { type PhoneticsProgress, isLessonMastered } from './progress';
import type { ReadingRule } from './types';

export type CrossLinkLabelKey =
  | 'linkVocabPoliteness'
  | 'linkVocabIntro'
  | 'linkVocabGroceries'
  | 'linkVocabWeather'
  | 'linkVocabTransport'
  | 'linkVocabPharmacy'
  | 'linkVocabAirport'
  | 'linkVocabSmallTalk'
  | 'linkVerbGroup1';

export type PhoneticsCrossLink = {
  path: string;
  labelKey?: CrossLinkLabelKey;
  frenchLabel?: string;
};

export type PhoneticsLessonCard = {
  slug: string;
  stageId: string;
  symbol: string;
  title: string;
  eyebrow: string;
  summary: ReadingRule;
  wordCount: number;
  isAlphabet?: boolean;
};

export type PhoneticsStage = {
  id: string;
  number: number;
  cefr: string;
  title: Record<UiLanguage, string>;
  goal: Record<UiLanguage, string>;
  grammarFocus: Record<UiLanguage, string>;
  crossLinks: readonly PhoneticsCrossLink[];
  lessons: readonly PhoneticsLessonCard[];
};

// Lightweight stage and card metadata so the Phonetics index stays small; full lessons load on demand.
export const PHONETICS_STAGES: readonly PhoneticsStage[] = [
  {
    id: 'stage-0',
    number: 0,
    cefr: 'A0',
    title: {
      en: 'First contact',
      ru: 'Первое знакомство',
      fr: 'Premier contact',
      de: 'Erster Kontakt',
      es: 'Primer contacto',
      pt: 'Primeiro contacto',
      it: 'Primo contatto',
    },
    goal: {
      en: 'Spell your name, recognise all 26 letters and accents, and tell French vowels apart.',
      ru: 'Называйте своё имя по буквам, узнавайте все 26 букв и диакритические знаки и различайте французские гласные.',
      fr: 'Épelez votre nom, reconnaissez les 26 lettres et les accents, et distinguez les voyelles du français.',
      de: 'Buchstabiere deinen Namen, erkenne alle 26 Buchstaben und Akzente und unterscheide die französischen Vokale.',
      es: 'Deletrea tu nombre, reconoce las 26 letras y los acentos y distingue las vocales del francés.',
      pt: 'Soletre o seu nome, reconheça as 26 letras e os acentos e distinga as vogais do francês.',
      it: 'Fai lo spelling del tuo nome, riconosci tutte e 26 le lettere e gli accenti e distingui le vocali del francese.',
    },
    grammarFocus: {
      en: 'Alphabet, vowels and accents',
      ru: 'Алфавит, гласные и диакритические знаки',
      fr: 'Alphabet, voyelles et accents',
      de: 'Alphabet, Vokale und Akzente',
      es: 'Alfabeto, vocales y acentos',
      pt: 'Alfabeto, vogais e acentos',
      it: 'Alfabeto, vocali e accenti',
    },
    crossLinks: [{ path: POLITENESS_PATH, labelKey: 'linkVocabPoliteness' }],
    lessons: [
      {
        slug: 'alphabet',
        stageId: 'stage-0',
        symbol: 'A–Z',
        title: 'L’alphabet français',
        eyebrow: 'Alphabet · A0',
        summary: {
          en: 'The 26 French letters, their names, vowels, accents and tricky pairs (G/J, E/I, U/W).',
          ru: '26 букв французского алфавита, их названия, гласные, диакритические знаки и коварные пары (G/J, E/I, U/W).',
          fr: 'Les 26 lettres du français, leur nom, les voyelles, les accents et les paires à ne pas confondre (G/J, E/I, U/W).',
          de: 'Die 26 französischen Buchstaben, ihre Namen, Vokale, Akzente und knifflige Paare (G/J, E/I, U/W).',
          es: 'Las 26 letras del francés, sus nombres, las vocales, los acentos y los pares que suelen confundirse (G/J, E/I, U/W).',
          pt: 'As 26 letras do francês, os seus nomes, as vogais, os acentos e pares fáceis de confundir (G/J, E/I, U/W).',
          it: 'Le 26 lettere del francese, i loro nomi, le vocali, gli accenti e le coppie da non confondere (G/J, E/I, U/W).',
        },
        wordCount: 26,
        isAlphabet: true,
      },
    ],
  },
  {
    id: 'stage-1',
    number: 1,
    cefr: 'A0',
    title: {
      en: 'First vowels',
      ru: 'Первые гласные',
      fr: 'Premières voyelles',
      de: 'Erste Vokale',
      es: 'Primeras vocales',
      pt: 'Primeiras vogais',
      it: 'Prime vocali',
    },
    goal: {
      en: 'Decode your first everyday words with [a], [i], [u] and [y], tell ou [u] apart from u [y], and contrast all three closed vowels [i] – [y] – [u].',
      ru: 'Читайте первые повседневные слова со звуками [a], [i], [u] и [y], различайте ou [u] и u [y] и сравнивайте все три закрытые гласные [i] – [y] – [u].',
      fr: 'Déchiffrez vos premiers mots du quotidien avec [a], [i], [u] et [y], distinguez ou [u] de u [y] et comparez les trois voyelles fermées [i] – [y] – [u].',
      de: 'Entziffere deine ersten Alltagswörter mit [a], [i], [u] und [y], unterscheide ou [u] von u [y] und vergleiche alle drei geschlossenen Vokale [i] – [y] – [u].',
      es: 'Lee tus primeras palabras cotidianas con [a], [i], [u] y [y], distingue ou [u] de u [y] y contrasta las tres vocales cerradas [i] – [y] – [u].',
      pt: 'Descodifique as suas primeiras palavras do dia a dia com [a], [i], [u] e [y], distinga ou [u] de u [y] e contraste as três vogais fechadas [i] – [y] – [u].',
      it: 'Decifra le prime parole di tutti i giorni con [a], [i], [u] e [y], distingui ou [u] da u [y] e confronta tutte e tre le vocali chiuse [i] – [y] – [u].',
    },
    grammarFocus: {
      en: 'First everyday words, tu / vous & closed vowels [i] – [y] – [u]',
      ru: 'Первые повседневные слова, tu / vous и закрытые гласные [i] – [y] – [u]',
      fr: 'Premiers mots du quotidien, tu / vous et voyelles fermées [i] – [y] – [u]',
      de: 'Erste Alltagswörter, tu / vous & geschlossene Vokale [i] – [y] – [u]',
      es: 'Primeras palabras cotidianas, tu / vous y vocales cerradas [i] – [y] – [u]',
      pt: 'Primeiras palavras do dia a dia, tu / vous e vogais fechadas [i] – [y] – [u]',
      it: 'Prime parole di tutti i giorni, tu / vous e vocali chiuse [i] – [y] – [u]',
    },
    crossLinks: [{ path: INTRODUCE_YOURSELF_PATH, labelKey: 'linkVocabIntro' }],
    lessons: [
      {
        slug: 'a',
        stageId: 'stage-1',
        symbol: '[a]',
        title: 'A — [a]',
        eyebrow: 'Voyelle · A0',
        summary: {
          sample: 'papa, ami, chat, table, salade, banane.',
          en: 'The clear, open sound [a] written a or à, with 40 simple words to start reading French.',
          ru: 'Чистый открытый звук [a] (на письме a или à) и 40 простых слов, чтобы начать читать по-французски.',
          fr: 'Le son [a] clair et ouvert écrit a ou à, avec 40 mots simples pour commencer à lire le français : papa, ami, chat, table, salade, banane.',
          de: 'Der klare, offene Laut [a], geschrieben als a oder à, mit 40 einfachen Wörtern für den Einstieg ins Französischlesen.',
          es: 'El sonido claro y abierto [a], que se escribe a o à, con 40 palabras sencillas para empezar a leer en francés.',
          pt: 'O som claro e aberto [a], que se escreve a ou à, com 40 palavras simples para começar a ler em francês.',
          it: 'Il suono chiaro e aperto [a], scritto a oppure à, con 40 parole semplici per iniziare a leggere in francese.',
        },
        wordCount: 40,
      },
      {
        slug: 'i',
        stageId: 'stage-1',
        symbol: '[i]',
        title: 'I / Y — [i]',
        eyebrow: 'Voyelle · A0',
        summary: {
          sample: 'ami, ici, midi, petit, merci, stylo.',
          en: 'The clear, high vowel [i] written i, î, ï or y — smile slightly and keep the sound crisp.',
          ru: 'Чистая высокая гласная [i] (на письме i, î, ï или y) — слегка улыбнитесь и произнесите звук чётко.',
          fr: 'La voyelle [i] claire et haute, écrite i, î, ï ou y — souriez légèrement et gardez un son net : ami, ici, midi, petit, merci, stylo.',
          de: 'Der klare, hohe Vokal [i], geschrieben als i, î, ï oder y — lächle leicht und sprich den Laut präzise aus.',
          es: 'La vocal clara y alta [i], escrita i, î, ï o y — sonríe ligeramente y mantén un sonido nítido.',
          pt: 'A vogal clara e alta [i], escrita i, î, ï ou y — sorria ligeiramente e mantenha o som nítido.',
          it: 'La vocale chiara e alta [i], scritta i, î, ï oppure y — sorridi leggermente e mantieni il suono nitido.',
        },
        wordCount: 12,
      },
      {
        slug: 'ou',
        stageId: 'stage-1',
        symbol: '[u]',
        title: 'OU — [u]',
        eyebrow: 'Voyelle · A0–A1',
        summary: {
          sample: 'bonjour, vous, beaucoup, toujours.',
          fr: 'Le son [u] écrit ou, où, oû : bonjour, vous, beaucoup, toujours.',
          en: 'The sound [u] can be spelt ou, où or oû.',
          ru: 'Звук [u] передают буквосочетания ou, où и oû.',
          de: 'Den Laut [u] schreibst du als ou, où oder oû.',
          es: 'El sonido [u] se escribe ou, où y oû.',
          pt: 'O som [u] escreve-se ou, où ou oû.',
          it: 'Il suono [u] si scrive ou, où oppure oû.',
        },
        wordCount: 8,
      },
      {
        slug: 'u',
        stageId: 'stage-1',
        symbol: '[y]',
        title: 'U — [y]',
        eyebrow: 'Voyelle · A0–A1',
        summary: {
          sample: 'tu, rue, salut, sûr.',
          fr: 'Le son [y] écrit u, û — à ne pas confondre avec ou [u] : tu, rue, salut, sûr.',
          en: 'Compare u and û [y] with ou [u].',
          ru: 'Сравните u и û [y] с ou [u].',
          de: 'Vergleiche u und û [y] mit ou [u].',
          es: 'Compara u y û [y] con ou [u].',
          pt: 'Compare u e û [y] com ou [u].',
          it: 'Confronta u e û [y] con ou [u].',
        },
        wordCount: 8,
      },
      {
        slug: 'ou-u',
        stageId: 'stage-1',
        symbol: '[u] [y]',
        title: 'OU / U — tout ou tu ?',
        eyebrow: 'Voyelles · A0–A1',
        summary: {
          sample: 'tout / tu, roue / rue, vous / vu, boule / bulle, dessous / dessus.',
          en: 'Tell ou [u] apart from u [y] in everyday minimal pairs so you never mix up tout and tu or vous and vu.',
          ru: 'Различайте ou [u] и u [y] в повседневных минимальных парах, чтобы никогда не путать tout и tu или vous и vu.',
          fr: 'Distinguez ou [u] de u [y] dans des paires minimales du quotidien pour ne plus jamais confondre tout et tu ni vous et vu : tout / tu, roue / rue, vous / vu, boule / bulle, dessous / dessus.',
          de: 'Unterscheide ou [u] von u [y] in alltäglichen Minimalpaaren, damit du tout und tu oder vous und vu nie verwechselst.',
          es: 'Distingue ou [u] de u [y] en pares mínimos cotidianos para no confundir nunca tout y tu ni vous y vu.',
          pt: 'Distinga ou [u] de u [y] em pares mínimos do dia a dia para nunca confundir tout e tu nem vous e vu.',
          it: 'Distingui ou [u] da u [y] in coppie minime di tutti i giorni per non confondere mai tout e tu oppure vous e vu.',
        },
        wordCount: 12,
      },
      {
        slug: 'i-y-u',
        stageId: 'stage-1',
        symbol: '[i] [y] [u]',
        title: '[i] – [y] – [u] — lit, lu, loup',
        eyebrow: 'Voyelles fermées · A0–A1',
        summary: {
          sample: 'lit / lu / loup, vie / vu / vous, si / su / sous, riz / rue / roue.',
          en: 'Compare the three French closed vowels [i], [y] and [u] side by side so you never mix up tu and tout or lit and lu.',
          ru: 'Сравните рядом три французские закрытые гласные [i], [y] и [u], чтобы никогда не путать tu и tout или lit и lu.',
          fr: 'Comparez côte à côte les trois voyelles fermées du français [i], [y] et [u] pour ne plus jamais confondre tu et tout ni lit et lu : lit / lu / loup, vie / vu / vous, si / su / sous, riz / rue / roue.',
          de: 'Vergleiche die drei geschlossenen französischen Vokale [i], [y] und [u] direkt nebeneinander, damit du tu und tout oder lit und lu nie verwechselst.',
          es: 'Compara en paralelo las tres vocales cerradas del francés [i], [y] y [u] para no confundir nunca tu y tout ni lit y lu.',
          pt: 'Compare lado a lado as três vogais fechadas do francês [i], [y] e [u] para nunca confundir tu e tout nem lit e lu.',
          it: 'Confronta fianco a fianco le tre vocali chiuse del francese [i], [y] e [u] per non confondere mai tu e tout oppure lit e lu.',
        },
        wordCount: 12,
      },
    ],
  },
  {
    id: 'stage-2',
    number: 2,
    cefr: 'A0',
    title: {
      en: 'Silent endings & consonants',
      ru: 'Немые окончания и согласные',
      fr: 'Finales muettes et consonnes',
      de: 'Stumme Endungen & Konsonanten',
      es: 'Terminaciones mudas y consonantes',
      pt: 'Terminações mudas e consoantes',
      it: 'Finali mute e consonanti',
    },
    goal: {
      en: 'Spot silent final letters and master consonants that change sound by position: c / ç, g, and s / z.',
      ru: 'Замечайте немые конечные буквы и освойте согласные, звучание которых зависит от положения в слове: c / ç, g и s / z.',
      fr: 'Repérez les lettres finales muettes et maîtrisez les consonnes dont le son change selon leur position : c / ç, g et s / z.',
      de: 'Erkenne stumme Endbuchstaben und meistere Konsonanten, deren Laut sich je nach Stellung ändert: c / ç, g und s / z.',
      es: 'Identifica las letras finales mudas y domina las consonantes que cambian de sonido según su posición: c / ç, g y s / z.',
      pt: 'Identifique as letras finais mudas e domine as consoantes cujo som muda conforme a posição: c / ç, g e s / z.',
      it: 'Riconosci le lettere finali mute e padroneggia le consonanti che cambiano suono in base alla posizione: c / ç, g e s / z.',
    },
    grammarFocus: {
      en: 'Silent endings, masculine / feminine -e & position consonants (c / ç, g, s / z)',
      ru: 'Немые окончания, мужской / женский род на -e и чтение согласных по позиции (c / ç, g, s / z)',
      fr: 'Finales muettes, masculin / féminin en -e et consonnes selon leur position (c / ç, g, s / z)',
      de: 'Stumme Endungen, Maskulinum / Femininum auf -e & positionsabhängige Konsonanten (c / ç, g, s / z)',
      es: 'Terminaciones mudas, masculino / femenino en -e y consonantes según su posición (c / ç, g, s / z)',
      pt: 'Terminações mudas, masculino / feminino em -e e consoantes conforme a posição (c / ç, g, s / z)',
      it: 'Finali mute, maschile / femminile in -e e consonanti in base alla posizione (c / ç, g, s / z)',
    },
    crossLinks: [
      { path: TRANSPORT_PATH, labelKey: 'linkVocabTransport' },
      { path: PHARMACY_PATH, labelKey: 'linkVocabPharmacy' },
      { path: `${VERBS_PATH}/aller`, frenchLabel: 'aller' },
      { path: `${VERBS_PATH}/prendre`, frenchLabel: 'prendre' },
    ],
    lessons: [
      {
        slug: 'silent-final-letters',
        stageId: 'stage-2',
        symbol: '-s -t -d',
        title: 'Lettres muettes à la fin',
        eyebrow: 'Règle de lecture · A0–A1',
        summary: {
          fr: 'Consonnes finales muettes (s, t, d, p, x, z), -e muet et la règle CaReFuL (c, r, f, l).',
          en: 'Silent final letters (s, t, d, p, x, z and e) and the CaReFuL rule (c, r, f, l).',
          ru: 'Немые буквы в конце слова (s, t, d, p, x, z и e) и правило CaReFuL (c, r, f, l).',
          de: 'Stumme Buchstaben am Wortende (s, t, d, p, x, z und e) und die CaReFuL-Regel (c, r, f, l).',
          es: 'Letras finales mudas (s, t, d, p, x, z y e) y la regla CaReFuL (c, r, f, l).',
          pt: 'Letras mudas no fim da palavra (s, t, d, p, x, z e a vogal e) e a regra CaReFuL (c, r, f, l).',
          it: 'Lettere finali mute (s, t, d, p, x, z ed e) e la regola CaReFuL (c, r, f, l).',
        },
        wordCount: 11,
      },
      {
        slug: 'c',
        stageId: 'stage-2',
        symbol: '[k] [s]',
        title: 'C / Ç — café ou citron ?',
        eyebrow: 'Consonnes · A1',
        summary: {
          fr: 'Comparez ca, co, cu et ce, ci, cy. Dans cinéma, on entend [s], comme dans ça.',
          en: 'Compare ca, co, cu with ce, ci, cy. In cinéma you hear [s], just like in ça.',
          ru: 'Сравните ca, co, cu и ce, ci, cy. В cinéma слышится [s], как и в ça.',
          de: 'Vergleiche ca, co, cu mit ce, ci, cy. In cinéma hörst du [s] wie in ça.',
          es: 'Compara ca, co, cu con ce, ci, cy. En cinéma oyes [s], igual que en ça.',
          pt: 'Compare ca, co, cu com ce, ci, cy. Em cinéma ouve-se [s], tal como em ça.',
          it: 'Confronta ca, co, cu con ce, ci, cy. In cinéma senti [s], proprio come in ça.',
        },
        wordCount: 9,
      },
      {
        slug: 'g',
        stageId: 'stage-2',
        symbol: '[ɡ] [ʒ]',
        title: 'G — gare ou girafe ?',
        eyebrow: 'Consonnes · A1',
        summary: {
          sample: 'gare, gomme, légume, gel, girafe, gymnase.',
          fr: 'Regardez la lettre qui suit le g dans gare, gomme, légume, gel, girafe et gymnase.',
          en: 'Look at the letter after g.',
          ru: 'Посмотрите, какая буква стоит после g.',
          de: 'Achte auf den Buchstaben nach dem g.',
          es: 'Fíjate en la letra que sigue a la g.',
          pt: 'Repare na letra que vem a seguir ao g.',
          it: 'Osserva la lettera che segue la g.',
        },
        wordCount: 8,
      },
      {
        slug: 's-z',
        stageId: 'stage-2',
        symbol: '[s] [z]',
        title: 'S / Z — saisir, baisser, basque',
        eyebrow: 'Consonnes · A1',
        summary: {
          fr: 'Dans saisir, le premier s souffle et le deuxième fait vibrer la gorge.',
          en: 'In saisir, the first s hisses and the second makes your throat vibrate.',
          ru: 'В saisir первая s звучит глухо, а на второй s горло вибрирует.',
          de: 'In saisir zischt das erste s. Beim zweiten spürst du ein Vibrieren im Hals.',
          es: 'En saisir, la primera s es sorda y la segunda hace vibrar la garganta.',
          pt: 'Em saisir, o primeiro s é surdo e o segundo faz vibrar a garganta.',
          it: 'In saisir la prima s è sorda e la seconda fa vibrare la gola.',
        },
        wordCount: 8,
      },
    ],
  },
  {
    id: 'stage-3',
    number: 3,
    cefr: 'A0–A1',
    title: {
      en: 'Talking about yourself',
      ru: 'Рассказ о себе',
      fr: 'Parler de soi',
      de: 'Über dich erzählen',
      es: 'Hablar de ti',
      pt: 'Falar de si',
      it: 'Parlare di te',
    },
    goal: {
      en: 'Read -er verb endings (-ez / -é / -er), contrast [e] / [ɛ] and [ø] / [œ], tell singular from plural articles, and handle unstable [ə].',
      ru: 'Читайте окончания глаголов на -er (-ez / -é / -er), сравнивайте [e] / [ɛ] и [ø] / [œ], различайте артикли единственного и множественного числа и освойте неустойчивый [ə].',
      fr: 'Lisez les terminaisons des verbes en -er (-ez / -é / -er), opposez [e] / [ɛ] et [ø] / [œ], distinguez les articles au singulier et au pluriel, et maîtrisez le [ə] instable.',
      de: 'Lies die Endungen der Verben auf -er (-ez / -é / -er), vergleiche [e] / [ɛ] und [ø] / [œ], unterscheide Singular- und Pluralartikel und geh sicher mit dem instabilen [ə] um.',
      es: 'Lee las terminaciones de los verbos en -er (-ez / -é / -er), contrasta [e] / [ɛ] y [ø] / [œ], distingue los artículos en singular y en plural y domina la [ə] inestable.',
      pt: 'Leia as terminações dos verbos em -er (-ez / -é / -er), contraste [e] / [ɛ] e [ø] / [œ], distinga os artigos no singular e no plural e domine o [ə] instável.',
      it: 'Leggi le terminazioni dei verbi in -er (-ez / -é / -er), confronta [e] / [ɛ] e [ø] / [œ], distingui gli articoli singolari da quelli plurali e padroneggia la [ə] instabile.',
    },
    grammarFocus: {
      en: '-er verbs, le / les, de / des, ce / ces & [e] / [ɛ] / [ø] / [œ] / [ə]',
      ru: 'Глаголы на -er, le / les, de / des, ce / ces и [e] / [ɛ] / [ø] / [œ] / [ə]',
      fr: 'Verbes en -er, le / les, de / des, ce / ces et [e] / [ɛ] / [ø] / [œ] / [ə]',
      de: 'Verben auf -er, le / les, de / des, ce / ces & [e] / [ɛ] / [ø] / [œ] / [ə]',
      es: 'Verbos en -er, le / les, de / des, ce / ces y [e] / [ɛ] / [ø] / [œ] / [ə]',
      pt: 'Verbos em -er, le / les, de / des, ce / ces e [e] / [ɛ] / [ø] / [œ] / [ə]',
      it: 'Verbi in -er, le / les, de / des, ce / ces e [e] / [ɛ] / [ø] / [œ] / [ə]',
    },
    crossLinks: [
      { path: INTRODUCE_YOURSELF_PATH, labelKey: 'linkVocabIntro' },
      { path: `${VERBS_PATH}/premier-groupe`, labelKey: 'linkVerbGroup1' },
      { path: `${VERBS_PATH}/etre`, frenchLabel: 'être' },
      { path: `${VERBS_PATH}/avoir`, frenchLabel: 'avoir' },
    ],
    lessons: [
      {
        slug: 'ez-e-er',
        stageId: 'stage-3',
        symbol: '[e]',
        title: '-EZ / -É / -ER — un même son',
        eyebrow: 'Fins de mots · A1',
        summary: {
          fr: 'Vous parlez, vous avez parlé, vous aimez parler : trois écritures pour le même son final.',
          en: 'Three spellings for the same final sound. Vous parlez, vous avez parlé, vous aimez parler.',
          ru: 'Три способа записать один и тот же звук в конце слова. Vous parlez, vous avez parlé, vous aimez parler.',
          de: 'Drei Schreibweisen für denselben Laut am Wortende. Vous parlez, vous avez parlé, vous aimez parler.',
          es: 'Tres maneras de escribir el mismo sonido final. Vous parlez, vous avez parlé, vous aimez parler.',
          pt: 'Três formas de escrever o mesmo som final. Vous parlez, vous avez parlé, vous aimez parler.',
          it: 'Tre modi di scrivere lo stesso suono finale. Vous parlez, vous avez parlé, vous aimez parler.',
        },
        wordCount: 8,
      },
      {
        slug: 'ei-ai',
        stageId: 'stage-3',
        symbol: '[ɛ]',
        title: 'EI / AI — neige et lait',
        eyebrow: 'Voyelle · A1',
        summary: {
          fr: 'Dans neige et chaise, deux lettres donnent le même son ouvert [ɛ].',
          en: 'In neige and chaise, ei and ai make the same open sound [ɛ].',
          ru: 'В neige и chaise сочетания ei и ai дают один и тот же открытый звук [ɛ].',
          de: 'In neige und chaise klingen ei und ai gleich, wie ein offenes [ɛ].',
          es: 'En neige y chaise, ei y ai suenan igual, como una [ɛ] abierta.',
          pt: 'Em neige e chaise, ei e ai têm o mesmo som aberto [ɛ].',
          it: 'In neige e chaise, ei e ai hanno lo stesso suono aperto [ɛ].',
        },
        wordCount: 8,
      },
      {
        slug: 'e-open-close',
        stageId: 'stage-3',
        symbol: '[e] [ɛ]',
        title: '[e] – [ɛ] — été ou tête ?',
        eyebrow: 'Voyelles intermédiaires · A1',
        summary: {
          sample: 'pré / près, été / tête, les / lait, fée / fait, parlé / parlais.',
          en: 'Tell closed [e] (é, -er, -ez) apart from open [ɛ] (è, ê, ai, ei, and e before a spoken consonant).',
          ru: 'Различайте закрытый [e] (é, -er, -ez) и открытый [ɛ] (è, ê, ai, ei, а также e перед произносимой согласной).',
          fr: 'Distinguez le [e] fermé (é, -er, -ez) du [ɛ] ouvert (è, ê, ai, ei, et e devant une consonne prononcée) : pré / près, été / tête, les / lait, fée / fait, parlé / parlais.',
          de: 'Unterscheide geschlossenes [e] (é, -er, -ez) von offenem [ɛ] (è, ê, ai, ei sowie e vor einem ausgesprochenen Konsonanten).',
          es: 'Distingue la [e] cerrada (é, -er, -ez) de la [ɛ] abierta (è, ê, ai, ei, y la e antes de una consonante que se pronuncia).',
          pt: 'Distinga o [e] fechado (é, -er, -ez) do [ɛ] aberto (è, ê, ai, ei e o e antes de uma consoante que se pronuncia).',
          it: 'Distingui la [e] chiusa (é, -er, -ez) dalla [ɛ] aperta (è, ê, ai, ei e la e prima di una consonante che si pronuncia).',
        },
        wordCount: 12,
      },
      {
        slug: 'eu',
        stageId: 'stage-3',
        symbol: '[ø] [œ]',
        title: 'EU / ŒU — [ø] ou [œ] ?',
        eyebrow: 'Voyelles intermédiaires · A1',
        summary: {
          sample: 'feu, deux, bleu, jeu / fleur, peur, sœur, heure, neuf.',
          en: 'Tell closed [ø] (at the end of a syllable or before [z]) apart from open [œ] (before most spoken consonants).',
          ru: 'Различайте закрытый [ø] (в конце слога или перед [z]) и открытый [œ] (перед большинством произносимых согласных).',
          fr: 'Distinguez le [ø] fermé (en fin de syllabe ou devant [z]) du [œ] ouvert (devant la plupart des consonnes prononcées) : feu, deux, bleu, jeu / fleur, peur, sœur, heure, neuf.',
          de: 'Unterscheide geschlossenes [ø] (am Silbenende oder vor [z]) von offenem [œ] (vor den meisten ausgesprochenen Konsonanten).',
          es: 'Distingue la [ø] cerrada (al final de sílaba o delante de [z]) de la [œ] abierta (delante de la mayoría de las consonantes pronunciadas).',
          pt: 'Distinga o [ø] fechado (no fim de uma sílaba ou antes de [z]) do [œ] aberto (antes da maioria das consoantes pronunciadas).',
          it: 'Distingui la [ø] chiusa (a fine sillaba o davanti a [z]) dalla [œ] aperta (davanti alla maggior parte delle consonanti pronunciate).',
        },
        wordCount: 12,
      },
      {
        slug: 'de-des',
        stageId: 'stage-3',
        symbol: '[ə] [e]',
        title: 'DE / DES · LE / LES · CE / CES',
        eyebrow: 'Petits mots · A1',
        summary: {
          fr: 'Écoutez ce qui change entre le livre et les livres, ce sac et ces sacs.',
          en: 'Listen for the difference between le livre and les livres, ce sac and ces sacs.',
          ru: 'Сравните на слух le livre и les livres, ce sac и ces sacs.',
          de: 'Hör auf den Unterschied zwischen le livre und les livres, ce sac und ces sacs.',
          es: 'Escucha la diferencia entre le livre y les livres, ce sac y ces sacs.',
          pt: 'Ouça a diferença entre le livre e les livres, ce sac e ces sacs.',
          it: 'Ascolta la differenza tra le livre e les livres, ce sac e ces sacs.',
        },
        wordCount: 9,
      },
      {
        slug: 'e-instable',
        stageId: 'stage-3',
        symbol: '[ə]',
        title: 'Le [ə] instable — petit, samedi',
        eyebrow: 'Rythme & voyelle · A1',
        summary: {
          sample: 'petit, demain, vendredi, samedi, acheter, promenade.',
          en: 'Know when an unaccented e is pronounced [ə] (to avoid awkward consonant clusters) and when it drops in natural French speech.',
          ru: 'Узнайте, когда e без надстрочного знака произносится как [ə] (чтобы избежать трудного стечения согласных), а когда выпадает в естественной французской речи.',
          fr: 'Sachez quand un « e » sans accent se prononce [ə] (pour éviter les suites de consonnes difficiles) et quand il disparaît dans le français parlé naturel : petit, demain, vendredi, samedi, acheter, promenade.',
          de: 'Erkenne, wann ein e ohne Akzent als [ə] ausgesprochen wird (um schwierige Konsonantenhäufungen zu vermeiden) und wann es im natürlichen Französisch wegfällt.',
          es: 'Aprende cuándo una e sin acento se pronuncia [ə] (para evitar grupos de consonantes difíciles) y cuándo desaparece en el francés hablado natural.',
          pt: 'Saiba quando um e sem acento se pronuncia [ə] (para evitar grupos de consoantes difíceis) e quando desaparece no francês falado natural.',
          it: 'Impara quando una e senza accento si pronuncia [ə] (per evitare gruppi di consonanti difficili) e quando cade nel francese parlato naturale.',
        },
        wordCount: 10,
      },
    ],
  },
  {
    id: 'stage-4',
    number: 4,
    cefr: 'A1',
    title: {
      en: 'Rounded vowels, OI & silent H',
      ru: 'Огублённые гласные, OI и немое H',
      fr: 'Voyelles arrondies, OI et H muet',
      de: 'Gerundete Vokale, OI & stummes H',
      es: 'Vocales redondeadas, OI y H muda',
      pt: 'Vogais arredondadas, OI e H mudo',
      it: 'Vocali arrotondate, OI e H muta',
    },
    goal: {
      en: 'Contrast closed [o] and open [ɔ], compare all intermediate vowel families (/E/ – /Œ/ – /O/), read oi [wa], and link words naturally around silent and aspirated H.',
      ru: 'Различайте закрытый [o] и открытый [ɔ], сравнивайте все группы средних гласных (/E/ – /Œ/ – /O/), читайте oi [wa] и естественно связывайте слова с учётом немого и придыхательного h.',
      fr: 'Opposez le [o] fermé et le [ɔ] ouvert, comparez toutes les familles de voyelles moyennes (/E/ – /Œ/ – /O/), lisez oi [wa] et reliez naturellement les mots selon que le h est muet ou aspiré.',
      de: 'Unterscheide geschlossenes [o] und offenes [ɔ], vergleiche alle mittleren Vokalfamilien (/E/ – /Œ/ – /O/), lies oi [wa] und verbinde Wörter je nach stummem oder angehauchtem h ganz natürlich.',
      es: 'Contrasta la [o] cerrada y la [ɔ] abierta, compara todas las familias de vocales medias (/E/ – /Œ/ – /O/), lee oi [wa] y enlaza las palabras con naturalidad según la h sea muda o aspirada.',
      pt: 'Contraste o [o] fechado e o [ɔ] aberto, compare todas as famílias de vogais médias (/E/ – /Œ/ – /O/), leia oi [wa] e ligue as palavras com naturalidade conforme o h seja mudo ou aspirado.',
      it: 'Distingui la [o] chiusa dalla [ɔ] aperta, confronta tutte le famiglie di vocali medie (/E/ – /Œ/ – /O/), leggi oi [wa] e collega le parole con naturalezza a seconda che la h sia muta o aspirata.',
    },
    grammarFocus: {
      en: '[o] / [ɔ], /E/ – /Œ/ – /O/, oi [wa] & elision / liaison (l’hôtel vs le héros)',
      ru: '[o] / [ɔ], /E/ – /Œ/ – /O/, oi [wa], элизия и связывание (l’hôtel и le héros)',
      fr: '[o] / [ɔ], /E/ – /Œ/ – /O/, oi [wa], élision et liaison (l’hôtel / le héros)',
      de: '[o] / [ɔ], /E/ – /Œ/ – /O/, oi [wa] & Elision / Liaison (l’hôtel / le héros)',
      es: '[o] / [ɔ], /E/ – /Œ/ – /O/, oi [wa], elisión y enlace (l’hôtel frente a le héros)',
      pt: '[o] / [ɔ], /E/ – /Œ/ – /O/, oi [wa], elisão e ligação (l’hôtel / le héros)',
      it: '[o] / [ɔ], /E/ – /Œ/ – /O/, oi [wa], elisione e liaison (l’hôtel / le héros)',
    },
    crossLinks: [
      { path: WEATHER_PATH, labelKey: 'linkVocabWeather' },
      { path: AIRPORT_PATH, labelKey: 'linkVocabAirport' },
      { path: `${VERBS_PATH}/vouloir`, frenchLabel: 'vouloir' },
      { path: `${VERBS_PATH}/pouvoir`, frenchLabel: 'pouvoir' },
    ],
    lessons: [
      {
        slug: 'au',
        stageId: 'stage-4',
        symbol: '[o]',
        title: 'AU / EAU — [o]',
        eyebrow: 'Voyelle · A0–A1',
        summary: {
          sample: 'aussi, beaucoup, bateau, château.',
          fr: 'Le son [o] écrit au, eau, ô : aussi, beaucoup, bateau, château.',
          en: 'The sound [o] can be spelt au, eau or ô.',
          ru: 'Звук [o] передают au, eau и ô.',
          de: 'Den Laut [o] schreibst du als au, eau oder ô.',
          es: 'El sonido [o] se escribe au, eau u ô.',
          pt: 'O som [o] escreve-se au, eau ou ô.',
          it: 'Il suono [o] si scrive au, eau oppure ô.',
        },
        wordCount: 8,
      },
      {
        slug: 'o-open-close',
        stageId: 'stage-4',
        symbol: '[o] [ɔ]',
        title: '[o] – [ɔ] — rose ou robe ?',
        eyebrow: 'Voyelles intermédiaires · A1',
        summary: {
          sample: 'rose / robe, côte / cote, saute / sotte, mot / mort, beau / bol.',
          en: 'Contrast closed [o] (au, eau, ô, final o, or before [z]) with open [ɔ] (o before most spoken consonants).',
          ru: 'Сравните закрытый [o] (au, eau, ô, o в конце слова или перед [z]) с открытым [ɔ] (o перед большинством произносимых согласных).',
          fr: 'Opposez le [o] fermé (au, eau, ô, o final ou devant [z]) au [ɔ] ouvert (o devant la plupart des consonnes prononcées) : rose / robe, côte / cote, saute / sotte, mot / mort, beau / bol.',
          de: 'Unterscheide geschlossenes [o] (au, eau, ô, o am Ende oder vor [z]) von offenem [ɔ] (o vor den meisten ausgesprochenen Konsonanten).',
          es: 'Contrasta la [o] cerrada (au, eau, ô, o final o delante de [z]) con la [ɔ] abierta (o delante de la mayoría de las consonantes pronunciadas).',
          pt: 'Contraste o [o] fechado (au, eau, ô, o final ou antes de [z]) com o [ɔ] aberto (o antes da maioria das consoantes pronunciadas).',
          it: 'Confronta la [o] chiusa (au, eau, ô, o finale o davanti a [z]) con la [ɔ] aperta (o davanti alla maggior parte delle consonanti pronunciate).',
        },
        wordCount: 12,
      },
      {
        slug: 'eu-eau',
        stageId: 'stage-4',
        symbol: '[ø] [œ] [o]',
        title: 'EU / EAU — feu et beau',
        eyebrow: 'Voyelles · A1',
        summary: {
          fr: 'Comparez les lèvres arrondies de feu, fleur et beau. La langue change de position.',
          en: 'Say feu, fleur and beau. Keep your lips rounded and feel your tongue move.',
          ru: 'Произнесите feu, fleur и beau. Губы остаются округлёнными, а язык меняет положение.',
          de: 'Sag feu, fleur und beau. Die Lippen bleiben rund, die Zunge bewegt sich.',
          es: 'Di feu, fleur y beau. Mantén los labios redondeados y nota cómo se mueve la lengua.',
          pt: 'Diga feu, fleur e beau. Mantenha os lábios arredondados e sinta a língua mudar de posição.',
          it: 'Pronuncia feu, fleur e beau. Tieni le labbra arrotondate e senti come si muove la lingua.',
        },
        wordCount: 9,
      },
      {
        slug: 'e-eu-o',
        stageId: 'stage-4',
        symbol: 'E · Œ · O',
        title: '/E/ – /Œ/ – /O/ — fée, feu, faux',
        eyebrow: 'Voyelles intermédiaires · A1',
        summary: {
          sample: 'fée / feu / faux, dé / deux / dos, père / peur / port, mer / meurt / mort.',
          en: 'Compare all three intermediate vowel families — /E/ ([e]/[ɛ]), /Œ/ ([ø]/[œ]) and /O/ ([o]/[ɔ]) — in closed and open triplets.',
          ru: 'Сравните все три группы средних гласных — /E/ ([e]/[ɛ]), /Œ/ ([ø]/[œ]) и /O/ ([o]/[ɔ]) — в закрытых и открытых тройках.',
          fr: 'Comparez les trois familles de voyelles moyennes — /E/ ([e]/[ɛ]), /Œ/ ([ø]/[œ]) et /O/ ([o]/[ɔ]) — dans des triplets fermés et ouverts : fée / feu / faux, dé / deux / dos, père / peur / port, mer / meurt / mort.',
          de: 'Vergleiche alle drei mittleren Vokalfamilien — /E/ ([e]/[ɛ]), /Œ/ ([ø]/[œ]) und /O/ ([o]/[ɔ]) — in geschlossenen und offenen Tripeln.',
          es: 'Compara las tres familias de vocales medias — /E/ ([e]/[ɛ]), /Œ/ ([ø]/[œ]) y /O/ ([o]/[ɔ]) — en tríos cerrados y abiertos.',
          pt: 'Compare as três famílias de vogais médias — /E/ ([e]/[ɛ]), /Œ/ ([ø]/[œ]) e /O/ ([o]/[ɔ]) — em trios fechados e abertos.',
          it: 'Confronta tutte e tre le famiglie di vocali medie — /E/ ([e]/[ɛ]), /Œ/ ([ø]/[œ]) e /O/ ([o]/[ɔ]) — in terne chiuse e aperte.',
        },
        wordCount: 12,
      },
      {
        slug: 'oi',
        stageId: 'stage-4',
        symbol: '[wa]',
        title: 'OI — [wa]',
        eyebrow: 'Son composé · A0–A1',
        summary: {
          sample: 'moi, trois, bonsoir, voiture.',
          fr: 'Le son [wa] écrit oi, oî, oy : moi, trois, bonsoir, voiture.',
          en: 'Listen for [wa] in oi, oî and oy.',
          ru: 'Прислушайтесь к звуку [wa] в сочетаниях oi, oî и oy.',
          de: 'Achte bei oi, oî und oy auf [wa].',
          es: 'Fíjate en el sonido [wa] de oi, oî y oy.',
          pt: 'Repare no som [wa] em oi, oî e oy.',
          it: 'Ascolta il suono [wa] in oi, oî e oy.',
        },
        wordCount: 8,
      },
      {
        slug: 'h-muet',
        stageId: 'stage-4',
        symbol: '[z] / ∅',
        title: 'H muet ou H aspiré ?',
        eyebrow: 'Liaison · A1',
        summary: {
          en: 'Silent H allows elision and liaison. Compare l’hôtel and le héros.',
          ru: 'Перед немым h можно опустить гласную и связать слова. Сравните l’hôtel и le héros.',
          fr: 'Le h muet permet l’élision et la liaison. Comparez l’hôtel et le héros.',
          de: 'Vor einem stummen h sind Auslassung und Liaison möglich. Vergleiche l’hôtel und le héros.',
          es: 'La h muda permite la elisión y el enlace. Compara l’hôtel y le héros.',
          pt: 'O h mudo permite a elisão e a ligação. Compare l’hôtel e le héros.',
          it: 'La h muta permette l’elisione e la liaison. Confronta l’hôtel e le héros.',
        },
        wordCount: 8,
      },
    ],
  },
  {
    id: 'stage-5',
    number: 5,
    cefr: 'A1',
    title: {
      en: 'Nasal vowels & gender shifts',
      ru: 'Носовые гласные и смена рода',
      fr: 'Voyelles nasales et alternances de genre',
      de: 'Nasalvokale & Lautwechsel nach Genus',
      es: 'Vocales nasales y cambios de género',
      pt: 'Vogais nasais e alternâncias de género',
      it: 'Vocali nasali e alternanze di genere',
    },
    goal: {
      en: 'Master all three French nasal vowels (on, an/en, in/un), contrast [ɔ̃] vs [ɑ̃] and all three nasals together, compare oral and nasal pairs, and hear masculine vs feminine shifts.',
      ru: 'Освойте все три французские носовые гласные (on, an/en, in/un), различайте [ɔ̃] и [ɑ̃], а также все три носовые вместе, сравнивайте пары ротовых и носовых гласных и улавливайте на слух смену звучания в мужском и женском роде.',
      fr: 'Maîtrisez les trois voyelles nasales du français (on, an/en, in/un), opposez [ɔ̃] et [ɑ̃] puis les trois nasales ensemble, comparez les paires orales et nasales, et entendez les alternances entre masculin et féminin.',
      de: 'Meistere alle drei französischen Nasalvokale (on, an/en, in/un), unterscheide [ɔ̃] von [ɑ̃] sowie alle drei Nasalvokale zusammen, vergleiche orale und nasale Paare und hör den Lautwechsel zwischen Maskulinum und Femininum.',
      es: 'Domina las tres vocales nasales del francés (on, an/en, in/un), contrasta [ɔ̃] y [ɑ̃] así como las tres nasales juntas, compara pares orales y nasales y oye los cambios entre masculino y femenino.',
      pt: 'Domine as três vogais nasais do francês (on, an/en, in/un), contraste [ɔ̃] com [ɑ̃] e as três nasais em conjunto, compare pares orais e nasais e ouça as alternâncias entre masculino e feminino.',
      it: 'Padroneggia tutte e tre le vocali nasali del francese (on, an/en, in/un), distingui [ɔ̃] da [ɑ̃] e tutte e tre le nasali insieme, confronta coppie orali e nasali e senti le alternanze tra maschile e femminile.',
    },
    grammarFocus: {
      en: 'Nasal vowels [ɔ̃] / [ɑ̃] / [ɛ̃], un / une, bon / bonne, voisin / voisine',
      ru: 'Носовые гласные [ɔ̃] / [ɑ̃] / [ɛ̃], un / une, bon / bonne, voisin / voisine',
      fr: 'Voyelles nasales [ɔ̃] / [ɑ̃] / [ɛ̃], un / une, bon / bonne, voisin / voisine',
      de: 'Nasalvokale [ɔ̃] / [ɑ̃] / [ɛ̃], un / une, bon / bonne, voisin / voisine',
      es: 'Vocales nasales [ɔ̃] / [ɑ̃] / [ɛ̃], un / une, bon / bonne, voisin / voisine',
      pt: 'Vogais nasais [ɔ̃] / [ɑ̃] / [ɛ̃], un / une, bon / bonne, voisin / voisine',
      it: 'Vocali nasali [ɔ̃] / [ɑ̃] / [ɛ̃], un / une, bon / bonne, voisin / voisine',
    },
    crossLinks: [
      { path: GROCERIES_PATH, labelKey: 'linkVocabGroceries' },
      { path: SMALL_TALK_PATH, labelKey: 'linkVocabSmallTalk' },
      { path: `${VERBS_PATH}/venir`, frenchLabel: 'venir' },
      { path: `${VERBS_PATH}/savoir`, frenchLabel: 'savoir' },
    ],
    lessons: [
      {
        slug: 'on',
        stageId: 'stage-5',
        symbol: '[ɔ̃]',
        title: 'ON / OM — [ɔ̃]',
        eyebrow: 'Voyelle nasale · A1',
        summary: {
          sample: 'bonjour, non, bon, maison, garçon, nombre.',
          en: 'The nasal vowel [ɔ̃] spelt on or om, heard in everyday words and verb forms like ils sont / ils ont.',
          ru: 'Носовая гласная [ɔ̃], которая пишется как on или om и встречается в повседневных словах и глагольных формах вроде ils sont / ils ont.',
          fr: 'La voyelle nasale [ɔ̃] écrite on ou om, présente dans des mots du quotidien et des formes verbales comme ils sont / ils ont : bonjour, non, bon, maison, garçon, nombre.',
          de: 'Der Nasalvokal [ɔ̃], geschrieben als on oder om, in Alltagswörtern und Verbformen wie ils sont / ils ont.',
          es: 'La vocal nasal [ɔ̃], escrita on u om, presente en palabras cotidianas y formas verbales como ils sont / ils ont.',
          pt: 'A vogal nasal [ɔ̃], escrita on ou om, presente em palavras do dia a dia e em formas verbais como ils sont / ils ont.',
          it: 'La vocale nasale [ɔ̃], scritta on oppure om, presente in parole di tutti i giorni e in forme verbali come ils sont / ils ont.',
        },
        wordCount: 14,
      },
      {
        slug: 'an-en',
        stageId: 'stage-5',
        symbol: '[ɑ̃]',
        title: 'AN / EN — [ɑ̃]',
        eyebrow: 'Voyelle nasale · A1',
        summary: {
          sample: 'France, grand, maman, enfant, temps, chambre.',
          en: 'The open nasal vowel [ɑ̃] spelt an, am, en or em.',
          ru: 'Открытая носовая гласная [ɑ̃], которая пишется как an, am, en или em.',
          fr: 'La voyelle nasale ouverte [ɑ̃] écrite an, am, en ou em : France, grand, maman, enfant, temps, chambre.',
          de: 'Der offene Nasalvokal [ɑ̃], geschrieben als an, am, en oder em.',
          es: 'La vocal nasal abierta [ɑ̃], escrita an, am, en o em.',
          pt: 'A vogal nasal aberta [ɑ̃], escrita an, am, en ou em.',
          it: 'La vocale nasale aperta [ɑ̃], scritta an, am, en oppure em.',
        },
        wordCount: 12,
      },
      {
        slug: 'on-an',
        stageId: 'stage-5',
        symbol: '[ɔ̃] [ɑ̃]',
        title: '[ɔ̃] – [ɑ̃] — bon ou banc ?',
        eyebrow: 'Voyelles nasales · A1',
        summary: {
          sample: 'bon / banc, son / sans, ton / temps, vont / vent, long / lent, blond / blanc.',
          en: 'Tell the two deepest French nasal vowels [ɔ̃] and [ɑ̃] apart before adding the third nasal [ɛ̃].',
          ru: 'Различайте две самые глубокие французские носовые гласные [ɔ̃] и [ɑ̃], прежде чем добавить третью носовую [ɛ̃].',
          fr: 'Distinguez les deux voyelles nasales les plus graves du français, [ɔ̃] et [ɑ̃], avant d’ajouter la troisième nasale [ɛ̃] : bon / banc, son / sans, ton / temps, vont / vent, long / lent, blond / blanc.',
          de: 'Unterscheide die beiden tiefsten französischen Nasalvokale [ɔ̃] und [ɑ̃], bevor du den dritten Nasalvokal [ɛ̃] dazunimmst.',
          es: 'Distingue las dos vocales nasales más graves del francés, [ɔ̃] y [ɑ̃], antes de añadir la tercera nasal [ɛ̃].',
          pt: 'Distinga as duas vogais nasais mais graves do francês, [ɔ̃] e [ɑ̃], antes de acrescentar a terceira nasal [ɛ̃].',
          it: 'Distingui le due vocali nasali più profonde del francese, [ɔ̃] e [ɑ̃], prima di aggiungere la terza nasale [ɛ̃].',
        },
        wordCount: 12,
      },
      {
        slug: 'in-un',
        stageId: 'stage-5',
        symbol: '[ɛ̃]',
        title: 'IN / AIN / UN — [ɛ̃]',
        eyebrow: 'Voyelle nasale · A1',
        summary: {
          sample: 'un, lundi, matin, pain, train, jardin, bien.',
          en: 'The bright nasal vowel [ɛ̃] spelt in, im, ain, ein, un or ien.',
          ru: 'Светлая носовая гласная [ɛ̃], которая пишется как in, im, ain, ein, un или ien.',
          fr: 'La voyelle nasale claire [ɛ̃] écrite in, im, ain, ein, un ou ien : un, lundi, matin, pain, train, jardin, bien.',
          de: 'Der helle Nasalvokal [ɛ̃], geschrieben als in, im, ain, ein, un oder ien.',
          es: 'La vocal nasal clara [ɛ̃], escrita in, im, ain, ein, un o ien.',
          pt: 'A vogal nasal clara [ɛ̃], escrita in, im, ain, ein, un ou ien.',
          it: 'La vocale nasale chiara [ɛ̃], scritta in, im, ain, ein, un oppure ien.',
        },
        wordCount: 12,
      },
      {
        slug: 'nasal-compare',
        stageId: 'stage-5',
        symbol: '[ɛ̃] [ɑ̃] [ɔ̃]',
        title: '[ɛ̃] – [ɑ̃] – [ɔ̃] — vin, vent, vont',
        eyebrow: 'Voyelles nasales · A1',
        summary: {
          sample: 'vin / vent / vont, bain / banc / bon, main / ment / mon, lin / lent / long.',
          en: 'Distinguish all three French nasal vowels [ɛ̃], [ɑ̃] and [ɔ̃] directly in minimal triplets.',
          ru: 'Различайте все три французские носовые гласные [ɛ̃], [ɑ̃] и [ɔ̃] напрямую в минимальных тройках.',
          fr: 'Distinguez directement les trois voyelles nasales du français [ɛ̃], [ɑ̃] et [ɔ̃] dans des triplets minimaux : vin / vent / vont, bain / banc / bon, main / ment / mon, lin / lent / long.',
          de: 'Unterscheide alle drei französischen Nasalvokale [ɛ̃], [ɑ̃] und [ɔ̃] direkt in Minimaltripeln.',
          es: 'Distingue directamente las tres vocales nasales del francés [ɛ̃], [ɑ̃] y [ɔ̃] en tríos mínimos.',
          pt: 'Distinga diretamente as três vogais nasais do francês [ɛ̃], [ɑ̃] e [ɔ̃] em trios mínimos.',
          it: 'Distingui direttamente tutte e tre le vocali nasali del francese [ɛ̃], [ɑ̃] e [ɔ̃] in terne minime.',
        },
        wordCount: 12,
      },
      {
        slug: 'oral-vs-nasal',
        stageId: 'stage-5',
        symbol: 'a/ɑ̃ o/ɔ̃ ɛ/ɛ̃',
        title: 'Orale ou nasale ? — [a]/[ɑ̃], [o]/[ɔ̃], [ɛ]/[ɛ̃]',
        eyebrow: 'Voyelles nasales · A1',
        summary: {
          sample: 'chat / chant, beau / bon, paix / pain, bas / banc, mot / mon, lait / lin.',
          en: 'Contrast each French nasal vowel directly with its oral twin: [a] vs [ɑ̃], [o] vs [ɔ̃], and [ɛ] vs [ɛ̃].',
          ru: 'Сравните каждую французскую носовую гласную напрямую с её ротовой парой: [a] и [ɑ̃], [o] и [ɔ̃], а также [ɛ] и [ɛ̃].',
          fr: 'Opposez directement chaque voyelle nasale du français à sa jumelle orale — [a] / [ɑ̃], [o] / [ɔ̃] et [ɛ] / [ɛ̃] : chat / chant, beau / bon, paix / pain, bas / banc, mot / mon, lait / lin.',
          de: 'Stell jeden französischen Nasalvokal direkt seinem oralen Gegenstück gegenüber: [a] vs. [ɑ̃], [o] vs. [ɔ̃] und [ɛ] vs. [ɛ̃].',
          es: 'Contrasta directamente cada vocal nasal del francés con su pareja oral: [a] frente a [ɑ̃], [o] frente a [ɔ̃] y [ɛ] frente a [ɛ̃].',
          pt: 'Contraste diretamente cada vogal nasal do francês com o seu par oral: [a] / [ɑ̃], [o] / [ɔ̃] e [ɛ] / [ɛ̃].',
          it: 'Metti direttamente a confronto ogni vocale nasale del francese con la sua gemella orale: [a] e [ɑ̃], [o] e [ɔ̃], [ɛ] ed [ɛ̃].',
        },
        wordCount: 12,
      },
      {
        slug: 'nasal-vs-oral',
        stageId: 'stage-5',
        symbol: '[ɔ̃] [ɔ]',
        title: 'Masculin / féminin — bon / bonne, un / une',
        eyebrow: 'Grammaire & sons · A1',
        summary: {
          sample: 'un / une, bon / bonne, brun / brune, voisin / voisine.',
          en: 'Hear how adding -e for the feminine cancels the nasal vowel and brings back the sound [n].',
          ru: 'Послушайте, как добавление -e в женском роде убирает носовое звучание гласной и возвращает звук [n].',
          fr: 'Entendez comment l’ajout du -e du féminin supprime la voyelle nasale et fait revenir le son [n] : un / une, bon / bonne, brun / brune, voisin / voisine.',
          de: 'Hör, wie das -e für die weibliche Form den Nasalvokal aufhebt und den Laut [n] zurückbringt.',
          es: 'Escucha cómo añadir la -e del femenino anula la vocal nasal y devuelve el sonido [n].',
          pt: 'Ouça como acrescentar o -e do feminino anula a vogal nasal e traz de volta o som [n].',
          it: 'Ascolta come l’aggiunta della -e del femminile annulla la vocale nasale e fa tornare il suono [n].',
        },
        wordCount: 10,
      },
    ],
  },
];

export const PHONETICS_CARDS: readonly PhoneticsLessonCard[] = PHONETICS_STAGES.flatMap(
  (stage) => stage.lessons
);

export const findPhoneticsCard = (slug: string): PhoneticsLessonCard | undefined =>
  PHONETICS_CARDS.find((card) => card.slug === slug);

export const nextPhoneticsCard = (slug: string): PhoneticsLessonCard | undefined => {
  const position = PHONETICS_CARDS.findIndex((card) => card.slug === slug);

  return position >= 0 ? PHONETICS_CARDS[position + 1] : undefined;
};

export const findNextUnmastered = (
  progress: PhoneticsProgress
): { stage: PhoneticsStage; lesson: PhoneticsLessonCard } | null => {
  for (const stage of PHONETICS_STAGES) {
    for (const lesson of stage.lessons) {
      if (!isLessonMastered(progress, lesson.slug)) {
        return { stage, lesson };
      }
    }
  }

  return null;
};

export const unlockedWordCount = (progress: PhoneticsProgress): number =>
  PHONETICS_CARDS.reduce(
    (sum, card) => (isLessonMastered(progress, card.slug) ? sum + card.wordCount : sum),
    0
  );
