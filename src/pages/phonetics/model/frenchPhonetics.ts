import { EI_AI } from './eiAi';
import { EU_EAU } from './euEau';
import { FINAL_E } from './finalE';
import { LETTER_C } from './letterC';
import { LETTER_G } from './letterG';
import { SHORT_WORDS } from './shortWords';
import { S_Z } from './sZ';
import type { ClassifyOption, PhoneticsLesson } from './types';

const VOWEL_OPTIONS: readonly ClassifyOption[] = [
  { kind: 'sound', label: 'ou [u]' },
  { kind: 'sound', label: 'au / eau [o]' },
  { kind: 'sound', label: 'u [y]' },
  { kind: 'sound', label: 'oi [wa]' },
];

const SILENT_OPTIONS: readonly ClassifyOption[] = [
  { kind: 'key', key: 'pronounced' },
  { kind: 'key', key: 'silent' },
];

export const FRENCH_PHONETICS: readonly PhoneticsLesson[] = [
  {
    slug: 'ou',
    symbol: '[u]',
    title: 'OU — [u]',
    eyebrow: 'Voyelle · A0–A1',
    summary: 'Le son [u] écrit ou, où, oû : bonjour, vous, beaucoup, toujours.',
    modelWord: 'bonjour',
    spellings: ['ou', 'où', 'oû'],
    rules: [
      'Les lettres « ou », « où » et « oû » se prononcent toujours [u] en français.',
      'Arrondissez bien les lèvres vers l’avant et reculez la langue : bonjour [bɔ̃.ʒuʁ], vous [vu].',
      'Ne confondez pas « ou » [u] avec la lettre seule « u » [y] : tout [tu] ≠ tu [ty].',
    ],
    examples: [
      { word: 'bonjour', highlight: { before: 'bonj', focus: 'ou', after: 'r' }, ipa: '[bɔ̃.ʒuʁ]' },
      { word: 'vous', highlight: { before: 'v', focus: 'ou', after: 's' }, ipa: '[vu]' },
      { word: 'beaucoup', highlight: { before: 'beauc', focus: 'ou', after: 'p' }, ipa: '[bo.ku]' },
      {
        word: 'toujours',
        highlight: { before: 't', focus: 'ou', after: 'jours' },
        ipa: '[tu.ʒuʁ]',
      },
      {
        word: 'boulangerie',
        highlight: { before: 'b', focus: 'ou', after: 'langerie' },
        ipa: '[bu.lɑ̃ʒ.ʁi]',
      },
      { word: 'rouge', highlight: { before: 'r', focus: 'ou', after: 'ge' }, ipa: '[ʁuʒ]' },
      { word: 'où', highlight: { before: '', focus: 'où', after: '' }, ipa: '[u]' },
      { word: 'goût', highlight: { before: 'g', focus: 'oû', after: 't' }, ipa: '[ɡu]' },
    ],
    minimalPairs: [
      { first: { word: 'tout', ipa: '[tu]' }, second: { word: 'tu', ipa: '[ty]' } },
      { first: { word: 'roue', ipa: '[ʁu]' }, second: { word: 'rue', ipa: '[ʁy]' } },
      { first: { word: 'vous', ipa: '[vu]' }, second: { word: 'vu', ipa: '[vy]' } },
      { first: { word: 'dessous', ipa: '[də.su]' }, second: { word: 'dessus', ipa: '[də.sy]' } },
    ],
    sentences: [
      'Bonjour, vous voulez beaucoup de soupe ?',
      'Nous allons toujours au bout de la route.',
      'Où sont tous les bijoux rouges ?',
    ],
    listenExercise: [
      {
        audioWord: 'tout',
        options: ['tout', 'tu', 'tôt'],
        answerIndex: 0,
        explanation: '« tout » se prononce [tu] avec le son [u].',
      },
      {
        audioWord: 'roue',
        options: ['rue', 'roue', 'rot'],
        answerIndex: 1,
        explanation: '« roue » se prononce [ʁu] (« ou » = [u]).',
      },
      {
        audioWord: 'vous',
        options: ['vu', 'vaux', 'vous'],
        answerIndex: 2,
        explanation: '« vous » se prononce [vu] avec un -s final muet.',
      },
      {
        audioWord: 'poule',
        options: ['poule', 'pull', 'pôle'],
        answerIndex: 0,
        explanation:
          '« poule » [pul] contient la graphie « ou » [u] (≠ « pull » [pyl], « pôle » [pol]).',
      },
      {
        audioWord: 'dessous',
        options: ['dessus', 'dessous', 'des os'],
        answerIndex: 1,
        explanation: '« dessous » [də.su] se termine par [u], contrairement à « dessus » [də.sy].',
      },
      {
        audioWord: 'goût',
        options: ['gant', 'gros', 'goût'],
        answerIndex: 2,
        explanation: '« goût » se prononce [ɡu] (« oû » = [u], -t muet).',
      },
    ],
    oddOneOutExercise: [
      {
        options: ['bonjour', 'vous', 'salut', 'beaucoup'],
        answerIndex: 2,
        explanation: '« salut » [sa.ly] a le son [y] (« u »), pas [u].',
      },
      {
        options: ['rouge', 'route', 'bateau', 'toujours'],
        answerIndex: 2,
        explanation: '« bateau » [ba.to] a le son [o] (« eau »), pas [u].',
      },
      {
        options: ['où', 'rue', 'goût', 'soupe'],
        answerIndex: 1,
        explanation: '« rue » [ʁy] se prononce [y], alors que les autres ont [u].',
      },
      {
        options: ['nous', 'jour', 'douze', 'chaud'],
        answerIndex: 3,
        explanation: '« chaud » [ʃo] se prononce [o] (« au »), pas [u].',
      },
      {
        options: ['tu', 'tout', 'tous', 'toux'],
        answerIndex: 0,
        explanation: '« tu » [ty] a le son [y] ; « tout », « tous » et « toux » ont le son [u].',
      },
    ],
    classifyExercise: [
      {
        word: 'bonjour',
        highlight: { before: 'bonj', focus: 'ou', after: 'r' },
        options: VOWEL_OPTIONS,
        answerIndex: 0,
        explanation: 'bonjour [bɔ̃.ʒuʁ] : « ou » se prononce [u].',
      },
      {
        word: 'salut',
        highlight: { before: 'sal', focus: 'u', after: 't' },
        options: VOWEL_OPTIONS,
        answerIndex: 2,
        explanation: 'salut [sa.ly] : « u » seul se prononce [y].',
      },
      {
        word: 'bateau',
        highlight: { before: 'bat', focus: 'eau', after: '' },
        options: VOWEL_OPTIONS,
        answerIndex: 1,
        explanation: 'bateau [ba.to] : « eau » se prononce [o].',
      },
      {
        word: 'goût',
        highlight: { before: 'g', focus: 'oû', after: 't' },
        options: VOWEL_OPTIONS,
        answerIndex: 0,
        explanation: 'goût [ɡu] : « oû » se prononce [u].',
      },
      {
        word: 'aussi',
        highlight: { before: '', focus: 'au', after: 'ssi' },
        options: VOWEL_OPTIONS,
        answerIndex: 1,
        explanation: 'aussi [o.si] : « au » se prononce [o].',
      },
      {
        word: 'toujours',
        highlight: { before: 't', focus: 'ou', after: 'jours' },
        options: VOWEL_OPTIONS,
        answerIndex: 0,
        explanation: 'toujours [tu.ʒuʁ] : « ou » se prononce [u].',
      },
    ],
    classifyHintKey: 'classifySoundHint',
  },
  {
    slug: 'au',
    symbol: '[o]',
    title: 'AU / EAU — [o]',
    eyebrow: 'Voyelle · A0–A1',
    summary: 'Le son [o] écrit au, eau, ô : aussi, beaucoup, bateau, château.',
    modelWord: 'bateau',
    spellings: ['au', 'eau', 'ô'],
    rules: [
      '« au », « eau » et « ô » se prononcent tous [o] fermé : aussi [o.si], bateau [ba.to], bientôt [bjɛ̃.to].',
      'On ne prononce jamais chaque lettre séparément : les trois lettres « e-a-u » forment un seul son [o].',
      'Devant un « r », « au » s’ouvre légèrement en [ɔ] : restaurant [ʁɛs.tɔ.ʁɑ̃], dinosaure [di.nɔ.zɔʁ].',
    ],
    examples: [
      { word: 'aussi', highlight: { before: '', focus: 'au', after: 'ssi' }, ipa: '[o.si]' },
      { word: 'chaud', highlight: { before: 'ch', focus: 'au', after: 'd' }, ipa: '[ʃo]' },
      { word: 'beaucoup', highlight: { before: 'b', focus: 'eau', after: 'coup' }, ipa: '[bo.ku]' },
      { word: 'bateau', highlight: { before: 'bat', focus: 'eau', after: '' }, ipa: '[ba.to]' },
      { word: 'gâteau', highlight: { before: 'gât', focus: 'eau', after: '' }, ipa: '[ɡɑ.to]' },
      { word: 'château', highlight: { before: 'chât', focus: 'eau', after: '' }, ipa: '[ʃɑ.to]' },
      { word: 'nouveau', highlight: { before: 'nouv', focus: 'eau', after: '' }, ipa: '[nu.vo]' },
      { word: 'eau', highlight: { before: '', focus: 'eau', after: '' }, ipa: '[o]' },
    ],
    minimalPairs: [
      { first: { word: 'beau', ipa: '[bo]' }, second: { word: 'bout', ipa: '[bu]' } },
      { first: { word: 'chaud', ipa: '[ʃo]' }, second: { word: 'chou', ipa: '[ʃu]' } },
      { first: { word: 'eau', ipa: '[o]' }, second: { word: 'où', ipa: '[u]' } },
      { first: { word: 'peau', ipa: '[po]' }, second: { word: 'pou', ipa: '[pu]' } },
    ],
    sentences: [
      'Il fait beau et chaud au bord de l’eau.',
      'Paul mange aussi un gros gâteau au chocolat.',
      'Ce nouveau château a beaucoup de tableaux.',
    ],
    listenExercise: [
      {
        audioWord: 'beau',
        options: ['bout', 'beau', 'bu'],
        answerIndex: 1,
        explanation: '« beau » se prononce [bo] (« eau » = [o]).',
      },
      {
        audioWord: 'chaud',
        options: ['chaud', 'chou', 'chut'],
        answerIndex: 0,
        explanation: '« chaud » se prononce [ʃo] (« au » = [o], -d muet).',
      },
      {
        audioWord: 'eau',
        options: ['où', 'eu', 'eau'],
        answerIndex: 2,
        explanation: '« eau » se prononce simplement [o].',
      },
      {
        audioWord: 'gâteau',
        options: ['gâteau', 'goûter', 'guide'],
        answerIndex: 0,
        explanation: '« gâteau » [ɡɑ.to] se termine par « eau » [o].',
      },
      {
        audioWord: 'peau',
        options: ['pou', 'peau', 'pu'],
        answerIndex: 1,
        explanation: '« peau » [po] a le son [o], différent de « pou » [pu] et « pu » [py].',
      },
      {
        audioWord: 'château',
        options: ['chaton', 'chouette', 'château'],
        answerIndex: 2,
        explanation: '« château » [ʃɑ.to] finit par le son [o].',
      },
    ],
    oddOneOutExercise: [
      {
        options: ['bateau', 'aussi', 'tout', 'chaud'],
        answerIndex: 2,
        explanation: '« tout » [tu] a le son [u] (« ou »), pas [o].',
      },
      {
        options: ['gâteau', 'château', 'lune', 'eau'],
        answerIndex: 2,
        explanation: '« lune » [lyn] a le son [y], alors que les autres ont [o].',
      },
      {
        options: ['nouveau', 'bonjour', 'faux', 'jaune'],
        answerIndex: 1,
        explanation: '« bonjour » [bɔ̃.ʒuʁ] a le son [u] (« ou »), pas [o].',
      },
      {
        options: ['beau', 'peau', 'manteau', 'menu'],
        answerIndex: 3,
        explanation: '« menu » [mə.ny] se termine par [y], pas [o].',
      },
      {
        options: ['autobus', 'automne', 'salle', 'épaule'],
        answerIndex: 2,
        explanation: '« salle » [sal] a le son [a], pas [o].',
      },
    ],
    classifyExercise: [
      {
        word: 'chaud',
        highlight: { before: 'ch', focus: 'au', after: 'd' },
        options: VOWEL_OPTIONS,
        answerIndex: 1,
        explanation: 'chaud [ʃo] : « au » se prononce [o].',
      },
      {
        word: 'beaucoup',
        highlight: { before: 'b', focus: 'eau', after: 'coup' },
        options: VOWEL_OPTIONS,
        answerIndex: 1,
        explanation: 'beaucoup [bo.ku] : « eau » se prononce [o] (et « ou » [u]).',
      },
      {
        word: 'route',
        highlight: { before: 'r', focus: 'ou', after: 'te' },
        options: VOWEL_OPTIONS,
        answerIndex: 0,
        explanation: 'route [ʁut] : « ou » se prononce [u].',
      },
      {
        word: 'château',
        highlight: { before: 'chât', focus: 'eau', after: '' },
        options: VOWEL_OPTIONS,
        answerIndex: 1,
        explanation: 'château [ʃɑ.to] : « eau » se prononce [o].',
      },
      {
        word: 'lune',
        highlight: { before: 'l', focus: 'u', after: 'ne' },
        options: VOWEL_OPTIONS,
        answerIndex: 2,
        explanation: 'lune [lyn] : « u » seul se prononce [y].',
      },
      {
        word: 'jaune',
        highlight: { before: 'j', focus: 'au', after: 'ne' },
        options: VOWEL_OPTIONS,
        answerIndex: 1,
        explanation: 'jaune [ʒon] : « au » se prononce [o].',
      },
    ],
    classifyHintKey: 'classifySoundHint',
  },
  {
    slug: 'u',
    symbol: '[y]',
    title: 'U — [y]',
    eyebrow: 'Voyelle · A0–A1',
    summary: 'Le son [y] écrit u, û — à ne pas confondre avec ou [u] : tu, rue, salut, sûr.',
    modelWord: 'salut',
    spellings: ['u', 'û'],
    rules: [
      'Pour produire [y], placez la langue en avant comme pour [i] (« si ») et arrondissez les lèvres comme pour [u] (« vous »).',
      'La lettre « u » seule (ou « û ») se prononce [y] : tu [ty], rue [ʁy], sûr [syʁ].',
      'Attention : dans « ou », le « u » ne fait pas [y] mais [u]. Après « q » (qui, quatre) ou « g » (guitare), le « u » est souvent muet.',
    ],
    examples: [
      { word: 'tu', highlight: { before: 't', focus: 'u', after: '' }, ipa: '[ty]' },
      { word: 'rue', highlight: { before: 'r', focus: 'u', after: 'e' }, ipa: '[ʁy]' },
      { word: 'salut', highlight: { before: 'sal', focus: 'u', after: 't' }, ipa: '[sa.ly]' },
      { word: 'lune', highlight: { before: 'l', focus: 'u', after: 'ne' }, ipa: '[lyn]' },
      { word: 'musique', highlight: { before: 'm', focus: 'u', after: 'sique' }, ipa: '[my.zik]' },
      { word: 'menu', highlight: { before: 'men', focus: 'u', after: '' }, ipa: '[mə.ny]' },
      { word: 'sûr', highlight: { before: 's', focus: 'û', after: 'r' }, ipa: '[syʁ]' },
      { word: 'bus', highlight: { before: 'b', focus: 'u', after: 's' }, ipa: '[bys]' },
    ],
    minimalPairs: [
      { first: { word: 'tu', ipa: '[ty]' }, second: { word: 'tout', ipa: '[tu]' } },
      { first: { word: 'rue', ipa: '[ʁy]' }, second: { word: 'roue', ipa: '[ʁu]' } },
      { first: { word: 'vu', ipa: '[vy]' }, second: { word: 'vous', ipa: '[vu]' } },
      { first: { word: 'jus', ipa: '[ʒy]' }, second: { word: 'joue', ipa: '[ʒu]' } },
      { first: { word: 'bulle', ipa: '[byl]' }, second: { word: 'boule', ipa: '[bul]' } },
    ],
    sentences: [
      'Salut ! Tu as vu la lune dans la rue ?',
      'Luc écoute de la musique dans le bus.',
      'Je suis sûr que tu bois du jus de prune.',
    ],
    listenExercise: [
      {
        audioWord: 'tu',
        options: ['tu', 'tout', 'tôt'],
        answerIndex: 0,
        explanation: '« tu » se prononce [ty] avec la voyelle [y].',
      },
      {
        audioWord: 'rue',
        options: ['roue', 'rue', 'rôt'],
        answerIndex: 1,
        explanation: '« rue » se prononce [ʁy] (≠ « roue » [ʁu]).',
      },
      {
        audioWord: 'jus',
        options: ['joue', 'jaune', 'jus'],
        answerIndex: 2,
        explanation: '« jus » se prononce [ʒy] (« u » = [y], -s muet).',
      },
      {
        audioWord: 'vu',
        options: ['vu', 'vous', 'vaux'],
        answerIndex: 0,
        explanation: '« vu » [vy] se prononce [y], contrairement à « vous » [vu].',
      },
      {
        audioWord: 'bulle',
        options: ['boule', 'bulle', 'bol'],
        answerIndex: 1,
        explanation: '« bulle » [byl] a le son [y] (≠ « boule » [bul]).',
      },
      {
        audioWord: 'sûr',
        options: ['sourd', 'sort', 'sûr'],
        answerIndex: 2,
        explanation: '« sûr » se prononce [syʁ] (« û » = [y]).',
      },
    ],
    oddOneOutExercise: [
      {
        options: ['tu', 'rue', 'roue', 'lune'],
        answerIndex: 2,
        explanation: '« roue » [ʁu] a le son [u] (« ou »), pas [y].',
      },
      {
        options: ['salut', 'musique', 'menu', 'beau'],
        answerIndex: 3,
        explanation: '« beau » [bo] a le son [o] (« eau »), pas [y].',
      },
      {
        options: ['sûr', 'bus', 'vous', 'jus'],
        answerIndex: 2,
        explanation: '« vous » [vu] a le son [u], alors que les autres ont [y].',
      },
      {
        options: ['guitare', 'lune', 'plume', 'jupe'],
        answerIndex: 0,
        explanation:
          'Dans « guitare » [ɡi.taʁ], le « u » après « g » est muet : on n’entend pas [y].',
      },
      {
        options: ['prune', 'sucre', 'soupe', 'minute'],
        answerIndex: 2,
        explanation: '« soupe » [sup] a le son [u] (« ou »), pas [y].',
      },
    ],
    classifyExercise: [
      {
        word: 'rue',
        highlight: { before: 'r', focus: 'u', after: 'e' },
        options: VOWEL_OPTIONS,
        answerIndex: 2,
        explanation: 'rue [ʁy] : « u » se prononce [y].',
      },
      {
        word: 'roue',
        highlight: { before: 'r', focus: 'ou', after: 'e' },
        options: VOWEL_OPTIONS,
        answerIndex: 0,
        explanation: 'roue [ʁu] : « ou » se prononce [u].',
      },
      {
        word: 'musique',
        highlight: { before: 'm', focus: 'u', after: 'sique' },
        options: VOWEL_OPTIONS,
        answerIndex: 2,
        explanation: 'musique [my.zik] : le premier « u » se prononce [y].',
      },
      {
        word: 'nouveau',
        highlight: { before: 'nouv', focus: 'eau', after: '' },
        options: VOWEL_OPTIONS,
        answerIndex: 1,
        explanation: 'nouveau [nu.vo] : « eau » se prononce [o].',
      },
      {
        word: 'sûr',
        highlight: { before: 's', focus: 'û', after: 'r' },
        options: VOWEL_OPTIONS,
        answerIndex: 2,
        explanation: 'sûr [syʁ] : « û » se prononce [y].',
      },
      {
        word: 'vous',
        highlight: { before: 'v', focus: 'ou', after: 's' },
        options: VOWEL_OPTIONS,
        answerIndex: 0,
        explanation: 'vous [vu] : « ou » se prononce [u].',
      },
    ],
    classifyHintKey: 'classifySoundHint',
  },
  {
    slug: 'oi',
    symbol: '[wa]',
    title: 'OI — [wa]',
    eyebrow: 'Son composé · A0–A1',
    summary: 'Le son [wa] écrit oi, oî, oy : moi, trois, bonsoir, voiture.',
    modelWord: 'bonsoir',
    spellings: ['oi', 'oî', 'oy'],
    rules: [
      'Les lettres « oi » et « oî » se prononcent [wa] : moi [mwa], trois [tʁwa], boîte [bwat].',
      'Prononcez un seul mouvement fluide : lèvres arrondies pour [w], puis bouche bien ouverte pour [a]. On ne prononce jamais « o » et « i » séparément.',
      'Devant une voyelle, « oy » se prononce [waj] (« oi » + « i ») : voyage [vwa.jaʒ], envoyer [ɑ̃.vwa.je].',
      'Attention : devant un « n » final ou suivi d’une consonne, « oin » se prononce [wɛ̃] (son nasal), et non [wa] : loin [lwɛ̃], moins [mwɛ̃], point [pwɛ̃].',
    ],
    examples: [
      { word: 'moi', highlight: { before: 'm', focus: 'oi', after: '' }, ipa: '[mwa]' },
      { word: 'trois', highlight: { before: 'tr', focus: 'oi', after: 's' }, ipa: '[tʁwa]' },
      { word: 'bonsoir', highlight: { before: 'bons', focus: 'oi', after: 'r' }, ipa: '[bɔ̃.swaʁ]' },
      { word: 'voiture', highlight: { before: 'v', focus: 'oi', after: 'ture' }, ipa: '[vwa.tyʁ]' },
      { word: 'poisson', highlight: { before: 'p', focus: 'oi', after: 'sson' }, ipa: '[pwa.sɔ̃]' },
      { word: 'boire', highlight: { before: 'b', focus: 'oi', after: 're' }, ipa: '[bwaʁ]' },
      { word: 'boîte', highlight: { before: 'b', focus: 'oî', after: 'te' }, ipa: '[bwat]' },
      { word: 'voyage', highlight: { before: 'v', focus: 'oy', after: 'age' }, ipa: '[vwa.jaʒ]' },
    ],
    minimalPairs: [
      { first: { word: 'moi', ipa: '[mwa]' }, second: { word: 'mot', ipa: '[mo]' } },
      { first: { word: 'toi', ipa: '[twa]' }, second: { word: 'tout', ipa: '[tu]' } },
      { first: { word: 'voix', ipa: '[vwa]' }, second: { word: 'vous', ipa: '[vu]' } },
      { first: { word: 'noir', ipa: '[nwaʁ]' }, second: { word: 'nord', ipa: '[nɔʁ]' } },
      { first: { word: 'loi', ipa: '[lwa]' }, second: { word: 'loin', ipa: '[lwɛ̃]' } },
    ],
    sentences: [
      'Bonsoir ! Moi, je bois de l’eau froide.',
      'Trois oiseaux noirs volent au-dessus du toit.',
      'Nous préparons notre voyage en voiture ce soir.',
    ],
    listenExercise: [
      {
        audioWord: 'moi',
        options: ['moi', 'mot', 'mou'],
        answerIndex: 0,
        explanation: '« moi » se prononce [mwa] (« oi » = [wa]).',
      },
      {
        audioWord: 'trois',
        options: ['trop', 'trois', 'trou'],
        answerIndex: 1,
        explanation: '« trois » se prononce [tʁwa] (« oi » = [wa], -s muet).',
      },
      {
        audioWord: 'voix',
        options: ['vu', 'vous', 'voix'],
        answerIndex: 2,
        explanation: '« voix » se prononce [vwa] (« oi » = [wa], -x muet).',
      },
      {
        audioWord: 'noir',
        options: ['noir', 'nord', 'nuit'],
        answerIndex: 0,
        explanation: '« noir » se prononce [nwaʁ] (≠ « nord » [nɔʁ]).',
      },
      {
        audioWord: 'boîte',
        options: ['botte', 'boîte', 'but'],
        answerIndex: 1,
        explanation: '« boîte » se prononce [bwat] (« oî » = [wa]).',
      },
      {
        audioWord: 'loi',
        options: ['loup', 'loin', 'loi'],
        answerIndex: 2,
        explanation:
          '« loi » [lwa] a le son [wa], contrairement à « loin » [lwɛ̃] et « loup » [lu].',
      },
    ],
    oddOneOutExercise: [
      {
        options: ['moi', 'trois', 'vous', 'soir'],
        answerIndex: 2,
        explanation: '« vous » [vu] a le son [u] (« ou »), pas [wa].',
      },
      {
        options: ['voiture', 'boîte', 'bateau', 'poisson'],
        answerIndex: 2,
        explanation: '« bateau » [ba.to] a le son [o] (« eau »), pas [wa].',
      },
      {
        options: ['bonsoir', 'loin', 'boire', 'noir'],
        answerIndex: 1,
        explanation: '« loin » [lwɛ̃] a le son nasal [wɛ̃] (« oin »), pas [wa].',
      },
      {
        options: ['toi', 'joie', 'voyage', 'lune'],
        answerIndex: 3,
        explanation: '« lune » [lyn] a le son [y] (« u »), alors que les autres contiennent [wa].',
      },
      {
        options: ['moins', 'doigt', 'froid', 'toit'],
        answerIndex: 0,
        explanation:
          '« moins » [mwɛ̃] se prononce avec [wɛ̃] (« oin ») ; doigt, froid et toit ont le son [wa].',
      },
    ],
    classifyExercise: [
      {
        word: 'bonsoir',
        highlight: { before: 'bons', focus: 'oi', after: 'r' },
        options: VOWEL_OPTIONS,
        answerIndex: 3,
        explanation: 'bonsoir [bɔ̃.swaʁ] : « oi » se prononce [wa].',
      },
      {
        word: 'bonjour',
        highlight: { before: 'bonj', focus: 'ou', after: 'r' },
        options: VOWEL_OPTIONS,
        answerIndex: 0,
        explanation: 'bonjour [bɔ̃.ʒuʁ] : « ou » se prononce [u].',
      },
      {
        word: 'boîte',
        highlight: { before: 'b', focus: 'oî', after: 'te' },
        options: VOWEL_OPTIONS,
        answerIndex: 3,
        explanation: 'boîte [bwat] : « oî » se prononce [wa].',
      },
      {
        word: 'oiseau',
        highlight: { before: 'ois', focus: 'eau', after: '' },
        options: VOWEL_OPTIONS,
        answerIndex: 1,
        explanation: 'oiseau [wa.zo] : « eau » se prononce [o] (et « oi » [wa]).',
      },
      {
        word: 'voiture',
        highlight: { before: 'voit', focus: 'u', after: 're' },
        options: VOWEL_OPTIONS,
        answerIndex: 2,
        explanation: 'voiture [vwa.tyʁ] : « u » seul se prononce [y].',
      },
      {
        word: 'trois',
        highlight: { before: 'tr', focus: 'oi', after: 's' },
        options: VOWEL_OPTIONS,
        answerIndex: 3,
        explanation: 'trois [tʁwa] : « oi » se prononce [wa].',
      },
    ],
    classifyHintKey: 'classifySoundHint',
  },
  {
    slug: 'silent-final-letters',
    symbol: '-s -t -d',
    title: 'Lettres muettes à la fin',
    eyebrow: 'Règle de lecture · A0–A1',
    summary:
      'Consonnes finales muettes (s, t, d, p, x, z), -e muet et la règle CaReFuL (c, r, f, l).',
    modelWord: 'petit',
    spellings: ['-s', '-t', '-d', '-p', '-x', '-z', '-e', 'CaReFuL'],
    rules: [
      'En règle générale, on ne prononce pas les consonnes finales -s, -t, -d, -p, -x, -z ni le -e final sans accent : petit [pə.ti], grand [ɡʁɑ̃], beaucoup [bo.ku], deux [dø].',
      'Règle CaReFuL : les consonnes finales c, r, f, l se prononcent souvent : sac [sak], mer [mɛʁ], chef [ʃɛf], hôtel [o.tɛl].',
      'Exception importante : le -r final des verbes en -er (parler [paʁ.le], manger [mɑ̃.ʒe]) et la terminaison verbale -ent (ils parlent [il paʁl]) sont muets.',
      'Au féminin, ajouter un -e final fait entendre la consonne juste avant : petit [pə.ti] → petite [pə.tit], grand [ɡʁɑ̃] → grande [ɡʁɑ̃d].',
    ],
    examples: [
      {
        word: 'petit',
        highlight: { before: 'peti', focus: 't', after: '', silent: true },
        ipa: '[pə.ti]',
      },
      {
        word: 'grand',
        highlight: { before: 'gran', focus: 'd', after: '', silent: true },
        ipa: '[ɡʁɑ̃]',
      },
      {
        word: 'beaucoup',
        highlight: { before: 'beaucou', focus: 'p', after: '', silent: true },
        ipa: '[bo.ku]',
      },
      {
        word: 'français',
        highlight: { before: 'françai', focus: 's', after: '', silent: true },
        ipa: '[fʁɑ̃.sɛ]',
      },
      {
        word: 'prix',
        highlight: { before: 'pri', focus: 'x', after: '', silent: true },
        ipa: '[pʁi]',
      },
      {
        word: 'chez',
        highlight: { before: 'che', focus: 'z', after: '', silent: true },
        ipa: '[ʃe]',
      },
      {
        word: 'parler',
        highlight: { before: 'parle', focus: 'r', after: '', silent: true },
        ipa: '[paʁ.le]',
      },
      {
        word: 'sac',
        highlight: { before: 'sa', focus: 'c', after: '' },
        ipa: '[sak]',
      },
      {
        word: 'mer',
        highlight: { before: 'me', focus: 'r', after: '' },
        ipa: '[mɛʁ]',
      },
      {
        word: 'chef',
        highlight: { before: 'che', focus: 'f', after: '' },
        ipa: '[ʃɛf]',
      },
      {
        word: 'hôtel',
        highlight: { before: 'hôte', focus: 'l', after: '' },
        ipa: '[o.tɛl]',
      },
    ],
    minimalPairs: [
      { first: { word: 'petit', ipa: '[pə.ti]' }, second: { word: 'petite', ipa: '[pə.tit]' } },
      { first: { word: 'grand', ipa: '[ɡʁɑ̃]' }, second: { word: 'grande', ipa: '[ɡʁɑ̃d]' } },
      {
        first: { word: 'français', ipa: '[fʁɑ̃.sɛ]' },
        second: { word: 'française', ipa: '[fʁɑ̃.sɛz]' },
      },
      { first: { word: 'vert', ipa: '[vɛʁ]' }, second: { word: 'verte', ipa: '[vɛʁt]' } },
    ],
    sentences: [
      'Un petit chat gris dort chez mes grands-parents.',
      'Le chef a un sac neuf à l’hôtel près de la mer.',
      'Ils parlent français et aiment beaucoup voyager.',
    ],
    listenExercise: [
      {
        audioWord: 'petit',
        options: ['petit', 'petite', 'pâte'],
        answerIndex: 0,
        explanation:
          'Dans « petit » [pə.ti], le -t final est muet (dans « petite » [pə.tit], on l’entend).',
      },
      {
        audioWord: 'grande',
        options: ['grand', 'grande', 'grain'],
        answerIndex: 1,
        explanation: 'Dans « grande » [ɡʁɑ̃d], le -e final fait entendre le « d ».',
      },
      {
        audioWord: 'française',
        options: ['français', 'France', 'française'],
        answerIndex: 2,
        explanation: 'Dans « française » [fʁɑ̃.sɛz], le « s » entre voyelles se prononce [z].',
      },
      {
        audioWord: 'sac',
        options: ['sac', 'sa', 'sait'],
        answerIndex: 0,
        explanation: 'Dans « sac » [sak], le -c final se prononce (règle CaReFuL).',
      },
      {
        audioWord: 'verte',
        options: ['vert', 'verte', 'verre'],
        answerIndex: 1,
        explanation: 'Dans « verte » [vɛʁt], on entend le « t » final grâce au -e.',
      },
      {
        audioWord: 'chez',
        options: ['chef', 'chaise', 'chez'],
        answerIndex: 2,
        explanation: 'Dans « chez » [ʃe], le -z final est muet.',
      },
    ],
    oddOneOutExercise: [
      {
        options: ['petit', 'grand', 'sac', 'beaucoup'],
        answerIndex: 2,
        explanation:
          '« sac » [sak] prononce sa consonne finale (-c, règle CaReFuL) ; les autres ont une lettre finale muette.',
      },
      {
        options: ['mer', 'chef', 'hôtel', 'chat'],
        answerIndex: 3,
        explanation:
          'Dans « chat » [ʃa], le -t final est muet ; mer, chef et hôtel suivent CaReFuL.',
      },
      {
        options: ['parler', 'manger', 'mer', 'aller'],
        answerIndex: 2,
        explanation:
          'Dans « mer » [mɛʁ], le -r final se prononce ; dans les infinitifs en -er, le -r est muet.',
      },
      {
        options: ['deux', 'prix', 'chez', 'neuf'],
        answerIndex: 3,
        explanation:
          'Dans « neuf » [nœf], le -f final se prononce (CaReFuL) ; -x et -z sont muets.',
      },
      {
        options: ['petite', 'grande', 'verte', 'petit'],
        answerIndex: 3,
        explanation:
          'Dans « petit » [pə.ti], le -t final est muet ; les formes féminines font entendre la consonne.',
      },
    ],
    classifyExercise: [
      {
        word: 'petit',
        highlight: { before: 'peti', focus: 't', after: '', silent: true },
        options: SILENT_OPTIONS,
        answerIndex: 1,
        explanation: 'petit [pə.ti] : le -t final est muet.',
      },
      {
        word: 'sac',
        highlight: { before: 'sa', focus: 'c', after: '' },
        options: SILENT_OPTIONS,
        answerIndex: 0,
        explanation: 'sac [sak] : le -c final se prononce (CaReFuL).',
      },
      {
        word: 'beaucoup',
        highlight: { before: 'beaucou', focus: 'p', after: '', silent: true },
        options: SILENT_OPTIONS,
        answerIndex: 1,
        explanation: 'beaucoup [bo.ku] : le -p final est muet.',
      },
      {
        word: 'parler',
        highlight: { before: 'parle', focus: 'r', after: '', silent: true },
        options: SILENT_OPTIONS,
        answerIndex: 1,
        explanation: 'parler [paʁ.le] : le -r de l’infinitif en -er est muet.',
      },
      {
        word: 'chef',
        highlight: { before: 'che', focus: 'f', after: '' },
        options: SILENT_OPTIONS,
        answerIndex: 0,
        explanation: 'chef [ʃɛf] : le -f final se prononce (CaReFuL).',
      },
      {
        word: 'grand',
        highlight: { before: 'gran', focus: 'd', after: '', silent: true },
        options: SILENT_OPTIONS,
        answerIndex: 1,
        explanation: 'grand [ɡʁɑ̃] : le -d final est muet.',
      },
      {
        word: 'hôtel',
        highlight: { before: 'hôte', focus: 'l', after: '' },
        options: SILENT_OPTIONS,
        answerIndex: 0,
        explanation: 'hôtel [o.tɛl] : le -l final se prononce (CaReFuL).',
      },
      {
        word: 'chez',
        highlight: { before: 'che', focus: 'z', after: '', silent: true },
        options: SILENT_OPTIONS,
        answerIndex: 1,
        explanation: 'chez [ʃe] : le -z final est muet.',
      },
    ],
    classifyHintKey: 'classifySilentHint',
  },
  EI_AI,
  EU_EAU,
  SHORT_WORDS,
  FINAL_E,
  S_Z,
  LETTER_G,
  LETTER_C,
];

export const phoneticsBySlug = (slug: string): PhoneticsLesson | undefined =>
  FRENCH_PHONETICS.find((lesson) => lesson.slug === slug);
