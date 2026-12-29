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
      en: 'First words & silent endings',
      ru: 'Первые слова и немые окончания',
      fr: 'Premiers mots et finales muettes',
      de: 'Erste Wörter & stumme Endungen',
      es: 'Primeras palabras y terminaciones mudas',
      pt: 'Primeiras palavras e terminações mudas',
      it: 'Prime parole e finali mute',
    },
    goal: {
      en: 'Decode your first everyday words, contrast ou [u] with u [y], and spot silent final letters.',
      ru: 'Читайте первые повседневные слова, различайте ou [u] и u [y] и замечайте немые конечные буквы.',
      fr: 'Déchiffrez vos premiers mots du quotidien, distinguez ou [u] et u [y], et repérez les lettres finales muettes.',
      de: 'Entziffere deine ersten Alltagswörter, unterscheide ou [u] von u [y] und erkenne stumme Endbuchstaben.',
      es: 'Lee tus primeras palabras cotidianas, diferencia ou [u] de u [y] e identifica las letras finales mudas.',
      pt: 'Descodifique as suas primeiras palavras do dia a dia, distinga ou [u] de u [y] e identifique as letras finais mudas.',
      it: 'Decifra le prime parole di tutti i giorni, distingui ou [u] da u [y] e riconosci le lettere finali mute.',
    },
    grammarFocus: {
      en: 'Silent endings & masculine / feminine -e',
      ru: 'Немые окончания и мужской / женский род на -e',
      fr: 'Finales muettes et masculin / féminin en -e',
      de: 'Stumme Endungen & Maskulinum / Femininum auf -e',
      es: 'Terminaciones mudas y masculino / femenino en -e',
      pt: 'Terminações mudas e masculino / feminino em -e',
      it: 'Finali mute e maschile / femminile in -e',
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
        slug: 'silent-final-letters',
        stageId: 'stage-1',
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
    ],
  },
  {
    id: 'stage-2',
    number: 2,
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
      en: 'Read core two-letter vowel sounds (oi, ei, ai) found in greetings, numbers and nationalities.',
      ru: 'Читайте основные гласные из двух букв (oi, ei, ai), которые встречаются в приветствиях, числах и национальностях.',
      fr: 'Lisez les principaux sons voyelles écrits avec deux lettres (oi, ei, ai), présents dans les salutations, les nombres et les nationalités.',
      de: 'Lies wichtige Vokallaute aus zwei Buchstaben (oi, ei, ai), die in Begrüßungen, Zahlen und Nationalitäten vorkommen.',
      es: 'Lee los sonidos vocálicos esenciales de dos letras (oi, ei, ai) presentes en saludos, números y nacionalidades.',
      pt: 'Leia os sons vocálicos essenciais de duas letras (oi, ei, ai) presentes em cumprimentos, números e nacionalidades.',
      it: 'Leggi i principali suoni vocalici di due lettere (oi, ei, ai) che si trovano nei saluti, nei numeri e nelle nazionalità.',
    },
    grammarFocus: {
      en: 'Greetings, numbers & nationalities',
      ru: 'Приветствия, числа и национальности',
      fr: 'Salutations, nombres et nationalités',
      de: 'Begrüßungen, Zahlen & Nationalitäten',
      es: 'Saludos, números y nacionalidades',
      pt: 'Cumprimentos, números e nacionalidades',
      it: 'Saluti, numeri e nazionalità',
    },
    crossLinks: [
      { path: INTRODUCE_YOURSELF_PATH, labelKey: 'linkVocabIntro' },
      { path: `${VERBS_PATH}/etre`, frenchLabel: 'être' },
      { path: `${VERBS_PATH}/avoir`, frenchLabel: 'avoir' },
    ],
    lessons: [
      {
        slug: 'oi',
        stageId: 'stage-2',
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
        slug: 'ei-ai',
        stageId: 'stage-2',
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
    ],
  },
  {
    id: 'stage-3',
    number: 3,
    cefr: 'A1',
    title: {
      en: 'Nasal vowels & plural articles',
      ru: 'Носовые гласные и артикли множественного числа',
      fr: 'Voyelles nasales et articles au pluriel',
      de: 'Nasalvokale & Pluralartikel',
      es: 'Vocales nasales y artículos en plural',
      pt: 'Vogais nasais e artigos no plural',
      it: 'Vocali nasali e articoli plurali',
    },
    goal: {
      en: 'Master French nasal vowels (on, an/en, in/un), hear masculine vs feminine nasal switches (bon/bonne, un/une) and tell singular from plural articles.',
      ru: 'Освойте французские носовые гласные (on, an/en, in/un), улавливайте на слух смену носового звука в мужском и женском роде (bon/bonne, un/une) и различайте артикли единственного и множественного числа.',
      fr: 'Maîtrisez les voyelles nasales du français (on, an/en, in/un), entendez l’alternance nasale entre masculin et féminin (bon/bonne, un/une) et distinguez les articles au singulier et au pluriel.',
      de: 'Meistere die französischen Nasalvokale (on, an/en, in/un), hör den Wechsel zwischen Nasal- und Oralvokal im Maskulinum und Femininum (bon/bonne, un/une) und unterscheide Singular- und Pluralartikel.',
      es: 'Domina las vocales nasales del francés (on, an/en, in/un), oye el cambio de vocal nasal entre masculino y femenino (bon/bonne, un/une) y distingue los artículos en singular y en plural.',
      pt: 'Domine as vogais nasais do francês (on, an/en, in/un), ouça a alternância nasal entre masculino e feminino (bon/bonne, un/une) e distinga os artigos no singular e no plural.',
      it: 'Padroneggia le vocali nasali del francese (on, an/en, in/un), senti l’alternanza nasale tra maschile e femminile (bon/bonne, un/une) e distingui gli articoli singolari da quelli plurali.',
    },
    grammarFocus: {
      en: 'un / une, bon / bonne, le / les, de / des, ce / ces',
      ru: 'un / une, bon / bonne, le / les, de / des, ce / ces',
      fr: 'un / une, bon / bonne, le / les, de / des, ce / ces',
      de: 'un / une, bon / bonne, le / les, de / des, ce / ces',
      es: 'un / une, bon / bonne, le / les, de / des, ce / ces',
      pt: 'un / une, bon / bonne, le / les, de / des, ce / ces',
      it: 'un / une, bon / bonne, le / les, de / des, ce / ces',
    },
    crossLinks: [{ path: GROCERIES_PATH, labelKey: 'linkVocabGroceries' }],
    lessons: [
      {
        slug: 'on',
        stageId: 'stage-3',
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
        stageId: 'stage-3',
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
        slug: 'in-un',
        stageId: 'stage-3',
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
        slug: 'nasal-vs-oral',
        stageId: 'stage-3',
        symbol: '[ɔ̃] [ɔ]',
        title: 'Nasale ou orale ? — bon / bonne, un / une',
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
    ],
  },
  {
    id: 'stage-4',
    number: 4,
    cefr: 'A1',
    title: {
      en: 'First verbs & rounded vowels',
      ru: 'Первые глаголы и огублённые гласные',
      fr: 'Premiers verbes et voyelles arrondies',
      de: 'Erste Verben & gerundete Vokale',
      es: 'Primeros verbos y vocales redondeadas',
      pt: 'Primeiros verbos e vogais arredondadas',
      it: 'Primi verbi e vocali arrotondate',
    },
    goal: {
      en: 'Read everyday -er verb endings (-er, -ez, -é) and distinguish eu / œu from au / eau.',
      ru: 'Читайте повседневные окончания глаголов на -er (-er, -ez, -é) и различайте eu / œu и au / eau.',
      fr: 'Lisez les terminaisons courantes des verbes en -er (-er, -ez, -é) et distinguez eu / œu et au / eau.',
      de: 'Lies häufige Endungen der Verben auf -er (-er, -ez, -é) und unterscheide eu / œu von au / eau.',
      es: 'Lee las terminaciones habituales de los verbos en -er (-er, -ez, -é) y distingue eu / œu de au / eau.',
      pt: 'Leia as terminações habituais dos verbos em -er (-er, -ez, -é) e distinga eu / œu de au / eau.',
      it: 'Leggi le terminazioni comuni dei verbi in -er (-er, -ez, -é) e distingui eu / œu da au / eau.',
    },
    grammarFocus: {
      en: '-er verbs in the present & past participle',
      ru: 'Глаголы на -er в настоящем времени и причастие прошедшего времени',
      fr: 'Verbes en -er au présent et participe passé',
      de: 'Verben auf -er im Präsens & Partizip Perfekt',
      es: 'Verbos en -er en presente y participio pasado',
      pt: 'Verbos em -er no presente e particípio passado',
      it: 'Verbi in -er al presente e participio passato',
    },
    crossLinks: [
      { path: `${VERBS_PATH}/premier-groupe`, labelKey: 'linkVerbGroup1' },
      { path: `${VERBS_PATH}/vouloir`, frenchLabel: 'vouloir' },
      { path: `${VERBS_PATH}/pouvoir`, frenchLabel: 'pouvoir' },
      { path: WEATHER_PATH, labelKey: 'linkVocabWeather' },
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
        slug: 'ez-e-er',
        stageId: 'stage-4',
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
    ],
  },
  {
    id: 'stage-5',
    number: 5,
    cefr: 'A1',
    title: {
      en: 'In town & at the café',
      ru: 'В городе и в кафе',
      fr: 'En ville et au café',
      de: 'In der Stadt & im Café',
      es: 'En la ciudad y en la cafetería',
      pt: 'Na cidade e no café',
      it: 'In città e al caffè',
    },
    goal: {
      en: 'Master consonants that change sound by position: s / z, c / ç and g.',
      ru: 'Освойте согласные, звучание которых зависит от положения в слове: s / z, c / ç и g.',
      fr: 'Maîtrisez les consonnes dont le son change selon leur position : s / z, c / ç et g.',
      de: 'Meistere Konsonanten, deren Laut sich je nach Stellung ändert: s / z, c / ç und g.',
      es: 'Domina las consonantes que cambian de sonido según su posición: s / z, c / ç y g.',
      pt: 'Domine as consoantes cujo som muda conforme a posição: s / z, c / ç e g.',
      it: 'Padroneggia le consonanti che cambiano suono in base alla posizione: s / z, c / ç e g.',
    },
    grammarFocus: {
      en: 'Position-based consonants (s / z, c / ç, g)',
      ru: 'Чтение согласных по позиции (s / z, c / ç, g)',
      fr: 'Consonnes selon leur position (s / z, c / ç, g)',
      de: 'Positionsabhängige Konsonanten (s / z, c / ç, g)',
      es: 'Consonantes según su posición (s / z, c / ç, g)',
      pt: 'Consoantes conforme a posição (s / z, c / ç, g)',
      it: 'Consonanti in base alla posizione (s / z, c / ç, g)',
    },
    crossLinks: [
      { path: TRANSPORT_PATH, labelKey: 'linkVocabTransport' },
      { path: PHARMACY_PATH, labelKey: 'linkVocabPharmacy' },
      { path: `${VERBS_PATH}/aller`, frenchLabel: 'aller' },
      { path: `${VERBS_PATH}/prendre`, frenchLabel: 'prendre' },
    ],
    lessons: [
      {
        slug: 's-z',
        stageId: 'stage-5',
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
      {
        slug: 'c',
        stageId: 'stage-5',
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
        stageId: 'stage-5',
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
    ],
  },
  {
    id: 'stage-6',
    number: 6,
    cefr: 'A1–A2',
    title: {
      en: 'Connected French',
      ru: 'Связная французская речь',
      fr: 'Lier les mots en français',
      de: 'Wörter verbinden',
      es: 'Enlazar palabras en francés',
      pt: 'Ligar palavras em francês',
      it: 'Legare le parole in francese',
    },
    goal: {
      en: 'Link words naturally with silent H and keep aspirated H separate.',
      ru: 'Естественно связывайте слова с немым h и разделяйте их перед придыхательным h.',
      fr: 'Reliez naturellement les mots avec un h muet et séparez-les devant un h aspiré.',
      de: 'Verbinde Wörter vor einem stummen h ganz natürlich und sprich sie vor einem angehauchten h getrennt.',
      es: 'Enlaza las palabras con naturalidad ante una h muda y sepáralas ante una h aspirada.',
      pt: 'Ligue as palavras com naturalidade antes de um h mudo e separe-as antes de um h aspirado.',
      it: 'Collega le parole con naturalezza davanti a una h muta e tienile separate davanti a una h aspirata.',
    },
    grammarFocus: {
      en: 'Elision and liaison (l’hôtel vs le héros)',
      ru: 'Элизия и связывание (l’hôtel и le héros)',
      fr: 'Élision et liaison (l’hôtel / le héros)',
      de: 'Elision und Liaison (l’hôtel / le héros)',
      es: 'Elisión y enlace (l’hôtel frente a le héros)',
      pt: 'Elisão e ligação (l’hôtel / le héros)',
      it: 'Elisione e liaison (l’hôtel / le héros)',
    },
    crossLinks: [
      { path: AIRPORT_PATH, labelKey: 'linkVocabAirport' },
      { path: SMALL_TALK_PATH, labelKey: 'linkVocabSmallTalk' },
      { path: `${VERBS_PATH}/venir`, frenchLabel: 'venir' },
      { path: `${VERBS_PATH}/savoir`, frenchLabel: 'savoir' },
    ],
    lessons: [
      {
        slug: 'h-muet',
        stageId: 'stage-6',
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
