import { INTRODUCE_YOURSELF_PATH } from '@/shared/config';

import type { EverydayLesson } from './types';

export const INTRODUCE_YOURSELF_LESSON: EverydayLesson = {
  id: 'introduce-yourself',
  path: INTRODUCE_YOURSELF_PATH,
  eyebrow: 'Grand débutant · A0',
  title: 'Se présenter et parler de soi',
  cardSummary:
    'Dire son prénom, son âge, son pays, sa ville, ses langues, son métier et ce qu’on aime, avec six dialogues très simples.',
  intro:
    'Les premières phrases indispensables pour vous présenter simplement : nom, âge, pays, ville, langue, métier et goûts.',
  dialoguesTitle: 'Six dialogues pour s’entraîner',
  words: [
    {
      word: 'Je m’appelle…',
      meaning: 'Pour dire son prénom ou son nom.',
      translations: {
        en: 'My name is…',
        ru: 'Меня зовут…',
        de: 'Ich heiße…',
        es: 'Me llamo…',
        pt: 'Chamo-me…',
        it: 'Mi chiamo…',
      },
    },
    {
      word: 'Le prénom / le nom',
      meaning: 'Ex. : Marie (prénom), Martin (nom de famille).',
      translations: {
        en: 'First name / last name',
        ru: 'Имя / фамилия',
        de: 'Vorname / Nachname',
        es: 'Nombre / apellido',
        pt: 'Nome próprio / apelido',
        it: 'Nome / cognome',
      },
    },
    {
      word: 'J’ai … ans',
      meaning: 'Pour dire son âge (avec le verbe « avoir », jamais « être »).',
      translations: {
        en: 'I am … years old',
        ru: 'Мне … лет',
        de: 'Ich bin … Jahre alt',
        es: 'Tengo … años',
        pt: 'Tenho … anos',
        it: 'Ho … anni',
      },
    },
    {
      word: 'Je suis…',
      meaning: 'Pour dire sa nationalité ou sa profession.',
      translations: {
        en: 'I am…',
        ru: 'Я…',
        de: 'Ich bin…',
        es: 'Soy…',
        pt: 'Sou…',
        it: 'Sono…',
      },
    },
    {
      word: 'J’habite à…',
      meaning: 'Pour dire la ville où l’on vit (ex. : J’habite à Paris).',
      translations: {
        en: 'I live in…',
        ru: 'Я живу в…',
        de: 'Ich wohne in…',
        es: 'Vivo en…',
        pt: 'Moro em…',
        it: 'Abito a…',
      },
    },
    {
      word: 'Je viens de…',
      meaning: 'Pour dire son pays ou sa ville d’origine.',
      translations: {
        en: 'I come from…',
        ru: 'Я из… / я родом из…',
        de: 'Ich komme aus…',
        es: 'Vengo de… / soy de…',
        pt: 'Venho de… / sou de…',
        it: 'Vengo da…',
      },
    },
    {
      word: 'Le pays / la ville',
      meaning: 'Ex. : la France (un pays), Lyon (une ville).',
      translations: {
        en: 'Country / city',
        ru: 'Страна / город',
        de: 'Land / Stadt',
        es: 'País / ciudad',
        pt: 'País / cidade',
        it: 'Paese / città',
      },
    },
    {
      word: 'La nationalité',
      meaning: 'Ex. : français / française, espagnol / espagnole.',
      translations: {
        en: 'Nationality',
        ru: 'Национальность / гражданство',
        de: 'Nationalität / Staatsangehörigkeit',
        es: 'Nacionalidad',
        pt: 'Nacionalidade',
        it: 'Nazionalità',
      },
    },
    {
      word: 'Je parle…',
      meaning: 'Pour dire les langues que l’on connaît.',
      translations: {
        en: 'I speak…',
        ru: 'Я говорю на…',
        de: 'Ich spreche…',
        es: 'Hablo…',
        pt: 'Falo…',
        it: 'Parlo…',
      },
    },
    {
      word: 'Un peu / très bien',
      meaning: 'Pour préciser son niveau dans une langue.',
      translations: {
        en: 'A little / very well',
        ru: 'Немного / очень хорошо',
        de: 'Ein bisschen / sehr gut',
        es: 'Un poco / muy bien',
        pt: 'Um pouco / muito bem',
        it: 'Un po’ / molto bene',
      },
    },
    {
      word: 'Le métier / la profession',
      meaning: 'Le travail que l’on fait (professeur, ingénieur, médecin…).',
      translations: {
        en: 'Job / profession',
        ru: 'Профессия / работа',
        de: 'Beruf',
        es: 'Oficio / profesión',
        pt: 'Profissão / emprego',
        it: 'Mestiere / professione',
      },
    },
    {
      word: 'Étudiant / étudiante',
      meaning: 'Une personne qui fait des études à l’université ou dans une école.',
      translations: {
        en: 'Student (m / f)',
        ru: 'Студент / студентка',
        de: 'Student / Studentin',
        es: 'Estudiante (m / f)',
        pt: 'Estudante (m / f)',
        it: 'Studente / studentessa',
      },
    },
    {
      word: 'J’aime… / J’adore…',
      meaning: 'Pour parler de ce que l’on apprécie.',
      translations: {
        en: 'I like… / I love…',
        ru: 'Мне нравится… / я обожаю…',
        de: 'Ich mag… / ich liebe…',
        es: 'Me gusta… / me encanta…',
        pt: 'Gosto de… / adoro…',
        it: 'Mi piace… / adoro…',
      },
    },
    {
      word: 'Je n’aime pas…',
      meaning: 'Pour dire ce que l’on n’apprécie pas.',
      translations: {
        en: 'I don’t like…',
        ru: 'Мне не нравится…',
        de: 'Ich mag … nicht',
        es: 'No me gusta…',
        pt: 'Não gosto de…',
        it: 'Non mi piace…',
      },
    },
    {
      word: 'Le sport / la musique',
      meaning: 'Deux loisirs courants pour parler de soi.',
      translations: {
        en: 'Sport / music',
        ru: 'Спорт / музыка',
        de: 'Sport / Musik',
        es: 'Deporte / música',
        pt: 'Desporto / música',
        it: 'Sport / musica',
      },
    },
    {
      word: 'Les voyages / le cinéma',
      meaning: 'D’autres loisirs fréquents quand on se présente.',
      translations: {
        en: 'Travel / cinema',
        ru: 'Путешествия / кино',
        de: 'Reisen / Kino',
        es: 'Viajes / cine',
        pt: 'Viagens / cinema',
        it: 'Viaggi / cinema',
      },
    },
    {
      word: 'Enchanté / enchantée',
      meaning: 'Ravi(e) de faire votre connaissance, quand on rencontre quelqu’un.',
      translations: {
        en: 'Nice to meet you (m / f)',
        ru: 'Очень приятно (м / ж)',
        de: 'Sehr erfreut / freut mich (m / w)',
        es: 'Encantado / encantada',
        pt: 'Muito prazer (m / f)',
        it: 'Piacere (m / f)',
      },
    },
    {
      word: 'Et toi ? / Et vous ?',
      meaning: 'Pour renvoyer la question à son interlocuteur.',
      translations: {
        en: 'And you? (informal / formal)',
        ru: 'А ты? / А вы?',
        de: 'Und du? / Und Sie?',
        es: '¿Y tú? / ¿Y usted?',
        pt: 'E tu? / E você? (informal / formal)',
        it: 'E tu? / E Lei?',
      },
    },
  ],
  phrases: [
    {
      title: 'Dire qui on est',
      phrases: [
        'Bonjour, je m’appelle Alex.',
        'Comment tu t’appelles ? / Comment vous appelez-vous ?',
        'Enchanté ! / Enchantée !',
        'J’ai vingt-cinq ans.',
        'Tu as quel âge ? / Quel âge avez-vous ?',
      ],
    },
    {
      title: 'Origine, ville et langues',
      phrases: [
        'Je viens de France / d’Espagne / de Russie.',
        'J’habite à Paris.',
        'Tu habites où ? / Vous habitez où ?',
        'Je parle anglais et un peu français.',
        'J’apprends le français.',
      ],
    },
    {
      title: 'Métier et goûts',
      phrases: [
        'Je suis étudiant. / Je suis étudiante.',
        'Je travaille dans l’informatique.',
        'J’aime la musique et les voyages.',
        'J’adore le cinéma et le sport.',
        'Je n’aime pas le froid.',
      ],
    },
  ],
  dialogues: [
    {
      title: 'Premier cours de français',
      turns: [
        { who: 'Léa', text: 'Bonjour ! Je m’appelle Léa. Et toi ?' },
        { who: 'Sam', text: 'Bonjour ! Je m’appelle Sam. Enchanté !' },
        { who: 'Léa', text: 'Enchantée ! Tu viens d’où ?' },
        { who: 'Sam', text: 'Je viens du Canada. Et toi ?' },
        { who: 'Léa', text: 'Je suis française. J’habite à Lyon.' },
      ],
    },
    {
      title: 'Dire son âge et sa ville',
      turns: [
        { who: 'Anna', text: 'Salut ! Tu habites à Paris ?' },
        { who: 'Léo', text: 'Oui, j’habite à Paris. Et toi ?' },
        { who: 'Anna', text: 'Moi, j’habite à Marseille.' },
        { who: 'Léo', text: 'Tu as quel âge ?' },
        { who: 'Anna', text: 'J’ai vingt-quatre ans. Et toi ?' },
        { who: 'Léo', text: 'J’ai vingt-huit ans.' },
      ],
    },
    {
      title: 'Parler des langues',
      turns: [
        { who: 'Marc', text: 'Tu parles français ?' },
        { who: 'Elena', text: 'Oui, un peu ! J’apprends le français.' },
        { who: 'Marc', text: 'Tu parles quelles langues ?' },
        { who: 'Elena', text: 'Je parle anglais et espagnol. Et toi ?' },
        { who: 'Marc', text: 'Je parle français et un peu italien.' },
      ],
    },
    {
      title: 'Parler de son métier',
      turns: [
        { who: 'Claire', text: 'Bonjour ! Vous travaillez ici ?' },
        { who: 'Paul', text: 'Oui, je suis professeur. Et vous ?' },
        { who: 'Claire', text: 'Moi, je suis étudiante.' },
        { who: 'Paul', text: 'Vous étudiez quoi ?' },
        { who: 'Claire', text: 'J’étudie l’architecture.' },
      ],
    },
    {
      title: 'Parler de ses goûts',
      turns: [
        { who: 'Tom', text: 'Qu’est-ce que tu aimes faire ?' },
        { who: 'Maya', text: 'J’aime la musique et le sport. Et toi ?' },
        { who: 'Tom', text: 'J’adore le cinéma et les voyages.' },
        { who: 'Maya', text: 'Tu aimes cuisiner ?' },
        { who: 'Tom', text: 'Non, je n’aime pas cuisiner !' },
      ],
    },
    {
      title: 'Rencontre formelle',
      turns: [
        { who: 'Nina', text: 'Bonjour ! Je m’appelle Nina. Enchantée !' },
        { who: 'Hugo', text: 'Bonjour Nina, je m’appelle Hugo. Enchanté !' },
        { who: 'Nina', text: 'Vous venez d’où ?' },
        { who: 'Hugo', text: 'Je viens de Belgique, mais j’habite à Paris.' },
        { who: 'Nina', text: 'Et vous parlez très bien français !' },
        { who: 'Hugo', text: 'Merci ! C’est ma langue maternelle.' },
      ],
    },
  ],
  gapDialogues: [
    {
      title: 'Faire connaissance',
      wordBank: ['m’appelle', 'Enchanté', 'viens', 'habite', 'Et toi'],
      turns: [
        {
          who: 'Léa',
          segments: ['Bonjour ! Je ', ' Léa. ', ' ?'],
          answers: ['m’appelle', 'Et toi'],
        },
        { who: 'Sam', segments: ['Moi, c’est Sam. ', ' !'], answers: ['Enchanté'] },
        { who: 'Léa', segments: ['Tu viens d’où ?'], answers: [] },
        {
          who: 'Sam',
          segments: ['Je ', ' du Canada, mais j’', ' à Paris.'],
          answers: ['viens', 'habite'],
        },
      ],
    },
    {
      title: 'Âge, langues et métier',
      wordBank: ['ans', 'suis', 'parle', 'un peu'],
      turns: [
        { who: 'Marc', segments: ['Tu as quel âge ?'], answers: [] },
        { who: 'Elena', segments: ['J’ai vingt-cinq ', '.'], answers: ['ans'] },
        { who: 'Marc', segments: ['Tu fais quoi dans la vie ?'], answers: [] },
        {
          who: 'Elena',
          segments: ['Je ', ' étudiante. Je ', ' anglais et ', ' français.'],
          answers: ['suis', 'parle', 'un peu'],
        },
      ],
    },
    {
      title: 'Ce que j’aime',
      wordBank: ['aime', 'musique', 'adore', 'voyages', 'n’aime pas'],
      turns: [
        { who: 'Tom', segments: ['Qu’est-ce que tu aimes ?'], answers: [] },
        {
          who: 'Maya',
          segments: ['J’', ' la ', ' et le sport. Et toi ?'],
          answers: ['aime', 'musique'],
        },
        {
          who: 'Tom',
          segments: ['J’', ' les ', ' et le cinéma !'],
          answers: ['adore', 'voyages'],
        },
        { who: 'Maya', segments: ['Moi, je ', ' le froid.'], answers: ['n’aime pas'] },
      ],
    },
  ],
};
