import { FLEA_MARKET_PATH } from '@/shared/config';

import type { EverydayLesson } from './types';

export const FLEA_MARKET_LESSON: EverydayLesson = {
  id: 'flea-market',
  path: FLEA_MARKET_PATH,
  eyebrow: 'Aux puces · B1–B2',
  title: 'Aller au marché aux puces',
  cardSummary: 'Des mots utiles et six dialogues, pour chiner, poser des questions et négocier.',
  intro:
    'Chinez sur les stands, renseignez-vous sur l’état et l’époque d’un objet, puis négociez le prix.',
  dialoguesTitle: 'Six dialogues pour s’entraîner',
  words: [
    {
      word: 'Un marché aux puces / une brocante',
      meaning: 'Un marché où l’on vend des objets anciens ou d’occasion.',
      translations: {
        en: 'Flea market / antiques market',
        ru: 'Блошиный рынок / барахолка',
        de: 'Flohmarkt / Trödelmarkt',
        es: 'Mercadillo / rastro de antigüedades',
        pt: 'Feira de velharias / feira da ladra',
        it: 'Mercatino delle pulci / mercatino dell’usato',
      },
    },
    {
      word: 'Chiner',
      meaning: 'Chercher des objets rares ou anciens en flânant sur les stands.',
      translations: {
        en: 'To browse for bargains / go flea-market hunting',
        ru: 'Выискивать редкости на барахолке',
        de: 'Auf dem Flohmarkt stöbern',
        es: 'Rebuscar antigüedades / curiosear en mercadillos',
        pt: 'Procurar raridades em feiras de velharias',
        it: 'Curiosare tra le bancarelle / cercare oggetti d’epoca',
      },
    },
    {
      word: 'Un stand / un étal',
      meaning: 'L’emplacement où un vendeur expose ses objets.',
      translations: {
        en: 'Market stall',
        ru: 'Прилавок / лоток',
        de: 'Marktstand',
        es: 'Puesto de mercadillo',
        pt: 'Banca de feira',
        it: 'Bancarella',
      },
    },
    {
      word: 'Un brocanteur / une brocanteuse',
      meaning: 'Un commerçant qui achète et vend des objets anciens.',
      translations: {
        en: 'Second-hand / antiques dealer',
        ru: 'Старьёвщик / антиквар',
        de: 'Trödelhändler / Antiquitätenhändler',
        es: 'Anticuario / vendedor de antigüedades',
        pt: 'Vendedor de velharias / antiquário',
        it: 'Rigattiere / antiquario',
      },
    },
    {
      word: 'Des bibelots',
      meaning: 'De petits objets décoratifs que l’on pose sur un meuble ou une étagère.',
      translations: {
        en: 'Knick-knacks / trinkets',
        ru: 'Безделушки',
        de: 'Krimskrams / Nippes',
        es: 'Baratijas / pequeños adornos',
        pt: 'Pequenos objetos decorativos / bugigangas',
        it: 'Ninnoli / soprammobili',
      },
    },
    {
      word: 'Des bagatelles',
      meaning: 'Des petites choses sans grande importance, des petits riens.',
      translations: {
        en: 'Trifles / little odds and ends',
        ru: 'Мелочи, пустяки',
        de: 'Kleinigkeiten / Lappalien',
        es: 'Bagatelas / pequeñeces',
        pt: 'Bagatelas / ninharias',
        it: 'Bazzecole / piccolezze',
      },
    },
    {
      word: 'Des bijoux',
      meaning: 'Des bagues, colliers ou bracelets, anciens ou fantaisie.',
      translations: {
        en: 'Jewellery',
        ru: 'Украшения',
        de: 'Schmuck',
        es: 'Joyas',
        pt: 'Joias / bijutaria',
        it: 'Gioielli',
      },
    },
    {
      word: 'Une bijouterie',
      meaning: 'Un magasin où l’on vend des bijoux.',
      translations: {
        en: 'Jewellery shop',
        ru: 'Ювелирный магазин',
        de: 'Juweliergeschäft',
        es: 'Joyería',
        pt: 'Joalharia',
        it: 'Gioielleria',
      },
    },
    {
      word: 'Une carte postale',
      meaning:
        'Une petite carte illustrée, souvent ancienne et recherchée par les collectionneurs.',
      translations: {
        en: 'Postcard',
        ru: 'Открытка',
        de: 'Postkarte',
        es: 'Tarjeta postal',
        pt: 'Postal ilustrado',
        it: 'Cartolina',
      },
    },
    {
      word: 'D’occasion / de seconde main',
      meaning: 'Qui a déjà servi, qui n’est pas neuf.',
      translations: {
        en: 'Second-hand / used',
        ru: 'Б/у / подержанный',
        de: 'Gebraucht / aus zweiter Hand',
        es: 'De segunda mano / usado',
        pt: 'Em segunda mão / usado',
        it: 'Usato / di seconda mano',
      },
    },
    {
      word: 'D’époque / authentique',
      meaning: 'Qui date vraiment de la période annoncée, pas une copie.',
      translations: {
        en: 'Period / genuine',
        ru: 'Старинный (той эпохи) / подлинный',
        de: 'Original aus der Zeit / echt',
        es: 'De época / auténtico',
        pt: 'De época / autêntico',
        it: 'D’epoca / autentico',
      },
    },
    {
      word: 'Une trouvaille / une pépite',
      meaning: 'Un objet rare ou intéressant trouvé par chance.',
      translations: {
        en: 'A great find / hidden gem',
        ru: 'Находка / жемчужина',
        de: 'Ein Glücksfund / ein echtes Schmuckstück',
        es: 'Un hallazgo / una joya oculta',
        pt: 'Um achado / uma joia rara',
        it: 'Un bel ritrovamento / una chicca',
      },
    },
    {
      word: 'En bon état / abîmé',
      meaning: 'Bien conservé / qui a un défaut, une rayure ou un éclat.',
      translations: {
        en: 'In good condition / damaged',
        ru: 'В хорошем состоянии / повреждённый',
        de: 'In gutem Zustand / beschädigt',
        es: 'En buen estado / estropeado',
        pt: 'Em bom estado / danificado',
        it: 'In buone condizioni / rovinato',
      },
    },
    {
      word: 'Un défaut / un éclat',
      meaning: 'Une imperfection ou un petit morceau cassé, par exemple sur de la vaisselle.',
      translations: {
        en: 'A flaw / a chip',
        ru: 'Дефект / скол',
        de: 'Ein Makel / eine Absplitterung',
        es: 'Un defecto / un desconchado',
        pt: 'Um defeito / uma lasca',
        it: 'Un difetto / una scheggiatura',
      },
    },
    {
      word: 'Coûter',
      meaning: 'Avoir un certain prix (« Ça coûte combien ? »).',
      translations: {
        en: 'To cost',
        ru: 'Стоить',
        de: 'Kosten',
        es: 'Costar',
        pt: 'Custar',
        it: 'Costare',
      },
    },
    {
      word: 'Bon marché',
      meaning: 'Peu cher, à un prix abordable (expression invariable).',
      translations: {
        en: 'Inexpensive / cheap (invariable)',
        ru: 'Дешёвый, недорогой (неизменяемое)',
        de: 'Preiswert / günstig (unveränderlich)',
        es: 'Barato / económico (invariable)',
        pt: 'Barato / em conta (invariável)',
        it: 'A buon mercato / economico (invariabile)',
      },
    },
    {
      word: 'Pas cher',
      meaning: 'Peu coûteux, à un bon prix (« pas chère » au féminin).',
      translations: {
        en: 'Not expensive / affordable',
        ru: 'Недорогой',
        de: 'Nicht teuer / erschwinglich',
        es: 'No caro / asequible',
        pt: 'Não caro / acessível',
        it: 'Non caro / conveniente',
      },
    },
    {
      word: 'Marchander / négocier',
      meaning: 'Discuter le prix avec le vendeur pour obtenir une réduction.',
      translations: {
        en: 'To haggle / negotiate',
        ru: 'Торговаться / договариваться о цене',
        de: 'Feilschen / verhandeln',
        es: 'Regatear / negociar',
        pt: 'Regatear / negociar',
        it: 'Contrattare / negoziare',
      },
    },
    {
      word: 'Faire un geste / faire un prix',
      meaning: 'Accorder une petite baisse de prix au client.',
      translations: {
        en: 'To give a small discount / make a deal',
        ru: 'Сделать скидку / уступить в цене',
        de: 'Etwas entgegenkommen / einen guten Preis machen',
        es: 'Hacer una rebaja / ajustar el precio',
        pt: 'Fazer um desconto / fazer um bom preço',
        it: 'Fare uno sconto / fare un buon prezzo',
      },
    },
    {
      word: 'Payer',
      meaning: 'Régler un achat, par carte ou en espèces.',
      translations: {
        en: 'To pay',
        ru: 'Платить',
        de: 'Bezahlen',
        es: 'Pagar',
        pt: 'Pagar',
        it: 'Pagare',
      },
    },
    {
      word: 'En espèces / de la monnaie',
      meaning: 'En billets et en pièces ; souvent préféré sur les brocantes.',
      translations: {
        en: 'In cash / change',
        ru: 'Наличными / сдача (мелочь)',
        de: 'Bar / Wechselgeld',
        es: 'En efectivo / cambio',
        pt: 'Em dinheiro / troco',
        it: 'In contanti / resto (spiccioli)',
      },
    },
  ],
  phrases: [
    {
      title: 'Chercher et se renseigner',
      phrases: [
        'Je cherche…',
        'J’ai besoin de…',
        'Où est-ce que je peux trouver… ?',
        'Où pourrais-je trouver des chaussures / des bijoux ?',
        'Bonjour, je peux regarder de plus près ?',
        'Ça date de quelle époque ?',
        'Est-ce que ça fonctionne encore ?',
      ],
    },
    {
      title: 'Demander et négocier le prix',
      phrases: [
        'Ça coûte combien ?',
        'Vous la faites à combien, cette lampe ?',
        'Il y a un petit éclat ici, non ?',
        'Pourriez-vous baisser le prix ?',
        'C’est votre dernier prix ?',
        'Vous pourriez faire un petit geste ?',
        'Si je prends les deux, vous me faites un prix ?',
      ],
    },
    {
      title: 'Conclure, payer ou passer son chemin',
      phrases: [
        'D’accord, je la prends !',
        'Je peux payer par carte ? En espèces ?',
        'Vous prenez la carte ou seulement les espèces ?',
        'Je vais faire un tour et je réfléchis, merci.',
        'Vous avez du papier journal pour l’emballer ?',
      ],
    },
  ],
  dialogues: [
    {
      title: 'Marchander une caméra',
      turns: [
        { who: 'Vendeur', text: 'Cette caméra coûte 30 euros !' },
        {
          who: 'Client',
          text: 'Mais monsieur, c’est trop cher ! Je vous propose 20 euros !',
        },
        { who: 'Vendeur', text: 'Je vous la donne pour 25 !' },
        { who: 'Client', text: 'D’accord, je la prends pour 25.' },
      ],
    },
    {
      title: 'Se renseigner sur une lampe ancienne',
      turns: [
        {
          who: 'Client',
          text: 'Bonjour ! Elle est superbe, cette lampe. Elle date de quelle époque ?',
        },
        {
          who: 'Vendeur',
          text: 'Bonjour ! Des années soixante-dix. C’est un modèle d’origine.',
        },
        { who: 'Client', text: 'Est-ce qu’elle fonctionne encore ?' },
        {
          who: 'Vendeur',
          text: 'Oui, j’ai changé le fil électrique, elle marche très bien. Vous voulez l’essayer ?',
        },
        { who: 'Client', text: 'Avec plaisir. Et vous la faites à combien ?' },
        { who: 'Vendeur', text: 'Quarante-cinq euros.' },
      ],
    },
    {
      title: 'Négocier un prix à cause d’un petit défaut',
      turns: [
        { who: 'Client', text: 'Excusez-moi, combien coûte ce pichet en céramique ?' },
        { who: 'Vendeur', text: 'Trente euros. Il est peint à la main.' },
        { who: 'Client', text: 'Il est très joli, mais il y a un petit éclat sur le bord.' },
        {
          who: 'Vendeur',
          text: 'Ah oui, c’est vrai, il a un peu vécu. Je peux vous le laisser à vingt-quatre euros.',
        },
        { who: 'Client', text: 'On coupe la poire en deux à vingt euros ?' },
        { who: 'Vendeur', text: 'Allez, vingt-deux euros et c’est à vous.' },
        { who: 'Client', text: 'Vendu ! Je le prends.' },
      ],
    },
    {
      title: 'Négocier un lot de plusieurs objets',
      turns: [
        { who: 'Client', text: 'Bonjour, les vieux vinyles sont à combien ?' },
        { who: 'Vendeur', text: 'Huit euros pièce, ou vingt euros les trois.' },
        { who: 'Client', text: 'Et cette petite boîte en métal ?' },
        { who: 'Vendeur', text: 'Six euros.' },
        {
          who: 'Client',
          text: 'Si je prends trois vinyles et la boîte, vous me faites un prix pour le tout ?',
        },
        { who: 'Vendeur', text: 'Disons vingt-trois euros l’ensemble.' },
        { who: 'Client', text: 'Parfait, merci beaucoup !' },
      ],
    },
    {
      title: 'Hésiter et passer son chemin poliment',
      turns: [
        { who: 'Vendeur', text: 'Bonjour, vous cherchez quelque chose en particulier ?' },
        {
          who: 'Client',
          text: 'Non, je chine un peu. Ce miroir doré est à combien, s’il vous plaît ?',
        },
        { who: 'Vendeur', text: 'Quatre-vingt-dix euros. Il est vraiment d’époque.' },
        { who: 'Client', text: 'C’est un peu au-dessus de mon budget, malheureusement.' },
        { who: 'Vendeur', text: 'Je peux descendre à quatre-vingts, mais pas moins.' },
        {
          who: 'Client',
          text: 'Merci, je vais continuer mon tour et réfléchir. Bonne journée !',
        },
        { who: 'Vendeur', text: 'Bonne chine à vous !' },
      ],
    },
    {
      title: 'Payer en espèces et faire emballer un objet fragile',
      turns: [
        {
          who: 'Client',
          text: 'Finalement, je vais prendre les deux assiettes anciennes. Ça fait combien ?',
        },
        { who: 'Vendeur', text: 'Seize euros les deux.' },
        { who: 'Client', text: 'Vous prenez la carte ?' },
        { who: 'Vendeur', text: 'Désolé, seulement les espèces aujourd’hui.' },
        {
          who: 'Client',
          text: 'Pas de souci, j’ai un billet de vingt. Vous avez la monnaie ?',
        },
        {
          who: 'Vendeur',
          text: 'Oui, voilà quatre euros. Attendez, je vous les emballe dans du papier journal pour ne pas les casser.',
        },
        { who: 'Client', text: 'C’est très gentil, merci et bonne vente !' },
      ],
    },
  ],
  gapDialogues: [
    {
      title: 'Sur un stand de brocante',
      wordBank: ['chiner', 'bijoux', 'stand', 'bibelots', 'époque'],
      turns: [
        {
          who: 'Vendeur',
          segments: ['Bonjour, vous cherchez quelque chose en particulier ?'],
          answers: [],
        },
        {
          who: 'Client',
          segments: ['Bonjour, je viens juste ', '. Où pourrais-je trouver des ', ' anciens ?'],
          answers: ['chiner', 'bijoux'],
        },
        {
          who: 'Vendeur',
          segments: [
            'Sur le ',
            ' au bout de l’allée. Moi, je vends surtout des ',
            ' et des lampes.',
          ],
          answers: ['stand', 'bibelots'],
        },
        {
          who: 'Client',
          segments: ['Cette petite lampe est superbe ! Elle date de quelle ', ' ?'],
          answers: ['époque'],
        },
        {
          who: 'Vendeur',
          segments: ['Des années soixante-dix, elle est authentique.'],
          answers: [],
        },
      ],
    },
    {
      title: 'Négocier le prix',
      wordBank: ['coûte', 'pas cher', 'éclat', 'baisser le prix', 'geste'],
      turns: [
        { who: 'Client', segments: ['Bonjour, ça ', ' combien, ce pichet ?'], answers: ['coûte'] },
        {
          who: 'Vendeur',
          segments: ['Trente euros. C’est vraiment ', ' pour une pièce peinte à la main.'],
          answers: ['pas cher'],
        },
        {
          who: 'Client',
          segments: [
            'Il est très joli, mais il y a un petit ',
            ' sur le bord. Pourriez-vous ',
            ' ?',
          ],
          answers: ['éclat', 'baisser le prix'],
        },
        {
          who: 'Vendeur',
          segments: ['Bon, je peux faire un ', ' : je vous le laisse à vingt-deux euros.'],
          answers: ['geste'],
        },
        { who: 'Client', segments: ['Vendu ! Je le prends.'], answers: [] },
      ],
    },
    {
      title: 'Au moment de payer',
      wordBank: ['bon marché', 'payer', 'en espèces', 'monnaie', 'papier journal'],
      turns: [
        {
          who: 'Client',
          segments: ['Je vais prendre ces deux assiettes, elles sont vraiment ', ' !'],
          answers: ['bon marché'],
        },
        { who: 'Vendeur', segments: ['Très bon choix, ça fait seize euros.'], answers: [] },
        { who: 'Client', segments: ['Je peux ', ' par carte ?'], answers: ['payer'] },
        {
          who: 'Vendeur',
          segments: ['Désolé, seulement ', ' aujourd’hui.'],
          answers: ['en espèces'],
        },
        {
          who: 'Client',
          segments: ['Pas de souci, j’ai un billet de vingt. Vous avez la ', ' ?'],
          answers: ['monnaie'],
        },
        {
          who: 'Vendeur',
          segments: ['Oui, voilà quatre euros, et je vous les emballe dans du ', '.'],
          answers: ['papier journal'],
        },
      ],
    },
  ],
};
