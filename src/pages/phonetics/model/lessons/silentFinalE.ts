import { example, listen, odd, pair } from '../soundExercises';
import type { ClassifyOption, PhoneticsLesson } from '../types';

const FINAL_E_OPTIONS: readonly ClassifyOption[] = [
  { kind: 'key', key: 'pronounced' },
  { kind: 'key', key: 'silent' },
];

export const SILENT_FINAL_E: PhoneticsLesson = {
  slug: 'e-final-muet',
  symbol: '-e ∅',
  title: 'Le « e » final non prononcé — mariée, célibataire',
  eyebrow: 'Lettres non prononcées · A1',
  summary: {
    sample: 'mariée, célibataire, amie, étudiante, parle, ils parlent / parlé, fermé.',
    en: 'An unaccented final -e (and verb -ent) is always silent in French, unlike accented -é [e] — and adding -e makes a silent consonant before it audible.',
    ru: 'Конечная -e без надстрочного знака (и глагольное окончание -ent) во французском всегда немая, в отличие от -é [e] — а добавление -e заставляет звучать немую согласную перед ней.',
    fr: 'Un « e » final sans accent (et la terminaison verbale -ent) est toujours muet en français, contrairement au -é [e] — et ajouter un -e rend audible la consonne muette qui le précède : mariée, célibataire, amie, étudiante, parle, ils parlent / parlé, fermé.',
    de: 'Ein -e ohne Akzent am Wortende (und die Verbendung -ent) ist im Französischen immer stumm, anders als -é [e] — und ein angehängtes -e macht einen stummen Konsonanten davor hörbar.',
    es: 'Una -e final sin acento (y la terminación verbal -ent) es siempre muda en francés, a diferencia de -é [e] — y añadir -e hace audible la consonante muda anterior.',
    pt: 'Um -e final sem acento (e a terminação verbal -ent) é sempre mudo em francês, ao contrário de -é [e] — e acrescentar -e torna audível a consoante muda anterior.',
    it: 'Una -e finale senza accento (e la desinenza verbale -ent) è sempre muta in francese, a differenza di -é [e] — e aggiungere -e rende udibile la consonante muta che la precede.',
  },
  modelWord: 'célibataire',
  spellings: ['-e → ∅', '-es → ∅', '-ent → ∅', '-é → [e]'],
  rules: [
    {
      sample:
        'marié / mariée [ma.ʁje], ami / amie [a.mi], joli / jolie [ʒɔ.li], célibataire [se.li.ba.tɛʁ].',
      en: 'An unaccented final -e is never pronounced: marié and mariée, or ami and amie, sound completely identical.',
      ru: 'Конечная -e без надстрочного знака никогда не произносится: marié и mariée или ami и amie звучат совершенно одинаково.',
      fr: 'Un « e » final sans accent ne se prononce jamais : marié / mariée [ma.ʁje], ami / amie [a.mi] et joli / jolie [ʒɔ.li] se prononcent exactement de la même façon, tout comme le -e de célibataire [se.li.ba.tɛʁ].',
      de: 'Ein -e ohne Akzent am Wortende wird nie ausgesprochen: marié und mariée sowie ami und amie klingen völlig gleich.',
      es: 'Una -e final sin acento nunca se pronuncia: marié y mariée, o ami y amie, suenan exactamente igual.',
      pt: 'Um -e final sem acento nunca se pronuncia: marié e mariée, ou ami e amie, soam exatamente da mesma forma.',
      it: 'Una -e finale senza accento non si pronuncia mai: marié e mariée, oppure ami e amie, suonano esattamente uguali.',
    },
    {
      sample:
        'parle [paʁl] ≠ parlé [paʁ.le], ferme [fɛʁm] ≠ fermé [fɛʁ.me], marche [maʁʃ] ≠ marché [maʁ.ʃe].',
      en: 'Watch the accent! Final -e without an accent is silent, while final -é is always pronounced [e].',
      ru: 'Обратите внимание на надстрочный знак! Конечная -e без него немая, а конечная -é всегда произносится как [e].',
      fr: 'Attention à l’accent ! Le -e final sans accent est muet, tandis que le -é final se prononce toujours [e] : parle [paʁl] ≠ parlé [paʁ.le], ferme [fɛʁm] ≠ fermé [fɛʁ.me], marche [maʁʃ] ≠ marché [maʁ.ʃe].',
      de: 'Achte auf den Akzent! Ein -e ohne Akzent am Wortende bleibt stumm, während ein -é am Ende immer als [e] ausgesprochen wird.',
      es: '¡Fíjate en el acento! La -e final sin acento es muda, mientras que la -é final se pronuncia siempre [e].',
      pt: 'Atenção ao acento! O -e final sem acento é mudo, enquanto o -é final se pronuncia sempre [e].',
      it: 'Attenzione all’accento! La -e finale senza accento è muta, mentre la -é finale si pronuncia sempre [e].',
    },
    {
      sample:
        'étudiant [e.ty.djɑ̃] → étudiante [e.ty.djɑ̃t], japonais [ʒa.pɔ.nɛ] → japonaise [ʒa.pɔ.nɛz], grand [ɡʁɑ̃] → grande [ɡʁɑ̃d].',
      en: 'Even though the final -e itself is silent, it unlocks the consonant right before it — that is how you hear the feminine form.',
      ru: 'Хотя сама конечная -e немая, она «открывает» стоящую прямо перед ней согласную — именно так на слух различается женский род.',
      fr: 'Même si le -e final lui-même est muet, il fait entendre la consonne placée juste avant — c’est ainsi qu’on entend le féminin : étudiant [e.ty.djɑ̃] → étudiante [e.ty.djɑ̃t], japonais [ʒa.pɔ.nɛ] → japonaise [ʒa.pɔ.nɛz], grand [ɡʁɑ̃] → grande [ɡʁɑ̃d].',
      de: 'Auch wenn das -e am Wortende selbst stumm bleibt, macht es den Konsonanten direkt davor hörbar — genau daran erkennst du die weibliche Form.',
      es: 'Aunque la -e final en sí sea muda, hace sonar la consonante que tiene justo delante — así es como se oye el femenino.',
      pt: 'Embora o -e final em si seja mudo, faz soar a consoante que está logo antes — é assim que se ouve o feminino.',
      it: 'Anche se la -e finale di per sé è muta, fa pronunciare la consonante che la precede subito — è così che si sente il femminile.',
    },
    {
      sample: 'je parle / tu parles / ils parlent [paʁl], les amies [le.za.mi].',
      en: 'Plural -es and the verb ending -ent are just as silent as -e: je parle, tu parles and ils parlent all sound the same.',
      ru: 'Окончание множественного числа -es и глагольное окончание -ent такие же немые, как и -e: je parle, tu parles и ils parlent звучат одинаково.',
      fr: 'Le -es du pluriel et la terminaison verbale -ent sont tout aussi muets que le -e : je parle / tu parles / ils parlent [paʁl], les amies [le.za.mi].',
      de: 'Die Pluralendung -es und die Verbendung -ent sind genauso stumm wie -e: je parle, tu parles und ils parlent klingen alle gleich.',
      es: 'La terminación de plural -es y la terminación verbal -ent son tan mudas como la -e: je parle, tu parles e ils parlent suenan igual.',
      pt: 'A terminação de plural -es e a terminação verbal -ent são tão mudas como o -e: je parle, tu parles e ils parlent soam exatamente igual.',
      it: 'La desinenza del plurale -es e la desinenza verbale -ent sono mute tanto quanto la -e: je parle, tu parles e ils parlent si pronunciano allo stesso modo.',
    },
  ],
  examples: [
    {
      word: 'mariée',
      highlight: { before: 'marié', focus: 'e', after: '', silent: true },
      ipa: '[ma.ʁje]',
    },
    {
      word: 'célibataire',
      highlight: { before: 'célibatair', focus: 'e', after: '', silent: true },
      ipa: '[se.li.ba.tɛʁ]',
    },
    {
      word: 'amie',
      highlight: { before: 'ami', focus: 'e', after: '', silent: true },
      ipa: '[a.mi]',
    },
    {
      word: 'jolie',
      highlight: { before: 'joli', focus: 'e', after: '', silent: true },
      ipa: '[ʒɔ.li]',
    },
    {
      word: 'étudiante',
      highlight: { before: 'étudiant', focus: 'e', after: '', silent: true },
      ipa: '[e.ty.djɑ̃t]',
    },
    {
      word: 'japonaise',
      highlight: { before: 'japonais', focus: 'e', after: '', silent: true },
      ipa: '[ʒa.pɔ.nɛz]',
    },
    {
      word: 'grande',
      highlight: { before: 'grand', focus: 'e', after: '', silent: true },
      ipa: '[ɡʁɑ̃d]',
    },
    {
      word: 'parle',
      highlight: { before: 'parl', focus: 'e', after: '', silent: true },
      ipa: '[paʁl]',
    },
    {
      word: 'ils parlent',
      highlight: { before: 'ils parl', focus: 'ent', after: '', silent: true },
      ipa: '[il.paʁl]',
    },
    example('parl', 'é', '', '[paʁ.le]'),
    example('ferm', 'é', '', '[fɛʁ.me]'),
    example('march', 'é', '', '[maʁ.ʃe]'),
  ],
  minimalPairs: [
    pair('parle', '[paʁl]', 'parlé', '[paʁ.le]'),
    pair('ferme', '[fɛʁm]', 'fermé', '[fɛʁ.me]'),
    pair('étudiant', '[e.ty.djɑ̃]', 'étudiante', '[e.ty.djɑ̃t]'),
    pair('japonais', '[ʒa.pɔ.nɛ]', 'japonaise', '[ʒa.pɔ.nɛz]'),
  ],
  sentences: [
    'Elle est mariée ou célibataire ?',
    'Mon amie japonaise est étudiante à Paris.',
    'Il parle français, il a déjà parlé avec la grande dame.',
    'La porte ferme à midi : le marché est fermé.',
  ],
  listenExercise: [
    listen(['parle', 'parlé', 'part'], 0, { kind: 'silent', letters: 'e', ipa: '[paʁl]' }),
    listen(['ferme', 'fermé', 'frère'], 1, {
      kind: 'sound',
      letters: 'é',
      sound: '[e]',
      ipa: '[fɛʁ.me]',
    }),
    listen(['marche', 'mardi', 'marché'], 2, {
      kind: 'sound',
      letters: 'é',
      sound: '[e]',
      ipa: '[maʁ.ʃe]',
    }),
    listen(['étudiant', 'étudiante', 'enfant'], 1, {
      kind: 'silent',
      letters: 'e',
      ipa: '[e.ty.djɑ̃t]',
    }),
    listen(['japonais', 'jardin', 'japonaise'], 2, {
      kind: 'silent',
      letters: 'e',
      ipa: '[ʒa.pɔ.nɛz]',
    }),
    listen(['chante', 'chanté', 'chambre'], 0, { kind: 'silent', letters: 'e', ipa: '[ʃɑ̃t]' }),
  ],
  oddOneOutExercise: [
    odd(['mariée', 'amie', 'jolie', 'parlé'], 3, {
      kind: 'odd',
      sound: '[e]',
      other: '∅ (-e)',
      ipa: '[paʁ.le]',
    }),
    odd(['parle', 'ferme', 'marché', 'chante'], 2, {
      kind: 'odd',
      sound: '[e]',
      other: '∅ (-e)',
      ipa: '[maʁ.ʃe]',
    }),
    odd(['célibataire', 'parlé', 'fermé', 'chanté'], 0, {
      kind: 'silent',
      letters: 'e',
      ipa: '[se.li.ba.tɛʁ]',
    }),
    odd(['étudiante', 'fermé', 'japonaise', 'grande'], 1, {
      kind: 'sound',
      letters: 'é',
      sound: '[e]',
      ipa: '[fɛʁ.me]',
    }),
    odd(['parle', 'ils parlent', 'chanté', 'chante'], 2, {
      kind: 'sound',
      letters: 'é',
      sound: '[e]',
      ipa: '[ʃɑ̃.te]',
    }),
  ],
  classifyExercise: [
    {
      word: 'mariée',
      highlight: { before: 'marié', focus: 'e', after: '', silent: true },
      options: FINAL_E_OPTIONS,
      answerIndex: 1,
      explanation: { kind: 'silent', letters: 'e', ipa: '[ma.ʁje]' },
    },
    {
      word: 'parlé',
      highlight: { before: 'parl', focus: 'é', after: '' },
      options: FINAL_E_OPTIONS,
      answerIndex: 0,
      explanation: { kind: 'sound', letters: 'é', sound: '[e]', ipa: '[paʁ.le]' },
    },
    {
      word: 'célibataire',
      highlight: { before: 'célibatair', focus: 'e', after: '', silent: true },
      options: FINAL_E_OPTIONS,
      answerIndex: 1,
      explanation: { kind: 'silent', letters: 'e', ipa: '[se.li.ba.tɛʁ]' },
    },
    {
      word: 'fermé',
      highlight: { before: 'ferm', focus: 'é', after: '' },
      options: FINAL_E_OPTIONS,
      answerIndex: 0,
      explanation: { kind: 'sound', letters: 'é', sound: '[e]', ipa: '[fɛʁ.me]' },
    },
    {
      word: 'étudiante',
      highlight: { before: 'étudiant', focus: 'e', after: '', silent: true },
      options: FINAL_E_OPTIONS,
      answerIndex: 1,
      explanation: { kind: 'silent', letters: 'e', ipa: '[e.ty.djɑ̃t]' },
    },
    {
      word: 'marché',
      highlight: { before: 'march', focus: 'é', after: '' },
      options: FINAL_E_OPTIONS,
      answerIndex: 0,
      explanation: { kind: 'sound', letters: 'é', sound: '[e]', ipa: '[maʁ.ʃe]' },
    },
    {
      word: 'ils parlent',
      highlight: { before: 'ils parl', focus: 'ent', after: '', silent: true },
      options: FINAL_E_OPTIONS,
      answerIndex: 1,
      explanation: { kind: 'silent', letters: 'ent', ipa: '[il.paʁl]' },
    },
    {
      word: 'chanté',
      highlight: { before: 'chant', focus: 'é', after: '' },
      options: FINAL_E_OPTIONS,
      answerIndex: 0,
      explanation: { kind: 'sound', letters: 'é', sound: '[e]', ipa: '[ʃɑ̃.te]' },
    },
  ],
  classifyHintKey: 'classifySilentHint',
};
