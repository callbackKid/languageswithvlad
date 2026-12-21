import { MUSEUM_CINEMA_PATH } from '@/shared/config';

import type { EverydayLesson } from './types';

export const MUSEUM_CINEMA_LESSON: EverydayLesson = {
  id: 'museum-cinema',
  path: MUSEUM_CINEMA_PATH,
  eyebrow: 'Culture · A2–B1',
  title: 'Aller au musée et au cinéma',
  cardSummary:
    'Acheter un billet, demander un audioguide, choisir une séance et donner son avis, avec six dialogues.',
  intro:
    'Achetez vos billets au musée ou au cinéma, choisissez une séance (VF ou VOST) et partagez vos impressions.',
  dialoguesTitle: 'Six dialogues pour s’entraîner',
  words: [
    {
      word: 'Un billet / une place',
      meaning: 'Le ticket pour entrer au musée ou dans une salle de cinéma.',
      translations: {
        en: 'Ticket / seat',
        ru: 'Билет / место',
        de: 'Eintrittskarte / Platz',
        es: 'Entrada / butaca',
        pt: 'Bilhete / lugar',
        it: 'Biglietto / posto',
      },
    },
    {
      word: 'La billetterie / le guichet',
      meaning: 'L’endroit où l’on achète ses billets.',
      translations: {
        en: 'Ticket office / box office',
        ru: 'Касса / билетная касса',
        de: 'Kasse / Ticketschalter',
        es: 'Taquilla',
        pt: 'Bilheteira',
        it: 'Biglietteria',
      },
    },
    {
      word: 'Le tarif réduit',
      meaning: 'Un prix moins cher pour les étudiants, les jeunes ou les seniors.',
      translations: {
        en: 'Reduced price / concession rate',
        ru: 'Льготный тариф',
        de: 'Ermäßigter Preis',
        es: 'Tarifa reducida',
        pt: 'Tarifa reduzida',
        it: 'Tariffa ridotta',
      },
    },
    {
      word: 'L’exposition permanente / temporaire',
      meaning: 'Les œuvres toujours visibles / une exposition présentée pour quelques mois.',
      translations: {
        en: 'Permanent / temporary exhibition',
        ru: 'Постоянная / временная выставка',
        de: 'Dauer- / Sonderausstellung',
        es: 'Exposición permanente / temporal',
        pt: 'Exposição permanente / temporária',
        it: 'Mostra permanente / temporanea',
      },
    },
    {
      word: 'Un audioguide',
      meaning: 'Un appareil avec des écouteurs pour écouter les explications dans le musée.',
      translations: {
        en: 'Audio guide',
        ru: 'Аудиогид',
        de: 'Audioguide',
        es: 'Audioguía',
        pt: 'Audioguia',
        it: 'Audioguida',
      },
    },
    {
      word: 'Le vestiaire',
      meaning: 'L’endroit où l’on dépose son manteau ou son sac.',
      translations: {
        en: 'Cloakroom',
        ru: 'Гардероб',
        de: 'Garderobe',
        es: 'Guardarropa',
        pt: 'Bengaleiro',
        it: 'Guardaroba',
      },
    },
    {
      word: 'Un tableau / une sculpture',
      meaning: 'Une peinture encadrée / une œuvre en volume (pierre, bronze, bois).',
      translations: {
        en: 'A painting / a sculpture',
        ru: 'Картина / скульптура',
        de: 'Ein Gemälde / eine Skulptur',
        es: 'Un cuadro / una escultura',
        pt: 'Um quadro / uma escultura',
        it: 'Un quadro / una scultura',
      },
    },
    {
      word: 'La file d’attente',
      meaning: 'Les personnes qui attendent leur tour pour entrer.',
      translations: {
        en: 'Queue / line',
        ru: 'Очередь',
        de: 'Warteschlange',
        es: 'La cola',
        pt: 'A fila',
        it: 'La fila / la coda',
      },
    },
    {
      word: 'Une séance',
      meaning: 'L’horaire d’une projection de film au cinéma.',
      translations: {
        en: 'Screening / showing',
        ru: 'Сеанс',
        de: 'Vorstellung',
        es: 'Una sesión',
        pt: 'Uma sessão',
        it: 'Uno spettacolo / una proiezione',
      },
    },
    {
      word: 'La salle',
      meaning: 'La pièce où l’on regarde le film, ou une galerie du musée.',
      translations: {
        en: 'Screening room / gallery',
        ru: 'Зал',
        de: 'Kinosaal / Ausstellungsraum',
        es: 'La sala',
        pt: 'A sala',
        it: 'La sala',
      },
    },
    {
      word: 'Une place numérotée / libre',
      meaning: 'Un siège précis indiqué sur le billet / on s’assoit où l’on veut.',
      translations: {
        en: 'Reserved seat / open seating',
        ru: 'Место с номером / свободная рассадка',
        de: 'Nummerierter Platz / freie Platzwahl',
        es: 'Butaca numerada / sin numerar',
        pt: 'Lugar marcado / lugar livre',
        it: 'Posto numerato / posto libero',
      },
    },
    {
      word: 'En VO / en VOST',
      meaning: 'En version originale / en version originale sous-titrée.',
      translations: {
        en: 'Original language / subtitled',
        ru: 'В оригинале / в оригинале с субтитрами',
        de: 'Im Original / mit Untertiteln (OmU)',
        es: 'En versión original / subtitulada (VOSE)',
        pt: 'Em versão original / legendado',
        it: 'In lingua originale / con sottotitoli',
      },
    },
    {
      word: 'En VF',
      meaning: 'En version française (film doublé en français).',
      translations: {
        en: 'Dubbed in French',
        ru: 'Во французском дубляже',
        de: 'Auf Französisch synchronisiert',
        es: 'Doblada al francés',
        pt: 'Dobrado em francês',
        it: 'Doppiato in francese',
      },
    },
    {
      word: 'Une comédie / un film policier',
      meaning: 'Un film drôle / un film avec une enquête.',
      translations: {
        en: 'A comedy / a crime thriller',
        ru: 'Комедия / детектив',
        de: 'Eine Komödie / ein Krimi',
        es: 'Una comedia / una película policíaca',
        pt: 'Uma comédia / um filme policial',
        it: 'Una commedia / un film poliziesco',
      },
    },
    {
      word: 'Un drame / un documentaire',
      meaning: 'Un film sérieux et émouvant / un film sur un sujet réel.',
      translations: {
        en: 'A drama / a documentary',
        ru: 'Драма / документальный фильм',
        de: 'Ein Drama / ein Dokumentarfilm',
        es: 'Un drama / un documental',
        pt: 'Um drama / um documentário',
        it: 'Un film drammatico / un documentario',
      },
    },
    {
      word: 'La bande-annonce',
      meaning: 'Le court extrait qui présente un film avant sa sortie.',
      translations: {
        en: 'Trailer / preview',
        ru: 'Трейлер',
        de: 'Trailer / Filmvorschau',
        es: 'El tráiler',
        pt: 'O trailer',
        it: 'Il trailer',
      },
    },
    {
      word: 'L’écran / le rang',
      meaning: 'La grande surface où passe le film / une ligne de sièges.',
      translations: {
        en: 'Screen / row of seats',
        ru: 'Экран / ряд',
        de: 'Leinwand / Sitzreihe',
        es: 'La pantalla / la fila',
        pt: 'O ecrã / a fila de lugares',
        it: 'Lo schermo / la fila di posti',
      },
    },
    {
      word: 'Complet',
      meaning: 'Il n’y a plus aucune place disponible pour cette séance ou ce créneau.',
      translations: {
        en: 'Sold out / full',
        ru: 'Билетов нет / всё распродано',
        de: 'Ausverkauft / ausgebucht',
        es: 'Completo / entradas agotadas',
        pt: 'Esgotado / lotado',
        it: 'Tutto esaurito / al completo',
      },
    },
  ],
  phrases: [
    {
      title: 'Au musée',
      phrases: [
        'Bonjour, deux billets pour l’exposition temporaire, s’il vous plaît.',
        'Est-ce que vous avez un tarif réduit pour les étudiants ?',
        'Est-ce que l’audioguide est compris dans le prix ?',
        'Où se trouve le vestiaire, s’il vous plaît ?',
        'Est-ce qu’on peut prendre des photos sans flash ?',
      ],
    },
    {
      title: 'Au cinéma',
      phrases: [
        'Bonjour, une place pour la séance de 19 h 30, s’il vous plaît.',
        'Le film passe en VOST ou en VF ?',
        'Il reste des places au milieu de la salle ?',
        'À quelle heure commence la prochaine séance ?',
        'C’est dans quelle salle ?',
      ],
    },
    {
      title: 'Donner son avis',
      phrases: [
        'L’exposition était passionnante !',
        'J’ai adoré ce film, surtout la fin.',
        'Les acteurs jouent vraiment bien.',
        'C’était un peu long, mais très beau.',
        'Ça vaut vraiment le coup !',
      ],
    },
  ],
  dialogues: [
    {
      title: 'Acheter des billets au musée',
      turns: [
        { who: 'Agent', text: 'Bonjour ! Vous désirez ?' },
        {
          who: 'Visiteur',
          text: 'Bonjour, deux billets pour l’exposition temporaire, s’il vous plaît.',
        },
        { who: 'Agent', text: 'Vous bénéficiez d’un tarif réduit ?' },
        {
          who: 'Visiteur',
          text: 'Oui, un tarif étudiant et un plein tarif. Est-ce que l’audioguide est compris ?',
        },
        {
          who: 'Agent',
          text: 'Non, il coûte quatre euros en plus. Vous le récupérez juste après le contrôle.',
        },
        { who: 'Visiteur', text: 'Parfait, on va prendre un audioguide aussi, merci.' },
      ],
    },
    {
      title: 'Au vestiaire et sur les photos',
      turns: [
        { who: 'Visiteur', text: 'Excusez-moi, où se trouve le vestiaire, s’il vous plaît ?' },
        { who: 'Agent', text: 'Au sous-sol, juste à droite de l’escalier. Il est gratuit.' },
        { who: 'Visiteur', text: 'Merci. Est-ce que je dois laisser mon sac à dos ?' },
        { who: 'Agent', text: 'Oui, les gros sacs ne sont pas autorisés dans les salles.' },
        { who: 'Visiteur', text: 'D’accord. Et on peut prendre des photos sans flash ?' },
        {
          who: 'Agent',
          text: 'Dans l’exposition permanente, oui, mais pas dans l’exposition temporaire.',
        },
      ],
    },
    {
      title: 'Prendre une place de cinéma en VOST',
      turns: [
        { who: 'Client', text: 'Bonjour, deux places pour la séance de 20 h, s’il vous plaît.' },
        { who: 'Caissier', text: 'Pour quel film ?' },
        { who: 'Client', text: 'Le nouveau film policier. Il passe en VOST ou en VF ?' },
        { who: 'Caissier', text: 'En VOST, en salle 4. Vous préférez quel rang ?' },
        { who: 'Client', text: 'Au milieu de la salle, s’il reste des places.' },
        { who: 'Caissier', text: 'Voilà : rang F, places 8 et 9. Bonne séance !' },
      ],
    },
    {
      title: 'Quand la séance est complète',
      turns: [
        { who: 'Client', text: 'Bonjour, une place pour la comédie de 19 h 15, s’il vous plaît.' },
        { who: 'Caissier', text: 'Désolé, cette séance est complète.' },
        { who: 'Client', text: 'Ah dommage ! À quelle heure commence la prochaine séance ?' },
        { who: 'Caissier', text: 'À 21 h 30, en salle 2. Il reste encore beaucoup de places.' },
        { who: 'Client', text: 'Parfait, je vais prendre une place pour 21 h 30, alors.' },
      ],
    },
    {
      title: 'À la sortie du musée',
      turns: [
        { who: 'Julie', text: 'Alors, qu’est-ce que tu as pensé de l’exposition ?' },
        {
          who: 'Lucas',
          text: 'Elle était passionnante ! Surtout la salle avec les grands tableaux.',
        },
        { who: 'Julie', text: 'Moi, j’ai adoré les sculptures à l’étage.' },
        { who: 'Lucas', text: 'Heureusement qu’on n’a pas trop attendu dans la file d’attente.' },
        { who: 'Julie', text: 'Oui, ça valait vraiment le coup !' },
      ],
    },
    {
      title: 'À la sortie du cinéma',
      turns: [
        { who: 'Sarah', text: 'Tu as aimé le film ?' },
        {
          who: 'Nabil',
          text: 'Oui, j’ai adoré, surtout la fin ! Les acteurs jouent vraiment bien.',
        },
        { who: 'Sarah', text: 'C’était un peu long au début, mais très émouvant.' },
        { who: 'Nabil', text: 'Et tu as vu la bande-annonce du documentaire avant le film ?' },
        { who: 'Sarah', text: 'Oui ! On ira le voir la semaine prochaine ?' },
      ],
    },
  ],
  gapDialogues: [
    {
      title: 'À la billetterie du musée',
      wordBank: ['billets', 'tarif réduit', 'exposition temporaire', 'audioguide', 'vestiaire'],
      turns: [
        {
          who: 'Visiteur',
          segments: ['Bonjour, deux ', ' pour l’', ', s’il vous plaît.'],
          answers: ['billets', 'exposition temporaire'],
        },
        {
          who: 'Agent',
          segments: ['Vous avez droit au ', ' ?'],
          answers: ['tarif réduit'],
        },
        {
          who: 'Visiteur',
          segments: ['Oui, voici ma carte d’étudiant. Je voudrais aussi un ', '.'],
          answers: ['audioguide'],
        },
        {
          who: 'Agent',
          segments: ['Très bien ! Et vous pouvez laisser votre manteau au ', ' au sous-sol.'],
          answers: ['vestiaire'],
        },
      ],
    },
    {
      title: 'Choisir une séance au cinéma',
      wordBank: ['séance', 'VOST', 'complet', 'places', 'salle'],
      turns: [
        {
          who: 'Client',
          segments: ['Bonjour, le film de 19 h passe en ', ' ou en VF ?'],
          answers: ['VOST'],
        },
        {
          who: 'Caissier',
          segments: ['En VOST, mais pour la ', ' de 19 h, c’est ', '.'],
          answers: ['séance', 'complet'],
        },
        {
          who: 'Client',
          segments: ['Et à 21 h, il reste des ', ' au milieu ?'],
          answers: ['places'],
        },
        {
          who: 'Caissier',
          segments: ['Oui, bien sûr ! Ce sera en ', ' 3.'],
          answers: ['salle'],
        },
      ],
    },
    {
      title: 'Après le film',
      wordBank: ['bande-annonce', 'comédie', 'film policier', 'écran'],
      turns: [
        {
          who: 'Sarah',
          segments: ['Cette ', ' était vraiment drôle, j’ai beaucoup ri !'],
          answers: ['comédie'],
        },
        {
          who: 'Nabil',
          segments: ['Oui, et on était bien placés, pas trop près de l’', '.'],
          answers: ['écran'],
        },
        {
          who: 'Sarah',
          segments: ['Tu as vu la ', ' du nouveau ', ' ?'],
          answers: ['bande-annonce', 'film policier'],
        },
        { who: 'Nabil', segments: ['Oui, il a l’air génial !'], answers: [] },
      ],
    },
  ],
};
