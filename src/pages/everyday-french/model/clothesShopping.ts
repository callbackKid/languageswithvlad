import { CLOTHES_SHOPPING_PATH } from '@/shared/config';

import type { EverydayLesson } from './types';

export const CLOTHES_SHOPPING_LESSON: EverydayLesson = {
  id: 'clothes-shopping',
  path: CLOTHES_SHOPPING_PATH,
  eyebrow: 'Magasin · A1–B1',
  title: 'Acheter des vêtements',
  cardSummary:
    'Demander sa taille ou sa pointure, essayer en cabine, demander une autre couleur et échanger un article, avec six dialogues.',
  intro:
    'Faites du shopping en magasin : demandez la bonne taille, essayez vos vêtements en cabine et gérez un échange ou un remboursement.',
  dialoguesTitle: 'Six dialogues pour s’entraîner',
  words: [
    {
      word: 'La taille',
      meaning: 'La mesure d’un vêtement (XS, S, M, L, XL ou 36, 38, 40…).',
      translations: {
        en: 'Clothing size',
        ru: 'Размер одежды',
        de: 'Kleidergröße',
        es: 'La talla',
        pt: 'O tamanho (de roupa)',
        it: 'La taglia',
      },
    },
    {
      word: 'La pointure',
      meaning: 'La taille spécifiquement pour les chaussures (ex. : je fais du 41).',
      translations: {
        en: 'Shoe size',
        ru: 'Размер обуви',
        de: 'Schuhgröße',
        es: 'El número de calzado',
        pt: 'O número (de calçado)',
        it: 'Il numero di scarpe',
      },
    },
    {
      word: 'Essayer',
      meaning: 'Mettre un vêtement ou des chaussures pour voir s’ils vont bien.',
      translations: {
        en: 'To try on',
        ru: 'Примерить',
        de: 'Anprobieren',
        es: 'Probarse',
        pt: 'Experimentar',
        it: 'Provare',
      },
    },
    {
      word: 'La cabine d’essayage',
      meaning: 'Le petit espace fermé où l’on essaie les vêtements.',
      translations: {
        en: 'Fitting room / changing room',
        ru: 'Примерочная',
        de: 'Umkleidekabine',
        es: 'El probador',
        pt: 'O provador',
        it: 'Il camerino',
      },
    },
    {
      word: 'Un pull / une chemise',
      meaning: 'Un vêtement chaud en maille / un haut à boutons et col.',
      translations: {
        en: 'Jumper / shirt',
        ru: 'Свитер / рубашка',
        de: 'Pullover / Hemd',
        es: 'Jersey / camisa',
        pt: 'Camisola / camisa',
        it: 'Maglione / camicia',
      },
    },
    {
      word: 'Un pantalon / un jean',
      meaning: 'Un vêtement pour les jambes / un pantalon en toile denim.',
      translations: {
        en: 'Trousers / jeans',
        ru: 'Брюки / джинсы',
        de: 'Hose / Jeans',
        es: 'Pantalón / vaqueros',
        pt: 'Calças / calças de ganga',
        it: 'Pantaloni / jeans',
      },
    },
    {
      word: 'Une robe / une jupe',
      meaning: 'Un vêtement d’une seule pièce / un vêtement qui part de la taille.',
      translations: {
        en: 'Dress / skirt',
        ru: 'Платье / юбка',
        de: 'Kleid / Rock',
        es: 'Vestido / falda',
        pt: 'Vestido / saia',
        it: 'Vestito / gonna',
      },
    },
    {
      word: 'Un manteau / une veste',
      meaning: 'Un vêtement long pour l’hiver / un vêtement plus court de mi-saison.',
      translations: {
        en: 'Coat / jacket',
        ru: 'Пальто / куртка (пиджак)',
        de: 'Mantel / Jacke',
        es: 'Abrigo / chaqueta',
        pt: 'Sobretudo / casaco',
        it: 'Cappotto / giacca',
      },
    },
    {
      word: 'Des chaussures / des baskets',
      meaning: 'Ce que l’on met aux pieds / des chaussures de sport ou décontractées.',
      translations: {
        en: 'Shoes / trainers',
        ru: 'Обувь / кроссовки',
        de: 'Schuhe / Turnschuhe',
        es: 'Zapatos / zapatillas',
        pt: 'Sapatos / ténis',
        it: 'Scarpe / scarpe da ginnastica',
      },
    },
    {
      word: 'Trop grand / trop petit',
      meaning: 'Qui ne correspond pas à sa taille (trop large ou trop juste).',
      translations: {
        en: 'Too big / too small',
        ru: 'Слишком большой / слишком маленький',
        de: 'Zu groß / zu klein',
        es: 'Demasiado grande / demasiado pequeño',
        pt: 'Grande demais / pequeno demais',
        it: 'Troppo grande / troppo piccolo',
      },
    },
    {
      word: 'Serré / ample',
      meaning: 'Qui colle au corps / qui laisse beaucoup d’aisance.',
      translations: {
        en: 'Tight / loose-fitting',
        ru: 'Узкий (тесный) / свободный',
        de: 'Eng / weit geschnitten',
        es: 'Ceñido / holgado',
        pt: 'Justo / largo',
        it: 'Stretto / ampio',
      },
    },
    {
      word: 'En coton / en laine',
      meaning: 'Deux matières courantes pour les vêtements.',
      translations: {
        en: 'Cotton / wool',
        ru: 'Из хлопка / из шерсти',
        de: 'Aus Baumwolle / aus Wolle',
        es: 'De algodón / de lana',
        pt: 'De algodão / de lã',
        it: 'Di cotone / di lana',
      },
    },
    {
      word: 'Les soldes / une réduction',
      meaning: 'La période de prix baissés / une remise sur le prix normal.',
      translations: {
        en: 'Sales / a discount',
        ru: 'Распродажа / скидка',
        de: 'Schlussverkauf / Rabatt',
        es: 'Rebajas / descuento',
        pt: 'Saldos / desconto',
        it: 'Saldi / sconto',
      },
    },
    {
      word: 'L’étiquette',
      meaning: 'Le petit carton attaché au vêtement qui indique le prix et la taille.',
      translations: {
        en: 'Price tag / label',
        ru: 'Бирка / этикетка',
        de: 'Preisschild / Etikett',
        es: 'La etiqueta',
        pt: 'A etiqueta',
        it: 'L’etichetta',
      },
    },
    {
      word: 'Un échange',
      meaning: 'Le fait de remplacer un article par une autre taille ou un autre modèle.',
      translations: {
        en: 'An exchange',
        ru: 'Обмен',
        de: 'Umtausch',
        es: 'Un cambio',
        pt: 'Uma troca',
        it: 'Un cambio',
      },
    },
    {
      word: 'Un remboursement',
      meaning: 'Le fait de récupérer son argent quand on rapporte un article.',
      translations: {
        en: 'A refund',
        ru: 'Возврат денег',
        de: 'Rückerstattung',
        es: 'Un reembolso / devolución',
        pt: 'Um reembolso',
        it: 'Un rimborso',
      },
    },
    {
      word: 'Un avoir',
      meaning: 'Un bon d’achat utilisable plus tard dans le même magasin.',
      translations: {
        en: 'Store credit',
        ru: 'Ваучер магазина (на сумму возврата)',
        de: 'Warengutschein',
        es: 'Un vale de tienda',
        pt: 'Um vale de loja',
        it: 'Un buono spesa',
      },
    },
    {
      word: 'Un paquet cadeau',
      meaning: 'Un joli emballage si le vêtement est pour offrir.',
      translations: {
        en: 'Gift wrap',
        ru: 'Подарочная упаковка',
        de: 'Geschenkverpackung',
        es: 'Envoltorio de regalo',
        pt: 'Embrulho de oferta',
        it: 'Confezione regalo',
      },
    },
  ],
  phrases: [
    {
      title: 'Chercher et demander la taille',
      phrases: [
        'Bonjour, je regarde juste, merci.',
        'Vous avez ce pull en taille M ?',
        'Vous l’avez dans une autre couleur ?',
        'Je fais du 39 en chaussures.',
        'C’est en coton ou en laine ?',
      ],
    },
    {
      title: 'Essayer en cabine',
      phrases: [
        'Je peux l’essayer ? Où sont les cabines d’essayage ?',
        'Il est un peu trop serré, je peux essayer la taille au-dessus ?',
        'Elle est trop grande, vous avez la taille en dessous ?',
        'Ça me va très bien, je le prends !',
        'Je vais réfléchir, merci beaucoup.',
      ],
    },
    {
      title: 'Payer, échanger ou rendre',
      phrases: [
        'Cet article est en solde ?',
        'Est-ce que je peux l’échanger si la taille ne convient pas ?',
        'Vous faites les remboursements ou seulement les avoirs ?',
        'J’ai le ticket de caisse, je voudrais échanger cette veste.',
        'Vous pourriez me faire un paquet cadeau, s’il vous plaît ?',
      ],
    },
  ],
  dialogues: [
    {
      title: 'Regarder et demander une taille',
      turns: [
        { who: 'Vendeuse', text: 'Bonjour ! Je peux vous aider ?' },
        {
          who: 'Client',
          text: 'Bonjour, je regarde juste, merci… En fait, vous avez ce pull en taille M ?',
        },
        { who: 'Vendeuse', text: 'Je regarde en réserve… Oui, le voilà !' },
        { who: 'Client', text: 'Super ! Est-ce que vous l’avez aussi en vert foncé ?' },
        { who: 'Vendeuse', text: 'Oui, il nous reste un M en vert. Vous voulez l’essayer ?' },
        { who: 'Client', text: 'Oui, avec plaisir !' },
      ],
    },
    {
      title: 'Dans la cabine d’essayage',
      turns: [
        { who: 'Cliente', text: 'Excusez-moi, où sont les cabines d’essayage, s’il vous plaît ?' },
        { who: 'Vendeur', text: 'Tout au fond à gauche. Alors, ce pantalon vous va ?' },
        {
          who: 'Cliente',
          text: 'Il est un peu trop serré à la taille. Vous avez la taille au-dessus ?',
        },
        { who: 'Vendeur', text: 'Bien sûr, je vous apporte le 40 tout de suite.' },
        { who: 'Cliente', text: 'Ah oui, celui-ci est beaucoup plus confortable ! Je le prends.' },
      ],
    },
    {
      title: 'Essayer des chaussures',
      turns: [
        {
          who: 'Client',
          text: 'Bonjour, j’aime beaucoup ces baskets blanches. Je peux les essayer ?',
        },
        { who: 'Vendeuse', text: 'Bien sûr ! Vous faites quelle pointure ?' },
        { who: 'Client', text: 'Je fais du 41 en général.' },
        { who: 'Vendeuse', text: 'Voici le 41. Comment vous vous sentez dedans ?' },
        {
          who: 'Client',
          text: 'Elles sont un peu trop petites au bout. Je pourrais essayer le 42 ?',
        },
        { who: 'Vendeuse', text: 'Tout de suite ! Ce modèle taille un peu petit.' },
      ],
    },
    {
      title: 'Demander la matière et les soldes',
      turns: [
        { who: 'Cliente', text: 'Bonjour, ce manteau est en laine ou en coton ?' },
        { who: 'Vendeuse', text: 'Il est à 80 % en laine, il tient vraiment chaud.' },
        {
          who: 'Cliente',
          text: 'Il est en solde ? Je ne vois pas le prix réduit sur l’étiquette.',
        },
        { who: 'Vendeuse', text: 'Oui, il y a une réduction de trente pour cent en caisse.' },
        { who: 'Cliente', text: 'Parfait, alors je vais l’essayer !' },
      ],
    },
    {
      title: 'Échanger un vêtement',
      turns: [
        {
          who: 'Client',
          text: 'Bonjour, j’ai acheté cette veste hier, mais elle est trop grande. Je peux l’échanger ?',
        },
        { who: 'Vendeur', text: 'Bien sûr ! Vous avez le ticket de caisse et l’étiquette ?' },
        { who: 'Client', text: 'Oui, tout est encore dessus.' },
        {
          who: 'Vendeur',
          text: 'Nous n’avons plus la taille en dessous. Vous préférez un avoir ou un remboursement ?',
        },
        { who: 'Client', text: 'Un remboursement, s’il vous plaît. Merci beaucoup !' },
      ],
    },
    {
      title: 'Acheter un cadeau',
      turns: [
        {
          who: 'Cliente',
          text: 'Bonjour, je vais prendre cette chemise en coton, s’il vous plaît.',
        },
        { who: 'Vendeuse', text: 'Très bien. C’est pour offrir ?' },
        { who: 'Cliente', text: 'Oui ! Vous pourriez me faire un paquet cadeau ?' },
        {
          who: 'Vendeuse',
          text: 'Avec plaisir ! Je mets aussi un ticket sans le prix pour un échange.',
        },
        { who: 'Cliente', text: 'C’est parfait, merci beaucoup !' },
      ],
    },
  ],
  gapDialogues: [
    {
      title: 'Essayer un pantalon',
      wordBank: ['essayer', 'cabine d’essayage', 'serré', 'taille'],
      turns: [
        {
          who: 'Cliente',
          segments: ['Bonjour, je peux ', ' ce pantalon ? Où est la ', ' ?'],
          answers: ['essayer', 'cabine d’essayage'],
        },
        { who: 'Vendeur', segments: ['Tout au fond à gauche. Alors, ça va ?'], answers: [] },
        {
          who: 'Cliente',
          segments: ['Il est un peu ', ', vous avez la ', ' au-dessus ?'],
          answers: ['serré', 'taille'],
        },
        { who: 'Vendeur', segments: ['Oui, je vous apporte ça tout de suite !'], answers: [] },
      ],
    },
    {
      title: 'Choisir des chaussures',
      wordBank: ['baskets', 'pointure', 'trop petit', 'en solde'],
      turns: [
        {
          who: 'Client',
          segments: ['Bonjour, ces ', ' sont ', ' ?'],
          answers: ['baskets', 'en solde'],
        },
        {
          who: 'Vendeuse',
          segments: ['Oui, à moins vingt pour cent ! Quelle est votre ', ' ?'],
          answers: ['pointure'],
        },
        {
          who: 'Client',
          segments: ['Je fais du 41… Ah, le 41 est un peu ', '.'],
          answers: ['trop petit'],
        },
        { who: 'Vendeuse', segments: ['Je vais vous chercher le 42 !'], answers: [] },
      ],
    },
    {
      title: 'Échanger ou offrir',
      wordBank: ['étiquette', 'échange', 'remboursement', 'paquet cadeau'],
      turns: [
        {
          who: 'Cliente',
          segments: ['Bonjour, vous pouvez me faire un ', ' pour cette chemise ?'],
          answers: ['paquet cadeau'],
        },
        { who: 'Vendeuse', segments: ['Bien sûr !'], answers: [] },
        {
          who: 'Cliente',
          segments: ['Si la taille ne va pas, on peut faire un ', ' ou un ', ' ?'],
          answers: ['échange', 'remboursement'],
        },
        {
          who: 'Vendeuse',
          segments: ['Les deux, pendant trente jours, tant que l’', ' est encore dessus.'],
          answers: ['étiquette'],
        },
      ],
    },
  ],
};
