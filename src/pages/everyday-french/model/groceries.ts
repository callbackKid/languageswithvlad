import { GROCERIES_PATH } from '@/shared/config';

import type { EverydayLesson } from './types';

export const GROCERIES_LESSON: EverydayLesson = {
  id: 'groceries',
  path: GROCERIES_PATH,
  eyebrow: 'Alimentation · A1–A2',
  title: 'Faire les courses',
  cardSummary:
    'Acheter du pain, des fruits, du fromage ou des produits au supermarché, demander une quantité et payer, avec six dialogues.',
  intro:
    'Faites vos courses à la boulangerie, au marché ou au supermarché : demandez le bon produit, la bonne quantité et passez en caisse.',
  dialoguesTitle: 'Six dialogues pour s’entraîner',
  words: [
    {
      word: 'La boulangerie',
      meaning: 'Le magasin où l’on achète du pain, des baguettes et des croissants.',
      translations: {
        en: 'Bakery',
        ru: 'Пекарня / булочная',
        de: 'Bäckerei',
        es: 'Panadería',
        pt: 'Padaria',
        it: 'Panetteria',
      },
    },
    {
      word: 'L’épicerie / le supermarché',
      meaning: 'Un petit magasin d’alimentation / un grand magasin avec tous les rayons.',
      translations: {
        en: 'Grocery shop / supermarket',
        ru: 'Продуктовый магазин / супермаркет',
        de: 'Lebensmittelladen / Supermarkt',
        es: 'Tienda de alimentación / supermercado',
        pt: 'Mercearia / supermercado',
        it: 'Negozio di alimentari / supermercato',
      },
    },
    {
      word: 'Le rayon',
      meaning: 'Une allée ou une section du supermarché (fruits et légumes, produits laitiers…).',
      translations: {
        en: 'Aisle / section',
        ru: 'Отдел / ряд в магазине',
        de: 'Abteilung / Gang',
        es: 'Pasillo / sección',
        pt: 'Corredor / secção',
        it: 'Reparto / corsia',
      },
    },
    {
      word: 'Un panier / un chariot',
      meaning: 'Ce que l’on porte ou pousse pour mettre ses courses.',
      translations: {
        en: 'Shopping basket / trolley',
        ru: 'Корзинка / тележка',
        de: 'Einkaufskorb / Einkaufswagen',
        es: 'Cesta / carro de la compra',
        pt: 'Cesto / carrinho de compras',
        it: 'Cestino / carrello',
      },
    },
    {
      word: 'Une baguette / un pain',
      meaning: 'Les pains les plus courants à la boulangerie (bien cuite ou pas trop cuite).',
      translations: {
        en: 'Baguette / loaf of bread',
        ru: 'Багет / хлеб',
        de: 'Baguette / Brot',
        es: 'Barra de pan / pan',
        pt: 'Baguete / pão',
        it: 'Baguette / pane',
      },
    },
    {
      word: 'Un kilo / une livre',
      meaning: '1 000 grammes / 500 grammes, utilisé au marché.',
      translations: {
        en: 'A kilo / half a kilo (500 g)',
        ru: 'Килограмм / полкило (500 г)',
        de: 'Ein Kilo / ein Pfund (500 g)',
        es: 'Un kilo / medio kilo (500 g)',
        pt: 'Um quilo / meio quilo (500 g)',
        it: 'Un chilo / mezzo chilo (500 g)',
      },
    },
    {
      word: 'Une tranche / un morceau',
      meaning: 'Une fine part coupée (jambon, fromage) / une portion.',
      translations: {
        en: 'A slice / a piece',
        ru: 'Ломтик / кусочек',
        de: 'Eine Scheibe / ein Stück',
        es: 'Una loncha / un trozo',
        pt: 'Uma fatia / um pedaço',
        it: 'Una fetta / un pezzo',
      },
    },
    {
      word: 'Une barquette / une boîte',
      meaning: 'Un petit contenant pour les fraises ou tomates / une conserve ou un emballage.',
      translations: {
        en: 'A punnet / a tin or box',
        ru: 'Лоток / банка или коробка',
        de: 'Eine Schale / eine Dose oder Schachtel',
        es: 'Una bandeja / una lata o caja',
        pt: 'Uma cuvete / uma lata ou caixa',
        it: 'Una vaschetta / una scatola',
      },
    },
    {
      word: 'Une bouteille / un paquet',
      meaning: 'Pour l’eau, le lait, le jus / pour les pâtes, le riz, les biscuits.',
      translations: {
        en: 'A bottle / a packet',
        ru: 'Бутылка / пачка',
        de: 'Eine Flasche / eine Packung',
        es: 'Una botella / un paquete',
        pt: 'Uma garrafa / um pacote',
        it: 'Una bottiglia / un pacco',
      },
    },
    {
      word: 'Frais / mûr',
      meaning: 'Cueilli ou préparé récemment / prêt à manger (pour un fruit).',
      translations: {
        en: 'Fresh / ripe',
        ru: 'Свежий / спелый',
        de: 'Frisch / reif',
        es: 'Fresco / maduro',
        pt: 'Fresco / maduro',
        it: 'Fresco / maturo',
      },
    },
    {
      word: 'Bio / local',
      meaning: 'Issu de l’agriculture biologique / produit dans la région.',
      translations: {
        en: 'Organic / local',
        ru: 'Органический (био) / местный',
        de: 'Bio / regional',
        es: 'Ecológico / local',
        pt: 'Biológico / local',
        it: 'Biologico / locale',
      },
    },
    {
      word: 'En promotion',
      meaning: 'Vendu temporairement à un prix réduit.',
      translations: {
        en: 'On special offer',
        ru: 'По акции / со скидкой',
        de: 'Im Angebot',
        es: 'En oferta',
        pt: 'Em promoção',
        it: 'In offerta',
      },
    },
    {
      word: 'La date de péremption',
      meaning: 'La date limite indiquée sur un produit alimentaire.',
      translations: {
        en: 'Expiry date / use-by date',
        ru: 'Срок годности',
        de: 'Haltbarkeitsdatum',
        es: 'Fecha de caducidad',
        pt: 'Prazo de validade',
        it: 'Data di scadenza',
      },
    },
    {
      word: 'Un sac réutilisable',
      meaning: 'Un sac que l’on apporte ou achète pour transporter ses courses.',
      translations: {
        en: 'Reusable bag',
        ru: 'Многоразовая сумка',
        de: 'Mehrwegtasche',
        es: 'Bolsa reutilizable',
        pt: 'Saco reutilizável',
        it: 'Borsa riutilizzabile',
      },
    },
    {
      word: 'La caisse',
      meaning: 'L’endroit où l’on paie ses achats.',
      translations: {
        en: 'Checkout / till',
        ru: 'Касса',
        de: 'Kasse',
        es: 'La caja',
        pt: 'A caixa',
        it: 'La cassa',
      },
    },
    {
      word: 'Le ticket de caisse',
      meaning: 'Le papier qui détaille les prix et prouve l’achat.',
      translations: {
        en: 'Receipt',
        ru: 'Чек',
        de: 'Kassenbon',
        es: 'El tique / recibo',
        pt: 'O talão / recibo',
        it: 'Lo scontrino',
      },
    },
    {
      word: 'La carte de fidélité',
      meaning: 'La carte du magasin qui permet d’accumuler des points ou des réductions.',
      translations: {
        en: 'Loyalty card',
        ru: 'Карта лояльности',
        de: 'Kundenkarte',
        es: 'Tarjeta de fidelización',
        pt: 'Cartão de cliente / fidelização',
        it: 'Carta fedeltà',
      },
    },
    {
      word: 'Avec ceci ? / Ce sera tout',
      meaning: 'Question du commerçant (« autre chose ? ») / réponse pour terminer.',
      translations: {
        en: 'Anything else? / That’ll be all',
        ru: 'Что-нибудь ещё? / Это всё',
        de: 'Sonst noch etwas? / Das wäre alles',
        es: '¿Algo más? / Eso es todo',
        pt: 'Mais alguma coisa? / É tudo',
        it: 'Altro? / Basta così',
      },
    },
  ],
  phrases: [
    {
      title: 'À la boulangerie et au marché',
      phrases: [
        'Bonjour, je voudrais une baguette tradition, pas trop cuite, s’il vous plaît.',
        'Je vais prendre un kilo de pommes et une barquette de fraises.',
        'Vous pouvez me couper quatre tranches de jambon, s’il vous plaît ?',
        'Elles sont bien mûres, ces pêches ?',
        'C’est pour manger aujourd’hui.',
      ],
    },
    {
      title: 'Au supermarché',
      phrases: [
        'Excusez-moi, où se trouve le rayon des pâtes, s’il vous plaît ?',
        'Est-ce que vous avez du lait sans lactose ?',
        'C’est combien le kilo ?',
        'Ce produit est en promotion aujourd’hui ?',
        'Je cherche des produits bio.',
      ],
    },
    {
      title: 'Terminer et passer en caisse',
      phrases: [
        'Ce sera tout, merci !',
        'Non, je n’ai pas la carte de fidélité.',
        'Je voudrais un sac, s’il vous plaît.',
        'Vous pouvez me donner le ticket de caisse ?',
        'Je règle sans contact.',
      ],
    },
  ],
  dialogues: [
    {
      title: 'À la boulangerie',
      turns: [
        { who: 'Boulangère', text: 'Bonjour ! Qu’est-ce que je vous sers ?' },
        {
          who: 'Client',
          text: 'Bonjour, une baguette tradition bien cuite et deux croissants, s’il vous plaît.',
        },
        { who: 'Boulangère', text: 'Voilà ! Et avec ceci ?' },
        { who: 'Client', text: 'Ce sera tout, merci ! Ça fait combien ?' },
        { who: 'Boulangère', text: 'Trois euros quatre-vingts.' },
        { who: 'Client', text: 'Je règle sans contact. Bonne journée !' },
      ],
    },
    {
      title: 'Au marché des fruits et légumes',
      turns: [
        { who: 'Marchand', text: 'Bonjour ! Vous désirez ?' },
        { who: 'Cliente', text: 'Bonjour ! Elles sont bien mûres, ces pêches ?' },
        { who: 'Marchand', text: 'Oui, parfaites pour manger aujourd’hui ! Elles sont locales.' },
        {
          who: 'Cliente',
          text: 'Alors je vais prendre un kilo de pêches et une barquette de fraises bio.',
        },
        { who: 'Marchand', text: 'Très bien. Autre chose avec ceci ?' },
        { who: 'Cliente', text: 'Non, ce sera tout, merci beaucoup !' },
      ],
    },
    {
      title: 'Chez le fromager',
      turns: [
        { who: 'Fromager', text: 'Bonjour ! Qu’est-ce qui vous ferait plaisir ?' },
        { who: 'Client', text: 'Je voudrais un morceau de comté, s’il vous plaît.' },
        { who: 'Fromager', text: 'Comme ça, environ 250 grammes ?' },
        { who: 'Client', text: 'Oui, c’est parfait ! Et un petit fromage de chèvre frais.' },
        { who: 'Fromager', text: 'Pour manger ce soir ou demain ?' },
        { who: 'Client', text: 'Pour ce soir, merci !' },
      ],
    },
    {
      title: 'Chercher un rayon au supermarché',
      turns: [
        {
          who: 'Cliente',
          text: 'Excusez-moi, où se trouve le rayon des pâtes et du riz, s’il vous plaît ?',
        },
        { who: 'Employé', text: 'Allée 5, juste après les sauces tomates.' },
        { who: 'Cliente', text: 'Merci ! Et est-ce que vous avez du lait sans lactose ?' },
        { who: 'Employé', text: 'Oui, au rayon frais bio, tout au fond du magasin à droite.' },
        { who: 'Cliente', text: 'Parfait, merci beaucoup !' },
      ],
    },
    {
      title: 'Passer à la caisse',
      turns: [
        { who: 'Caissière', text: 'Bonjour ! Vous avez la carte de fidélité ?' },
        {
          who: 'Client',
          text: 'Non, je ne l’ai pas. Il me faudrait un sac réutilisable, s’il vous plaît.',
        },
        { who: 'Caissière', text: 'Voilà un sac. Ça fait vingt-sept euros trente.' },
        { who: 'Client', text: 'Je paie par carte.' },
        { who: 'Caissière', text: 'Vous voulez le ticket de caisse ?' },
        { who: 'Client', text: 'Oui, s’il vous plaît. Merci et bonne journée !' },
      ],
    },
    {
      title: 'Vérifier une promotion',
      turns: [
        {
          who: 'Cliente',
          text: 'Excusez-moi, ce paquet de café était affiché en promotion dans le rayon.',
        },
        { who: 'Caissier', text: 'Laissez-moi vérifier… Ah oui, moins vingt pour cent !' },
        {
          who: 'Cliente',
          text: 'Merci beaucoup, j’ai aussi vérifié la date de péremption, tout est bon.',
        },
        { who: 'Caissier', text: 'J’ai appliqué la réduction. Ça fait quatorze euros vingt.' },
        { who: 'Cliente', text: 'Super, merci !' },
      ],
    },
  ],
  gapDialogues: [
    {
      title: 'À la boulangerie',
      wordBank: ['baguette', 'Avec ceci', 'Ce sera tout', 'ticket de caisse'],
      turns: [
        {
          who: 'Client',
          segments: ['Bonjour, je voudrais une ', ' tradition, s’il vous plaît.'],
          answers: ['baguette'],
        },
        { who: 'Boulangère', segments: ['La voilà ! ', ' ?'], answers: ['Avec ceci'] },
        { who: 'Client', segments: ['', ', merci !'], answers: ['Ce sera tout'] },
        {
          who: 'Boulangère',
          segments: ['Un euro trente. Vous voulez le ', ' ?'],
          answers: ['ticket de caisse'],
        },
      ],
    },
    {
      title: 'Au marché',
      wordBank: ['kilo', 'barquette', 'mûres', 'bio'],
      turns: [
        {
          who: 'Cliente',
          segments: ['Bonjour ! Elles sont bien ', ', ces pêches ?'],
          answers: ['mûres'],
        },
        { who: 'Marchand', segments: ['Oui, délicieuses et ', ' !'], answers: ['bio'] },
        {
          who: 'Cliente',
          segments: ['Alors un ', ' de pêches et une ', ' de fraises, s’il vous plaît.'],
          answers: ['kilo', 'barquette'],
        },
        { who: 'Marchand', segments: ['Très bien, voilà pour vous !'], answers: [] },
      ],
    },
    {
      title: 'Au supermarché',
      wordBank: ['rayon', 'carte de fidélité', 'sac réutilisable', 'caisse'],
      turns: [
        {
          who: 'Client',
          segments: ['Excusez-moi, où est le ', ' des pâtes ?'],
          answers: ['rayon'],
        },
        {
          who: 'Employé',
          segments: ['Allée 5, juste avant la ', '.'],
          answers: ['caisse'],
        },
        {
          who: 'Caissière',
          segments: ['Bonjour ! Vous avez la ', ' ?'],
          answers: ['carte de fidélité'],
        },
        {
          who: 'Client',
          segments: ['Non, mais je voudrais un ', ', s’il vous plaît.'],
          answers: ['sac réutilisable'],
        },
      ],
    },
  ],
};
