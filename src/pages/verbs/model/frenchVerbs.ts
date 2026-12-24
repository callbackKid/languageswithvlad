import type { Form } from '@/entities/verb';

export type MatchPair = {
  pronoun: string;
  form: string;
};

export type SpotErrorItem = {
  items: readonly [string, string, string, string];
  wrongIndex: 0 | 1 | 2 | 3;
  correction: string;
};

export type ChoosePhraseItem = {
  before: string;
  after: string;
  options: readonly [string, string, string];
  answer: string;
};

export type FillGapItem = {
  before: string;
  after: string;
  answer: string;
};

export type FillDialogueTurn = {
  who: string;
  // segments.length === answers.length + 1
  segments: string[];
  answers: string[];
};

export type FillTextExerciseData = {
  title: string;
  turns: FillDialogueTurn[];
};

export type VerbLesson = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  modelInfinitive: string;
  present: Form[];
  notes: string[];
  groupRules?: {
    title: string;
    points: string[];
    commonVerbs: string[];
  };
  matchPairs: MatchPair[];
  spotError: SpotErrorItem[];
  chooseInPhrase: ChoosePhraseItem[];
  fillGaps: FillGapItem[];
  fillText: FillTextExerciseData;
};

const PRONOUNS = ['je', 'tu', 'il/elle/on', 'nous', 'vous', 'ils/elles'] as const;
const ELIDED_PRONOUNS = ['j’', 'tu', 'il/elle/on', 'nous', 'vous', 'ils/elles'] as const;

const presentForms = (
  values: readonly [string, string, string, string, string, string],
  elideJe = false
): Form[] => {
  const pronouns = elideJe ? ELIDED_PRONOUNS : PRONOUNS;

  return pronouns.map((pronoun, index) => ({ p: pronoun, f: values[index] ?? '' }));
};

