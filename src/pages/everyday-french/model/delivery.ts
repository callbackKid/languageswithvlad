import { DELIVERY_PATH } from '@/shared/config';

import type { EverydayLesson } from './types';

export const DELIVERY_LESSON: EverydayLesson = {
  id: 'delivery',
  path: DELIVERY_PATH,
  eyebrow: 'Livraison · A2–B1',
  title: 'Commander et recevoir une livraison',
  cardSummary:
    'Passer commande, donner son adresse, le digicode et l’étage au livreur, ou récupérer un colis, avec six dialogues.',
  intro:
    'Commandez un repas ou un colis, guidez le livreur jusqu’à votre porte et gérez un retard ou un point relais.',
  dialoguesTitle: 'Six dialogues pour s’entraîner',
  words: [
    {
      word: 'Une commande',
      meaning: 'Ce que l’on a acheté ou demandé (un repas, des courses, un produit).',
      translations: {
        en: 'An order',
        ru: 'Заказ',
        de: 'Eine Bestellung',
        es: 'Un pedido',
        pt: 'Um pedido',
        it: 'Un ordine',
      },
    },
    {
      word: 'Un colis',
      meaning: 'Un paquet livré par la poste ou par un transporteur.',
      translations: {
        en: 'A parcel / package',
        ru: 'Посылка',
        de: 'Ein Paket',
        es: 'Un paquete',
        pt: 'Uma encomenda',
        it: 'Un pacco',
      },
    },
    {
      word: 'Un livreur / une livreuse',
      meaning: 'La personne qui apporte la commande ou le colis à domicile.',
      translations: {
        en: 'Courier / delivery person',
        ru: 'Курьер',
        de: 'Paketbote / Lieferant',
        es: 'Repartidor / repartidora',
        pt: 'Estafeta',
        it: 'Corriere / fattorino',
      },
    },
    {
      word: 'La livraison à domicile',
      meaning: 'Le fait de recevoir sa commande directement chez soi.',
      translations: {
        en: 'Home delivery',
        ru: 'Доставка на дом',
        de: 'Lieferung nach Hause',
        es: 'Entrega a domicilio',
        pt: 'Entrega ao domicílio',
        it: 'Consegna a domicilio',
      },
    },
    {
      word: 'Les frais de livraison',
      meaning: 'Le prix payé pour le transport de la commande.',
      translations: {
        en: 'Delivery fee',
        ru: 'Стоимость доставки',
        de: 'Lieferkosten / Versandkosten',
        es: 'Gastos de envío',
        pt: 'Portes de envio / taxa de entrega',
        it: 'Spese di consegna',
      },
    },
    {
      word: 'Le créneau horaire',
      meaning: 'La tranche d’heures prévue pour le passage du livreur (ex. : 14 h–16 h).',
      translations: {
        en: 'Delivery time slot',
        ru: 'Интервал доставки',
        de: 'Lieferzeitfenster',
        es: 'Franja horaria',
        pt: 'Faixa horária de entrega',
        it: 'Fascia oraria',
      },
    },
    {
      word: 'L’adresse / le code postal',
      meaning: 'Le numéro, la rue, la ville et les cinq chiffres qui identifient le lieu.',
      translations: {
        en: 'Address / postcode',
        ru: 'Адрес / почтовый индекс',
        de: 'Adresse / Postleitzahl',
        es: 'Dirección / código postal',
        pt: 'Morada / código postal',
        it: 'Indirizzo / codice postale',
      },
    },
    {
      word: 'Le bâtiment / l’escalier',
      meaning: 'La partie d’une résidence (bâtiment B) et l’accès aux étages.',
      translations: {
        en: 'Building / staircase',
        ru: 'Корпус / лестница',
        de: 'Gebäude / Treppenhaus',
        es: 'Edificio / escalera',
        pt: 'Edifício / escada',
        it: 'Edificio / scala',
      },
    },
    {
      word: 'Le digicode / le code d’entrée',
      meaning: 'Le code chiffré pour ouvrir la porte de l’immeuble.',
      translations: {
        en: 'Door entry code / keypad code',
        ru: 'Код домофона / код от подъезда',
        de: 'Türcode / Zugangscode',
        es: 'Código de entrada / del portal',
        pt: 'Código da porta / código de entrada',
        it: 'Codice del portone / codice d’ingresso',
      },
    },
    {
      word: 'L’interphone / la sonnette',
      meaning: 'L’appareil à l’entrée qui permet d’appeler un appartement.',
      translations: {
        en: 'Intercom / doorbell',
        ru: 'Домофон / звонок',
        de: 'Gegensprechanlage / Klingel',
        es: 'Portero automático / timbre',
        pt: 'Intercomunicador / campainha',
        it: 'Citofono / campanello',
      },
    },
    {
      word: 'Le rez-de-chaussée / l’étage',
      meaning: 'Le niveau de la rue / les niveaux au-dessus (1er, 2e étage…).',
      translations: {
        en: 'Ground floor / floor',
        ru: 'Первый этаж (на уровне улицы) / этаж',
        de: 'Erdgeschoss / Stockwerk',
        es: 'Planta baja / piso',
        pt: 'Rés do chão / andar',
        it: 'Piano terra / piano',
      },
    },
    {
      word: 'L’ascenseur',
      meaning: 'La cabine qui permet de monter aux étages sans prendre les escaliers.',
      translations: {
        en: 'Lift / elevator',
        ru: 'Лифт',
        de: 'Aufzug',
        es: 'Ascensor',
        pt: 'Elevador',
        it: 'Ascensore',
      },
    },
    {
      word: 'La boîte aux lettres',
      meaning: 'L’endroit où le facteur dépose le courrier et les petits colis.',
      translations: {
        en: 'Letterbox / mailbox',
        ru: 'Почтовый ящик',
        de: 'Briefkasten',
        es: 'Buzón',
        pt: 'Caixa de correio',
        it: 'Cassetta delle lettere',
      },
    },
    {
      word: 'Un point relais',
      meaning: 'Un commerce de quartier où l’on peut aller chercher son colis.',
      translations: {
        en: 'Parcel pick-up point',
        ru: 'Пункт выдачи',
        de: 'Paketshop / Abholstelle',
        es: 'Punto de recogida',
        pt: 'Ponto de recolha',
        it: 'Punto di ritiro',
      },
    },
    {
      word: 'Un avis de passage',
      meaning: 'Le papier laissé dans la boîte aux lettres quand vous étiez absent.',
      translations: {
        en: 'Missed delivery card',
        ru: 'Извещение о доставке',
        de: 'Benachrichtigungskarte',
        es: 'Aviso de llegada',
        pt: 'Aviso de entrega',
        it: 'Avviso di giacenza',
      },
    },
    {
      word: 'Signer / la signature',
      meaning: 'Écrire son nom pour confirmer que le colis a bien été remis.',
      translations: {
        en: 'To sign / signature',
        ru: 'Расписаться / подпись',
        de: 'Unterschreiben / Unterschrift',
        es: 'Firmar / firma',
        pt: 'Assinar / assinatura',
        it: 'Firmare / firma',
      },
    },
    {
      word: 'Un pourboire',
      meaning: 'Une petite somme donnée en plus pour remercier le livreur.',
      translations: {
        en: 'A tip',
        ru: 'Чаевые',
        de: 'Ein Trinkgeld',
        es: 'Una propina',
        pt: 'Uma gorjeta',
        it: 'Una mancia',
      },
    },
    {
      word: 'Endommagé / manquant',
      meaning: 'Un colis abîmé pendant le transport / un article qui n’est pas dans la commande.',
      translations: {
        en: 'Damaged / missing',
        ru: 'Повреждённый / отсутствующий',
        de: 'Beschädigt / fehlend',
        es: 'Dañado / que falta',
        pt: 'Danificado / em falta',
        it: 'Danneggiato / mancante',
      },
    },
  ],
  phrases: [
    {
      title: 'Passer commande et donner l’adresse',
      phrases: [
        'Bonjour, je voudrais commander pour une livraison à domicile.',
        'Mon adresse, c’est le 14, rue Victor-Hugo, 69002 Lyon.',
        'C’est au bâtiment B, au troisième étage, porte droite.',
        'Le digicode de la porte d’entrée est le 4829A.',
        'Sonnez à l’interphone au nom de Martin.',
      ],
    },
    {
      title: 'Guider le livreur',
      phrases: [
        'Allô ? Oui, je suis chez moi, je vous ouvre la porte !',
        'Je descends tout de suite devant l’immeuble.',
        'L’ascenseur est au fond du couloir à gauche.',
        'Vous pouvez laisser le colis devant la porte, s’il vous plaît.',
        'Merci beaucoup ! Tenez, c’est pour vous.',
      ],
    },
    {
      title: 'Point relais et soucis de livraison',
      phrases: [
        'Je ne suis pas chez moi, vous pouvez le déposer en point relais ?',
        'J’ai reçu un avis de passage, je viens récupérer mon colis.',
        'Excusez-moi, il manque un article dans ma commande.',
        'Le carton est un peu endommagé, je peux vérifier avant de signer ?',
        'Est-ce que je dois présenter une pièce d’identité ?',
      ],
    },
  ],
  dialogues: [
    {
      title: 'Commander et donner son adresse',
      turns: [
        { who: 'Restaurant', text: 'Allô, bonsoir ! Vous souhaitez commander ?' },
        {
          who: 'Client',
          text: 'Bonsoir ! Oui, deux pizzas margherita pour une livraison à domicile, s’il vous plaît.',
        },
        { who: 'Restaurant', text: 'Très bien. Quelle est votre adresse ?' },
        {
          who: 'Client',
          text: 'C’est le 14, rue Victor-Hugo, 69002 Lyon. Bâtiment B, troisième étage.',
        },
        { who: 'Restaurant', text: 'Est-ce qu’il y a un digicode ?' },
        {
          who: 'Client',
          text: 'Oui, c’est le 4829A, puis sonnez à l’interphone au nom de Martin.',
        },
        { who: 'Restaurant', text: 'C’est noté ! Le livreur arrivera dans trente minutes.' },
      ],
    },
    {
      title: 'Le livreur appelle devant l’immeuble',
      turns: [
        {
          who: 'Livreur',
          text: 'Allô, bonjour ! Je suis devant le 14, rue Victor-Hugo avec votre commande.',
        },
        { who: 'Client', text: 'Bonjour ! Vous avez le digicode de l’entrée ?' },
        { who: 'Livreur', text: 'Non, il n’était pas indiqué sur le ticket.' },
        {
          who: 'Client',
          text: 'C’est le 4829A. Ensuite, prenez l’ascenseur au fond du couloir jusqu’au troisième étage.',
        },
        { who: 'Livreur', text: 'Parfait, je monte tout de suite !' },
        { who: 'Client', text: 'Merci beaucoup ! Tenez, un petit pourboire pour vous.' },
      ],
    },
    {
      title: 'Recevoir un colis à la porte',
      turns: [
        { who: 'Livreur', text: 'Bonjour ! J’ai un colis pour madame Moreau.' },
        { who: 'Cliente', text: 'Bonjour, c’est bien moi !' },
        { who: 'Livreur', text: 'Vous pouvez signer ici, sur l’écran, s’il vous plaît ?' },
        { who: 'Cliente', text: 'Bien sûr, voilà ma signature.' },
        { who: 'Livreur', text: 'Merci beaucoup. Bonne journée à vous !' },
      ],
    },
    {
      title: 'Quand on n’est pas chez soi',
      turns: [
        {
          who: 'Livreur',
          text: 'Allô, bonjour ! Je sonne chez vous pour un colis, mais personne ne répond.',
        },
        {
          who: 'Client',
          text: 'Ah désolé, je suis au bureau ! Je pensais que le créneau était cet après-midi.',
        },
        { who: 'Livreur', text: 'Est-ce que je peux le laisser dans la boîte aux lettres ?' },
        { who: 'Client', text: 'Il est trop grand. Vous pouvez le déposer en point relais ?' },
        {
          who: 'Livreur',
          text: 'Oui, je le dépose à la librairie au coin de votre rue et je mets un avis de passage.',
        },
        { who: 'Client', text: 'Super, merci beaucoup !' },
      ],
    },
    {
      title: 'Récupérer un colis en point relais',
      turns: [
        {
          who: 'Client',
          text: 'Bonjour ! Je viens récupérer un colis, j’ai reçu un avis de passage.',
        },
        { who: 'Commerçant', text: 'Bonjour ! C’est à quel nom ?' },
        { who: 'Client', text: 'Martin, Paul Martin. Voici ma pièce d’identité.' },
        { who: 'Commerçant', text: 'Merci, je vais le chercher… Le voilà !' },
        { who: 'Client', text: 'Je dois signer quelque chose ?' },
        { who: 'Commerçant', text: 'Oui, juste ici. Merci et bonne journée !' },
      ],
    },
    {
      title: 'Signaler un colis endommagé',
      turns: [
        { who: 'Cliente', text: 'Excusez-moi, le carton est un peu endommagé sur le côté.' },
        {
          who: 'Livreur',
          text: 'Ah oui, en effet. Vous voulez vérifier le contenu avant de signer ?',
        },
        {
          who: 'Cliente',
          text: 'Oui, s’il vous plaît… La tasse est entière, mais il manque une assiette !',
        },
        {
          who: 'Livreur',
          text: 'Je vais noter « colis endommagé et article manquant » sur le bon de livraison.',
        },
        { who: 'Cliente', text: 'Merci beaucoup, comme ça je pourrai contacter le vendeur.' },
      ],
    },
  ],
  gapDialogues: [
    {
      title: 'Donner l’adresse et le digicode',
      wordBank: ['adresse', 'bâtiment', 'étage', 'digicode', 'interphone'],
      turns: [
        {
          who: 'Restaurant',
          segments: ['Quelle est votre ', ', s’il vous plaît ?'],
          answers: ['adresse'],
        },
        {
          who: 'Client',
          segments: ['14, rue Victor-Hugo, ', ' B, au troisième ', '.'],
          answers: ['bâtiment', 'étage'],
        },
        { who: 'Restaurant', segments: ['Il y a un code d’entrée ?'], answers: [] },
        {
          who: 'Client',
          segments: ['Oui, le ', ' est 4829A, puis sonnez à l’', '.'],
          answers: ['digicode', 'interphone'],
        },
      ],
    },
    {
      title: 'Le livreur arrive',
      wordBank: ['commande', 'ascenseur', 'rez-de-chaussée', 'pourboire'],
      turns: [
        {
          who: 'Livreur',
          segments: ['Bonjour ! Je suis au ', ' avec votre ', '.'],
          answers: ['rez-de-chaussée', 'commande'],
        },
        {
          who: 'Client',
          segments: ['Parfait ! L’', ' est au fond du couloir, montez au 4e.'],
          answers: ['ascenseur'],
        },
        { who: 'Livreur', segments: ['J’arrive tout de suite.'], answers: [] },
        {
          who: 'Client',
          segments: ['Merci ! Tenez, un petit ', ' pour vous.'],
          answers: ['pourboire'],
        },
      ],
    },
    {
      title: 'Au point relais',
      wordBank: ['avis de passage', 'point relais', 'colis', 'signer'],
      turns: [
        {
          who: 'Client',
          segments: ['Bonjour ! J’ai un ', ', mon ', ' a été déposé dans votre ', '.'],
          answers: ['avis de passage', 'colis', 'point relais'],
        },
        { who: 'Commerçant', segments: ['Bien sûr, voici votre paquet !'], answers: [] },
        { who: 'Client', segments: ['Est-ce que je dois ', ' ?'], answers: ['signer'] },
        { who: 'Commerçant', segments: ['Oui, juste ici. Bonne journée !'], answers: [] },
      ],
    },
  ],
};