const pairsFrom = (
  values: readonly [string, string, string, string, string, string],
  elideJe = false
): MatchPair[] => {
  const pronouns = elideJe
    ? (['j’', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles'] as const)
    : (['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles'] as const);

  return pronouns.map((pronoun, index) => ({ pronoun, form: values[index] ?? '' }));
};

export const FRENCH_VERBS: VerbLesson[] = [
  {
    slug: 'aller',
    title: 'aller',
    eyebrow: 'Présent · verbe irrégulier',
    summary: 'Se déplacer, demander des nouvelles et former le futur proche.',
    modelInfinitive: 'aller',
    present: presentForms(['vais', 'vas', 'va', 'allons', 'allez', 'vont']),
    notes: [
      'Malgré sa terminaison en -er, aller est irrégulier : je vais, tu vas, il va, ils vont.',
      'Nous allons et vous allez gardent le radical all-.',
      'Aller + infinitif forme le futur proche : je vais partir, nous allons manger.',
    ],
    matchPairs: pairsFrom(['vais', 'vas', 'va', 'allons', 'allez', 'vont']),
    spotError: [
      {
        items: ['je vais', 'tu vas', 'il va', 'ils allent'],
        wrongIndex: 3,
        correction: 'ils vont',
      },
      {
        items: ['vous allez', 'je alle', 'nous allons', 'elle va'],
        wrongIndex: 1,
        correction: 'je vais',
      },
      {
        items: ['on va', 'ils vont', 'tu vais', 'vous allez'],
        wrongIndex: 2,
        correction: 'tu vas',
      },
      {
        items: ['nous vons', 'je vais', 'elles vont', 'tu vas'],
        wrongIndex: 0,
        correction: 'nous allons',
      },
    ],
    chooseInPhrase: [
      {
        before: 'Je ',
        after: ' au travail à pied.',
        options: ['vais', 'vas', 'va'],
        answer: 'vais',
      },
      {
        before: 'Comment ',
        after: '-vous aujourd’hui ?',
        options: ['allons', 'allez', 'vont'],
        answer: 'allez',
      },
      {
        before: 'Nous ',
        after: ' au cinéma ce soir.',
        options: ['allons', 'allez', 'vont'],
        answer: 'allons',
      },
      { before: 'Tu ', after: ' bien ?', options: ['vais', 'vas', 'va'], answer: 'vas' },
      {
        before: 'Ils ',
        after: ' à Lyon en train.',
        options: ['va', 'allez', 'vont'],
        answer: 'vont',
      },
      {
        before: 'Elle ',
        after: ' à la boulangerie.',
        options: ['vais', 'vas', 'va'],
        answer: 'va',
      },
    ],
    fillGaps: [
      { before: 'Je ', after: ' au marché tous les samedis.', answer: 'vais' },
      { before: 'Tu ', after: ' à la piscine ce soir ?', answer: 'vas' },
      { before: 'On ', after: ' prendre un café ensemble.', answer: 'va' },
      { before: 'Nous ', after: ' souvent à la campagne.', answer: 'allons' },
      { before: 'Vous ', after: ' en France cet été ?', answer: 'allez' },
      { before: 'Elles ', after: ' au restaurant avec des amis.', answer: 'vont' },
    ],
    fillText: {
      title: 'Les projets du week-end',
      turns: [
        { who: 'Clara', segments: ['Salut Paul ! Tu ', ' bien ?'], answers: ['vas'] },
        {
          who: 'Paul',
          segments: ['Oui, ça ', ' très bien, merci ! Ce soir, je ', ' au théâtre avec Claire.'],
          answers: ['va', 'vais'],
        },
        {
          who: 'Clara',
          segments: ['Génial ! Vous ', ' voir quelle pièce ?'],
          answers: ['allez'],
        },
        {
          who: 'Paul',
          segments: [
            'On ',
            ' voir une comédie dans le centre. Et vous, où ',
            '-vous ce week-end, Marc et toi ?',
          ],
          answers: ['va', 'allez'],
        },
        {
          who: 'Clara',
          segments: ['Nous ', ' dîner chez mes parents à la campagne.'],
          answers: ['allons'],
        },
        {
          who: 'Paul',
          segments: ['Super ! Et tes frères, ils ', ' bien ?'],
          answers: ['vont'],
        },
        {
          who: 'Clara',
          segments: ['Oui, ils ', ' très bien, ils arrivent samedi matin !'],
          answers: ['vont'],
        },
      ],
    },
  },
  {
    slug: 'faire',
    title: 'faire',
    eyebrow: 'Présent · verbe irrégulier',
    summary: 'Agir, parler de la météo, du sport et des activités du quotidien.',
    modelInfinitive: 'faire',
    present: presentForms(['fais', 'fais', 'fait', 'faisons', 'faites', 'font']),
    notes: [
      'Attention à « vous faites » (jamais *vous faisez) et « ils font ».',
      'Dans « nous faisons », « ai » se prononce comme un « e » muet [ə].',
      'Sert pour la météo (il fait beau, il fait froid) et les activités (faire du sport, faire les courses).',
    ],
    matchPairs: pairsFrom(['fais', 'fais', 'fait', 'faisons', 'faites', 'font']),
    spotError: [
      {
        items: ['je fais', 'vous faisez', 'nous faisons', 'ils font'],
        wrongIndex: 1,
        correction: 'vous faites',
      },
      {
        items: ['tu fais', 'il fait', 'elles faisent', 'vous faites'],
        wrongIndex: 2,
        correction: 'elles font',
      },
      {
        items: ['nous faisons', 'on fait', 'je fait', 'ils font'],
        wrongIndex: 2,
        correction: 'je fais',
      },
      {
        items: ['tu fait', 'vous faites', 'je fais', 'nous faisons'],
        wrongIndex: 0,
        correction: 'tu fais',
      },
    ],
    chooseInPhrase: [
      {
        before: 'Qu’est-ce que vous ',
        after: ' ce week-end ?',
        options: ['faisons', 'faites', 'font'],
        answer: 'faites',
      },
      {
        before: 'Il ',
        after: ' très beau aujourd’hui.',
        options: ['fais', 'fait', 'font'],
        answer: 'fait',
      },
      {
        before: 'Je ',
        after: ' du sport deux fois par semaine.',
        options: ['fais', 'fait', 'font'],
        answer: 'fais',
      },
      {
        before: 'Nous ',
        after: ' les courses ensemble.',
        options: ['faisons', 'faites', 'font'],
        answer: 'faisons',
      },
      {
        before: 'Ils ',
        after: ' un gâteau au chocolat.',
        options: ['fait', 'faites', 'font'],
        answer: 'font',
      },
      {
        before: 'Tu ',
        after: ' attention en traversant ?',
        options: ['fais', 'fait', 'faites'],
        answer: 'fais',
      },
    ],
    fillGaps: [
      { before: 'Je ', after: ' la cuisine tous les soirs.', answer: 'fais' },
      { before: 'Tu ', after: ' du yoga le matin ?', answer: 'fais' },
      { before: 'Il ', after: ' froid dehors en janvier.', answer: 'fait' },
      { before: 'Nous ', after: ' une promenade dans le parc.', answer: 'faisons' },
      { before: 'Vous ', after: ' toujours de bons choix.', answer: 'faites' },
      { before: 'Les enfants ', after: ' leurs devoirs après l’école.', answer: 'font' },
    ],
    fillText: {
      title: 'Un dimanche en famille',
      turns: [
        {
          who: 'Léa',
          segments: ['Salut Hugo ! Qu’est-ce que tu ', ' ce week-end ?'],
          answers: ['fais'],
        },
        {
          who: 'Hugo',
          segments: ['Samedi matin, je ', ' les courses au marché, puis je ', ' un peu de sport.'],
          answers: ['fais', 'fais'],
        },
        {
          who: 'Léa',
          segments: ['C’est chouette ! Et dimanche, qu’est-ce que vous ', ' en famille ?'],
          answers: ['faites'],
        },
        {
          who: 'Hugo',
          segments: ['S’il ', ' beau, nous ', ' un pique-nique dans le parc.'],
          answers: ['fait', 'faisons'],
        },
        {
          who: 'Léa',
          segments: ['Bonne idée ! Et les enfants, qu’est-ce qu’ils ', ' pendant ce temps ?'],
          answers: ['font'],
        },
        {
          who: 'Hugo',
          segments: [
            'Ils ',
            ' du foot sur la pelouse, et ma sœur ',
            ' un grand gâteau au chocolat !',
          ],
          answers: ['font', 'fait'],
        },
      ],
    },
  },
  {
    slug: 'avoir',
    title: 'avoir',
    eyebrow: 'Présent · auxiliaire',
    summary: 'Posséder, donner son âge et exprimer des sensations (faim, froid, besoin).',
    modelInfinitive: 'avoir',
    present: presentForms(['ai', 'as', 'a', 'avons', 'avez', 'ont'], true),
    notes: [
      '« Je » s’élide devant une voyelle : j’ai.',
      'Beaucoup d’états utilisent avoir : avoir faim, avoir soif, avoir chaud, avoir froid, avoir peur, avoir besoin de.',
      'Pour l’âge, on utilise toujours avoir : j’ai trente ans.',
    ],
    matchPairs: pairsFrom(['ai', 'as', 'a', 'avons', 'avez', 'ont'], true),
    spotError: [
      {
        items: ['j’ai', 'tu as', 'il a', 'ils avont'],
        wrongIndex: 3,
        correction: 'ils ont',
      },
      {
        items: ['nous avons', 'vous avez', 'je as', 'elle a'],
        wrongIndex: 2,
        correction: 'j’ai',
      },
      {
        items: ['tu a', 'ils ont', 'nous avons', 'j’ai'],
        wrongIndex: 0,
        correction: 'tu as',
      },
      {
        items: ['vous ont', 'on a', 'tu as', 'nous avons'],
        wrongIndex: 0,
        correction: 'vous avez',
      },
    ],
    chooseInPhrase: [
      {
        before: 'J’',
        after: ' deux frères et une sœur.',
        options: ['ai', 'as', 'a'],
        answer: 'ai',
      },
      {
        before: 'Nous ',
        after: ' un petit jardin.',
        options: ['avons', 'avez', 'ont'],
        answer: 'avons',
      },
      { before: 'Il ', after: ' 25 ans.', options: ['ai', 'as', 'a'], answer: 'a' },
      {
        before: 'Vous ',
        after: ' de la chance !',
        options: ['avons', 'avez', 'ont'],
        answer: 'avez',
      },
      { before: 'Tu ', after: ' froid ?', options: ['ai', 'as', 'a'], answer: 'as' },
      {
        before: 'Ils ',
        after: ' une réunion à midi.',
        options: ['a', 'avez', 'ont'],
        answer: 'ont',
      },
    ],
    fillGaps: [
      { before: 'J’', after: ' une bonne idée !', answer: 'ai' },
      { before: 'Tu ', after: ' le temps ce soir ?', answer: 'as' },
      { before: 'Elle ', after: ' un chat noir.', answer: 'a' },
      { before: 'Nous ', after: ' besoin d’aide.', answer: 'avons' },
      { before: 'Vous ', after: ' des enfants ?', answer: 'avez' },
      { before: 'Ils ', after: ' beaucoup de travail aujourd’hui.', answer: 'ont' },
    ],
    fillText: {
      title: 'Au bistrot',
      turns: [
        {
          who: 'Camille',
          segments: ['Bonjour monsieur ! Vous ', ' une table pour deux ?'],
          answers: ['avez'],
        },
        {
          who: 'Serveur',
          segments: ['Bonjour ! Oui, nous ', ' une belle table libre près de la fenêtre.'],
          answers: ['avons'],
        },
        {
          who: 'Camille',
          segments: ['Merci beaucoup ! Lucas, tu ', ' faim ?'],
          answers: ['as'],
        },
        {
          who: 'Lucas',
          segments: ['Oh oui, j’', ' très faim et j’', ' soif aussi !'],
          answers: ['ai', 'ai'],
        },
        {
          who: 'Camille',
          segments: ['Regarde la carte : ils ', ' de la soupe à l’oignon et des tartes salées.'],
          answers: ['ont'],
        },
        {
          who: 'Serveur',
          segments: ['Voilà une carafe d’eau. Est-ce que vous ', ' déjà choisi ?'],
          answers: ['avez'],
        },
        {
          who: 'Camille',
          segments: [
            'Pas encore tout à fait, mais mon ami ',
            ' déjà très envie de la quiche du jour !',
          ],
          answers: ['a'],
        },
      ],
    },
  },
  {
    slug: 'etre',
    title: 'être',
    eyebrow: 'Présent · auxiliaire',
    summary: 'Décrire, donner sa profession ou sa nationalité et situer dans l’espace.',
    modelInfinitive: 'être',
    present: presentForms(['suis', 'es', 'est', 'sommes', 'êtes', 'sont']),
    notes: [
      'Ne confondez pas « tu es » et « il/elle est » (même prononciation, orthographe différente).',
      'Attention à l’accent circonflexe dans « vous êtes » et à la liaison : vous êtes [vu.zɛt].',
      'Pour la profession, pas d’article après être : je suis professeur.',
    ],
    matchPairs: pairsFrom(['suis', 'es', 'est', 'sommes', 'êtes', 'sont']),
    spotError: [
      {
        items: ['je suis', 'tu est', 'nous sommes', 'ils sont'],
        wrongIndex: 1,
        correction: 'tu es',
      },
      {
        items: ['vous êtes', 'elle est', 'nous sont', 'je suis'],
        wrongIndex: 2,
        correction: 'nous sommes',
      },
      {
        items: ['ils sont', 'tu es', 'vous sommes', 'on est'],
        wrongIndex: 2,
        correction: 'vous êtes',
      },
      {
        items: ['je es', 'elles sont', 'vous êtes', 'il est'],
        wrongIndex: 0,
        correction: 'je suis',
      },
    ],
    chooseInPhrase: [
      {
        before: 'Je ',
        after: ' à la maison ce soir.',
        options: ['suis', 'es', 'est'],
        answer: 'suis',
      },
      {
        before: 'Nous ',
        after: ' en retard.',
        options: ['sommes', 'êtes', 'sont'],
        answer: 'sommes',
      },
      { before: 'Tu ', after: ' libre demain ?', options: ['suis', 'es', 'est'], answer: 'es' },
      { before: 'Vous ', after: ' prêts ?', options: ['sommes', 'êtes', 'sont'], answer: 'êtes' },
      { before: 'Elle ', after: ' polonaise.', options: ['suis', 'es', 'est'], answer: 'est' },
      {
        before: 'Ils ne ',
        after: ' pas fatigués.',
        options: ['est', 'êtes', 'sont'],
        answer: 'sont',
      },
    ],
    fillGaps: [
      { before: 'Je ', after: ' content de te voir.', answer: 'suis' },
      { before: 'Tu ', after: ' d’ici ?', answer: 'es' },
      { before: 'C’', after: ' facile !', answer: 'est' },
      { before: 'Nous ', after: ' au bureau jusqu’à 18 heures.', answer: 'sommes' },
      { before: 'Vous ', after: ' étudiant ?', answer: 'êtes' },
      { before: 'Elles ', after: ' en vacances en Italie.', answer: 'sont' },
    ],
    fillText: {
      title: 'Organiser un dîner',
      turns: [
        {
          who: 'Emma',
          segments: ['Allô Laure ? Tu ', ' libre demain soir pour dîner ?'],
          answers: ['es'],
        },
        {
          who: 'Laure',
          segments: [
            'Oh, je ',
            ' désolée, je ne ',
            ' pas disponible demain. Jeudi, c’',
            ' possible pour toi ?',
          ],
          answers: ['suis', 'suis', 'est'],
        },
        {
          who: 'Emma',
          segments: ['Oui, jeudi c’est parfait ! Avec Julien, vous ', ' dans le centre-ville ?'],
          answers: ['êtes'],
        },
        {
          who: 'Laure',
          segments: ['Oui, nous ', ' au bureau près de la gare jusqu’à 19 heures.'],
          answers: ['sommes'],
        },
        {
          who: 'Emma',
          segments: ['Super ! Mes cousins ', ' aussi à Paris cette semaine, je les invite ?'],
          answers: ['sont'],
        },
        {
          who: 'Laure',
          segments: ['Avec plaisir, je ', ' ravie de les revoir !'],
          answers: ['suis'],
        },
      ],
    },
  },
  {
    slug: 'vouloir',
    title: 'vouloir',
    eyebrow: 'Présent · verbe irrégulier',
    summary: 'Exprimer un souhait, un désir ou une intention.',
    modelInfinitive: 'vouloir',
    present: presentForms(['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent']),
    notes: [
      'Je veux et tu veux se terminent par -x (pas -s).',
      'Trois radicaux au présent : veu- (singulier), voul- (nous/vous), veul- (ils/elles).',
      'Suivi directement d’un infinitif : je veux apprendre le français.',
    ],
    matchPairs: pairsFrom(['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent']),
    spotError: [
      {
        items: ['je veux', 'tu veux', 'ils voulent', 'nous voulons'],
        wrongIndex: 2,
        correction: 'ils veulent',
      },
      {
        items: ['vous voulez', 'je veus', 'il veut', 'elles veulent'],
        wrongIndex: 1,
        correction: 'je veux',
      },
      {
        items: ['nous veulons', 'tu veux', 'vous voulez', 'on veut'],
        wrongIndex: 0,
        correction: 'nous voulons',
      },
      {
        items: ['il veux', 'je veux', 'nous voulons', 'ils veulent'],
        wrongIndex: 0,
        correction: 'il veut',
      },
    ],
    chooseInPhrase: [
      {
        before: 'Tu ',
        after: ' un thé ou un café ?',
        options: ['veux', 'veut', 'voulez'],
        answer: 'veux',
      },
      {
        before: 'Nous ',
        after: ' visiter Paris au printemps.',
        options: ['voulons', 'voulez', 'veulent'],
        answer: 'voulons',
      },
      {
        before: 'Elle ',
        after: ' changer de travail.',
        options: ['veux', 'veut', 'veulent'],
        answer: 'veut',
      },
      {
        before: 'Vous ',
        after: ' venir avec nous ?',
        options: ['voulons', 'voulez', 'veulent'],
        answer: 'voulez',
      },
      {
        before: 'Je ',
        after: ' lire ce roman en français.',
        options: ['veux', 'veut', 'voulons'],
        answer: 'veux',
      },
      {
        before: 'Ils ',
        after: ' réserver une table en terrasse.',
        options: ['veut', 'voulez', 'veulent'],
        answer: 'veulent',
      },
    ],
    fillGaps: [
      { before: 'Je ', after: ' apprendre à cuisiner.', answer: 'veux' },
      { before: 'Tu ', after: ' sortir ce soir ?', answer: 'veux' },
      { before: 'Il ', after: ' partir tôt demain matin.', answer: 'veut' },
      { before: 'Nous ', after: ' voir ce nouveau film.', answer: 'voulons' },
      { before: 'Vous ', after: ' encore un peu d’eau ?', answer: 'voulez' },
      { before: 'Elles ', after: ' habiter près de la mer.', answer: 'veulent' },
    ],
    fillText: {
      title: 'Sortir ce soir',
      turns: [
        {
          who: 'Marc',
          segments: ['Salut Sophie ! Qu’est-ce que vous ', ' faire ce soir, Paul et toi ?'],
          answers: ['voulez'],
        },
        {
          who: 'Sophie',
          segments: ['Moi, je ', ' aller au concert de jazz, mais Paul ', ' plutôt voir un film.'],
          answers: ['veux', 'veut'],
        },
        {
          who: 'Marc',
          segments: ['Et toi, tu ', ' vraiment écouter ce groupe ?'],
          answers: ['veux'],
        },
        {
          who: 'Sophie',
          segments: ['Oh oui ! En plus, nos amis ', ' aussi aller au concert.'],
          answers: ['veulent'],
        },
        {
          who: 'Marc',
          segments: ['Alors nous ', ' tous écouter du jazz ! Je réserve les places ?'],
          answers: ['voulons'],
        },
        {
          who: 'Sophie',
          segments: ['Oui, merci ! Paul ', ' bien venir finalement si on dîne avant.'],
          answers: ['veut'],
        },
      ],
    },
  },
  {
    slug: 'pouvoir',
    title: 'pouvoir',
    eyebrow: 'Présent · verbe irrégulier',
    summary: 'Exprimer la capacité, la possibilité ou demander la permission.',
    modelInfinitive: 'pouvoir',
    present: presentForms(['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent']),
    notes: [
      'Comme vouloir, je peux et tu peux prennent un -x.',
      'Trois radicaux au présent : peu- (singulier), pouv- (nous/vous), peuv- (ils/elles).',
      'Suivi directement d’un infinitif : je peux payer par carte ?',
    ],
    matchPairs: pairsFrom(['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent']),
    spotError: [
      {
        items: ['je peux', 'ils pouvent', 'nous pouvons', 'vous pouvez'],
        wrongIndex: 1,
        correction: 'ils peuvent',
      },
      {
        items: ['tu peux', 'il peut', 'je peus', 'elles peuvent'],
        wrongIndex: 2,
        correction: 'je peux',
      },
      {
        items: ['nous peuvons', 'vous pouvez', 'on peut', 'je peux'],
        wrongIndex: 0,
        correction: 'nous pouvons',
      },
      {
        items: ['elle peux', 'tu peux', 'nous pouvons', 'ils peuvent'],
        wrongIndex: 0,
        correction: 'elle peut',
      },
    ],
    chooseInPhrase: [
      {
        before: 'Je ',
        after: ' payer par carte ?',
        options: ['peux', 'peut', 'pouvez'],
        answer: 'peux',
      },
      {
        before: 'Vous ',
        after: ' répéter, s’il vous plaît ?',
        options: ['pouvons', 'pouvez', 'peuvent'],
        answer: 'pouvez',
      },
      {
        before: 'On ',
        after: ' payer séparément ?',
        options: ['peux', 'peut', 'peuvent'],
        answer: 'peut',
      },
      {
        before: 'Nous ',
        after: ' commencer maintenant.',
        options: ['pouvons', 'pouvez', 'peuvent'],
        answer: 'pouvons',
      },
      {
        before: 'Tu ',
        after: ' m’aider une minute ?',
        options: ['peux', 'peut', 'pouvons'],
        answer: 'peux',
      },
      {
        before: 'Ils ne ',
        after: ' pas venir ce soir.',
        options: ['peut', 'pouvez', 'peuvent'],
        answer: 'peuvent',
      },
    ],
    fillGaps: [
      { before: 'Je ', after: ' fermer la fenêtre si tu as froid.', answer: 'peux' },
      { before: 'Tu ', after: ' parler un peu plus lentement ?', answer: 'peux' },
      { before: 'Elle ', after: ' travailler de chez elle le vendredi.', answer: 'peut' },
      { before: 'Nous ', after: ' prendre le train de 9 heures.', answer: 'pouvons' },
      { before: 'Vous ', after: ' poser votre carte ici.', answer: 'pouvez' },
      { before: 'Ils ', after: ' rester jusqu’à dimanche.', answer: 'peuvent' },
    ],
    fillText: {
      title: 'En terrasse au café',
      turns: [
        {
          who: 'Inès',
          segments: ['Bonjour ! Est-ce qu’on ', ' s’asseoir en terrasse ?'],
          answers: ['peut'],
        },
        {
          who: 'Serveur',
          segments: ['Bien sûr, vous ', ' prendre la table au fond.'],
          answers: ['pouvez'],
        },
        {
          who: 'Inès',
          segments: ['Merci ! Nadia, tu ', ' regarder la carte pendant que je range mon sac ?'],
          answers: ['peux'],
        },
        {
          who: 'Nadia',
          segments: [
            'Oui, je ',
            ' choisir pour nous deux. Mes collègues ne ',
            ' pas arriver avant midi.',
          ],
          answers: ['peux', 'peuvent'],
        },
        {
          who: 'Inès',
          segments: ['Parfait, alors nous ', ' prendre un café maintenant et déjeuner plus tard.'],
          answers: ['pouvons'],
        },
        {
          who: 'Serveur',
          segments: ['Très bien, je ', ' vous apporter deux expressos tout de suite.'],
          answers: ['peux'],
        },
      ],
    },
  },
  {
    slug: 'prendre',
    title: 'prendre',
    eyebrow: 'Présent · verbe irrégulier',
    summary: 'Saisir, commander au café ou au restaurant, utiliser un transport.',
    modelInfinitive: 'prendre',
    present: presentForms(['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent']),
    notes: [
      'Le « d » reste au singulier (je prends, tu prends, il prend) mais disparaît au pluriel.',
      'Attention aux deux « n » à la 3e personne du pluriel : ils prennent.',
      'Apprendre et comprendre se conjuguent exactement comme prendre.',
    ],
    matchPairs: pairsFrom(['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent']),
    spotError: [
      {
        items: ['je prends', 'nous prendons', 'vous prenez', 'ils prennent'],
        wrongIndex: 1,
        correction: 'nous prenons',
      },
      {
        items: ['tu prends', 'il prend', 'elles prenent', 'nous prenons'],
        wrongIndex: 2,
        correction: 'elles prennent',
      },
      {
        items: ['vous prendez', 'je prends', 'on prend', 'ils prennent'],
        wrongIndex: 0,
        correction: 'vous prenez',
      },
      {
        items: ['il prends', 'tu prends', 'nous prenons', 'vous prenez'],
        wrongIndex: 0,
        correction: 'il prend',
      },
    ],
    chooseInPhrase: [
      {
        before: 'Je ',
        after: ' le métro tous les matins.',
        options: ['prends', 'prend', 'prenons'],
        answer: 'prends',
      },
      {
        before: 'Qu’est-ce que vous ',
        after: ' comme dessert ?',
        options: ['prenons', 'prenez', 'prennent'],
        answer: 'prenez',
      },
      {
        before: 'Nous ',
        after: ' un café en terrasse.',
        options: ['prenons', 'prenez', 'prennent'],
        answer: 'prenons',
      },
      {
        before: 'Elle ',
        after: ' toujours son parapluie.',
        options: ['prends', 'prend', 'prennent'],
        answer: 'prend',
      },
      {
        before: 'Ils ',
        after: ' le train de 18 heures.',
        options: ['prend', 'prenez', 'prennent'],
        answer: 'prennent',
      },
      {
        before: 'Tu ',
        after: ' du sucre dans ton thé ?',
        options: ['prends', 'prend', 'prenez'],
        answer: 'prends',
      },
    ],
    fillGaps: [
      { before: 'Je ', after: ' un allongé à emporter.', answer: 'prends' },
      { before: 'Tu ', after: ' le bus ou le vélo ?', answer: 'prends' },
      { before: 'Il ', after: ' son petit déjeuner à 7 heures.', answer: 'prend' },
      { before: 'Nous ', after: ' des photos pendant le voyage.', answer: 'prenons' },
      { before: 'Vous ', after: ' la deuxième rue à gauche.', answer: 'prenez' },
      { before: 'Elles ', after: ' des cours de français.', answer: 'prennent' },
    ],
    fillText: {
      title: 'Le matin avant le travail',
      turns: [
        {
          who: 'Thomas',
          segments: ['Qu’est-ce que tu ', ' au petit déjeuner le matin ?'],
          answers: ['prends'],
        },
        {
          who: 'Chloé',
          segments: ['En général, je ', ' un grand café noir, et mon frère ', ' plutôt du thé.'],
          answers: ['prends', 'prend'],
        },
        {
          who: 'Thomas',
          segments: ['Et pour aller au travail, vous ', ' le bus tous les deux ?'],
          answers: ['prenez'],
        },
        {
          who: 'Chloé',
          segments: ['Non, nous ', ' le métro à 8 heures, c’est plus rapide.'],
          answers: ['prenons'],
        },
        {
          who: 'Thomas',
          segments: ['Et tes collègues, ils ', ' aussi les transports en commun ?'],
          answers: ['prennent'],
        },
        {
          who: 'Chloé',
          segments: ['Beaucoup ', ' le vélo ! Moi, je ', ' parfois un taxi quand il pleut.'],
          answers: ['prennent', 'prends'],
        },
      ],
    },
  },
  {
    slug: 'venir',
    title: 'venir',
    eyebrow: 'Présent · verbe irrégulier',
    summary: 'Se déplacer vers celui qui parle, indiquer son origine et former le passé récent.',
    modelInfinitive: 'venir',
    present: presentForms(['viens', 'viens', 'vient', 'venons', 'venez', 'viennent']),
    notes: [
      'Trois radicaux au présent : vien- (singulier), ven- (nous/vous), vienn- (ils/elles, deux « n »).',
      'Venir de + infinitif exprime le passé récent : je viens d’arriver.',
      'Revenir, devenir et tenir suivent exactement le même modèle.',
    ],
    matchPairs: pairsFrom(['viens', 'viens', 'vient', 'venons', 'venez', 'viennent']),
    spotError: [
      {
        items: ['je viens', 'tu viens', 'ils venent', 'vous venez'],
        wrongIndex: 2,
        correction: 'ils viennent',
      },
      {
        items: ['nous vienons', 'elle vient', 'je viens', 'ils viennent'],
        wrongIndex: 0,
        correction: 'nous venons',
      },
      {
        items: ['vous venez', 'il viens', 'tu viens', 'nous venons'],
        wrongIndex: 1,
        correction: 'il vient',
      },
      {
        items: ['tu vient', 'je viens', 'vous venez', 'elles viennent'],
        wrongIndex: 0,
        correction: 'tu viens',
      },
    ],
    chooseInPhrase: [
      {
        before: 'Je ',
        after: ' de rentrer chez moi.',
        options: ['viens', 'vient', 'venons'],
        answer: 'viens',
      },
      {
        before: 'D’où ',
        after: '-vous ?',
        options: ['venons', 'venez', 'viennent'],
        answer: 'venez',
      },
      {
        before: 'Ils ',
        after: ' dîner à la maison samedi.',
        options: ['vient', 'venez', 'viennent'],
        answer: 'viennent',
      },
      {
        before: 'Tu ',
        after: ' avec nous au musée ?',
        options: ['viens', 'vient', 'venez'],
        answer: 'viens',
      },
      {
        before: 'Nous ',
        after: ' de Marseille.',
        options: ['venons', 'venez', 'viennent'],
        answer: 'venons',
      },
      {
        before: 'Elle ',
        after: ' de terminer son exercice.',
        options: ['viens', 'vient', 'viennent'],
        answer: 'vient',
      },
    ],
    fillGaps: [
      { before: 'Je ', after: ' tout de suite !', answer: 'viens' },
      { before: 'Tu ', after: ' souvent dans ce quartier ?', answer: 'viens' },
      { before: 'Il ', after: ' du Canada.', answer: 'vient' },
      { before: 'Nous ', after: ' vous voir dimanche.', answer: 'venons' },
      { before: 'Vous ', after: ' à la réunion de 14 heures ?', answer: 'venez' },
      { before: 'Mes parents ', after: ' passer le week-end ici.', answer: 'viennent' },
    ],
    fillText: {
      title: 'Le pique-nique de samedi',
      turns: [
        {
          who: 'Léo',
          segments: ['Salut Manon ! Tu ', ' au pique-nique samedi ?'],
          answers: ['viens'],
        },
        {
          who: 'Manon',
          segments: ['Oui, je ', ' avec un gâteau au citron ! Julie ', ' aussi ?'],
          answers: ['viens', 'vient'],
        },
        {
          who: 'Léo',
          segments: ['Oui, elle ', ' vers midi, mais ses frères ', ' un peu plus tard.'],
          answers: ['vient', 'viennent'],
        },
        {
          who: 'Manon',
          segments: ['Et avec Paul, vous ', ' en voiture ou en métro ?'],
          answers: ['venez'],
        },
        {
          who: 'Léo',
          segments: ['Nous ', ' à pied, le parc est à dix minutes de la maison.'],
          answers: ['venons'],
        },
        {
          who: 'Manon',
          segments: ['Parfait ! Je ', ' vous retrouver devant l’entrée à midi pile.'],
          answers: ['viens'],
        },
      ],
    },
  },
  {
    slug: 'savoir',
    title: 'savoir',
    eyebrow: 'Présent · verbe irrégulier',
    summary: 'Connaître un fait, une information ou savoir faire quelque chose.',
    modelInfinitive: 'savoir',
    present: presentForms(['sais', 'sais', 'sait', 'savons', 'savez', 'savent']),
    notes: [
      'Au singulier le radical est sai- (je sais, tu sais, il sait) ; au pluriel il devient sav- (nous savons, vous savez, ils savent).',
      'On emploie savoir devant un infinitif (je sais nager) ou une question indirecte (je sais où il habite).',
      'Devant un nom de personne ou de lieu, on utilise connaître (je connais Paris).',
    ],
    matchPairs: pairsFrom(['sais', 'sais', 'sait', 'savons', 'savez', 'savent']),
    spotError: [
      {
        items: ['je sais', 'nous saisons', 'vous savez', 'ils savent'],
        wrongIndex: 1,
        correction: 'nous savons',
      },
      {
        items: ['tu sais', 'il sais', 'nous savons', 'elles savent'],
        wrongIndex: 1,
        correction: 'il sait',
      },
      {
        items: ['vous saivez', 'je sais', 'on sait', 'ils savent'],
        wrongIndex: 0,
        correction: 'vous savez',
      },
      {
        items: ['ils saivent', 'tu sais', 'nous savons', 'vous savez'],
        wrongIndex: 0,
        correction: 'ils savent',
      },
    ],
    chooseInPhrase: [
      {
        before: 'Je ne ',
        after: ' pas où sont mes clés.',
        options: ['sais', 'sait', 'savons'],
        answer: 'sais',
      },
      {
        before: 'Vous ',
        after: ' à quelle heure part le train ?',
        options: ['savons', 'savez', 'savent'],
        answer: 'savez',
      },
      {
        before: 'Elle ',
        after: ' jouer du piano.',
        options: ['sais', 'sait', 'savent'],
        answer: 'sait',
      },
      {
        before: 'Nous ',
        after: ' déjà la réponse.',
        options: ['savons', 'savez', 'savent'],
        answer: 'savons',
      },
      { before: 'Tu ', after: ' nager ?', options: ['sais', 'sait', 'savez'], answer: 'sais' },
      {
        before: 'Ils ',
        after: ' parler trois langues.',
        options: ['sait', 'savez', 'savent'],
        answer: 'savent',
      },
    ],
    fillGaps: [
      { before: 'Je ', after: ' conduire depuis cinq ans.', answer: 'sais' },
      { before: 'Tu ', after: ' où se trouve la pharmacie ?', answer: 'sais' },
      { before: 'Il ', after: ' faire des crêpes.', answer: 'sait' },
      { before: 'Nous ', after: ' que cet exercice est utile.', answer: 'savons' },
      { before: 'Vous ', after: ' son numéro de téléphone ?', answer: 'savez' },
      { before: 'Elles ne ', after: ' pas encore la date.', answer: 'savent' },
    ],
    fillText: {
      title: 'En chemin vers le musée',
      turns: [
        {
          who: 'Anna',
          segments: ['Tu ', ' où se trouve exactement le musée d’Orsay ?'],
          answers: ['sais'],
        },
        {
          who: 'Maxime',
          segments: ['Honnêtement, je ne ', ' pas trop… Demandons à ce monsieur !'],
          answers: ['sais'],
        },
        {
          who: 'Anna',
          segments: ['Excusez-moi monsieur, vous ', ' par où aller au musée d’Orsay ?'],
          answers: ['savez'],
        },
        {
          who: 'Passant',
          segments: [
            'Oui, c’est tout droit le long de la Seine. Les visiteurs ne ',
            ' pas toujours que c’est à dix minutes à pied.',
          ],
          answers: ['savent'],
        },
        {
          who: 'Maxime',
          segments: ['Merci beaucoup ! Maintenant nous ', ' exactement quel chemin prendre.'],
          answers: ['savons'],
        },
        {
          who: 'Anna',
          segments: ['Heureusement que ce monsieur ', ' bien s’orienter dans le quartier !'],
          answers: ['sait'],
        },
      ],
    },
  },
  {
    slug: 'premier-groupe',
    title: 'Les verbes du premier groupe',
    eyebrow: 'Présent · 1er groupe (-er)',
    summary:
      'La grande majorité des verbes français : un radical régulier + -e, -es, -e, -ons, -ez, -ent.',
    modelInfinitive: 'parler',
    present: presentForms(['parle', 'parles', 'parle', 'parlons', 'parlez', 'parlent']),
    groupRules: {
      title: 'Comment les conjuguer au présent',
      points: [
        'Tous les verbes en -er (sauf aller) appartiennent au 1er groupe : on enlève -er pour trouver le radical (parl-).',
        'On ajoute les terminaisons : -e, -es, -e, -ons, -ez, -ent.',
        'Quatre formes se prononcent exactement pareil : je parle, tu parles, il parle, ils parlent (-ent est muet).',
        'Deux petites règles d’orthographe à connaître : les verbes en -ger prennent un « e » avec nous (nous mangeons) et les verbes en -cer prennent « ç » (nous commençons).',
      ],
      commonVerbs: [
        'parler',
        'aimer',
        'travailler',
        'habiter',
        'manger',
        'regarder',
        'écouter',
        'commencer',
      ],
    },
    notes: [
      'À l’oral, « -e », « -es » et « -ent » ne se prononcent pas.',
      'Devant une voyelle ou un h muet, « je » devient « j’ » : j’aime, j’habite, j’écoute.',
    ],
    matchPairs: pairsFrom(['parle', 'parles', 'parle', 'parlons', 'parlez', 'parlent']),
    spotError: [
      {
        items: ['je parle', 'tu parle', 'nous parlons', 'ils parlent'],
        wrongIndex: 1,
        correction: 'tu parles',
      },
      {
        items: ['nous mangons', 'je mange', 'vous mangez', 'elles mangent'],
        wrongIndex: 0,
        correction: 'nous mangeons',
      },
      {
        items: ['il travaille', 'vous travaillez', 'ils travailent', 'nous travaillons'],
        wrongIndex: 2,
        correction: 'ils travaillent',
      },
      {
        items: ['j’habite', 'tu habites', 'vous habite', 'on habite'],
        wrongIndex: 2,
        correction: 'vous habitez',
      },
    ],
    chooseInPhrase: [
      {
        before: 'Je ',
        after: ' français avec mes collègues.',
        options: ['parle', 'parles', 'parlent'],
        answer: 'parle',
      },
      {
        before: 'Tu ',
        after: ' à Lyon ou à Bordeaux ?',
        options: ['habite', 'habites', 'habitez'],
        answer: 'habites',
      },
      {
        before: 'Nous ',
        after: ' ensemble le midi.',
        options: ['mangeons', 'mangez', 'mangent'],
        answer: 'mangeons',
      },
      {
        before: 'Vous ',
        after: ' la radio le matin ?',
        options: ['écoute', 'écoutons', 'écoutez'],
        answer: 'écoutez',
      },
      {
        before: 'Ils ',
        after: ' un film en version originale.',
        options: ['regarde', 'regardez', 'regardent'],
        answer: 'regardent',
      },
      {
        before: 'Elle ',
        after: ' dans une librairie.',
        options: ['travaille', 'travailles', 'travaillent'],
        answer: 'travaille',
      },
    ],
    fillGaps: [
      { before: 'J’', after: ' beaucoup la musique jazz. (aimer)', answer: 'aime' },
      { before: 'Tu ', after: ' très bien français ! (parler)', answer: 'parles' },
      { before: 'Il ', after: ' près du parc. (habiter)', answer: 'habite' },
      { before: 'Nous ', after: ' le cours à 9 heures. (commencer)', answer: 'commençons' },
      { before: 'Vous ', after: ' dans quelle ville ? (travailler)', answer: 'travaillez' },
      { before: 'Elles ', after: ' des croissants le dimanche. (manger)', answer: 'mangent' },
    ],
    fillText: {
      title: 'Nouvelles du quartier',
      turns: [
        {
          who: 'Camille',
          segments: ['Salut Julien ! Tu ', ' (habiter) toujours près du parc ?'],
          answers: ['habites'],
        },
        {
          who: 'Julien',
          segments: [
            'Oui, j’',
            ' (aimer) beaucoup ce quartier ! Mon frère ',
            ' (travailler) juste à côté.',
          ],
          answers: ['aime', 'travaille'],
        },
        {
          who: 'Camille',
          segments: ['Super ! Le midi, vous ', ' (manger) parfois ensemble ?'],
          answers: ['mangez'],
        },
        {
          who: 'Julien',
          segments: [
            'Oui, nous ',
            ' (manger) souvent à la petite cantine et nous ',
            ' (parler) de notre semaine.',
          ],
          answers: ['mangeons', 'parlons'],
        },
        {
          who: 'Camille',
          segments: ['Et le soir, tu ', ' (écouter) toujours des podcasts en français ?'],
          answers: ['écoutes'],
        },
        {
          who: 'Julien',
          segments: [
            'Oui, et mes colocataires ',
            ' (regarder) souvent un film en version originale !',
          ],
          answers: ['regardent'],
        },
      ],
    },
  },
];

export const verbBySlug = (slug: string): VerbLesson | undefined =>
  FRENCH_VERBS.find((verb) => verb.slug === slug);
