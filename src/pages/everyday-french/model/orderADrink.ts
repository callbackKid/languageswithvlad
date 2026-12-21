import { ORDER_A_DRINK_PATH } from '@/shared/config';

import type { EverydayLesson } from './types';

export const ORDER_A_DRINK_LESSON: EverydayLesson = {
  id: 'drinks',
  path: ORDER_A_DRINK_PATH,
  eyebrow: 'Au café · B1–B2',
  title: 'Commander une boisson',
  cardSummary: 'Des mots utiles et sept dialogues, de la commande à l’addition.',
  intro: 'Choisissez votre boisson, précisez votre commande et réglez l’addition.',
  dialoguesTitle: 'Sept dialogues pour s’entraîner',
  words: [
    {
      word: 'Un expresso / un café serré',
      meaning: 'Un petit café ; le serré contient encore moins d’eau.',
      translations: {
        en: 'Espresso / strong short espresso',
        ru: 'Эспрессо / крепкий короткий эспрессо',
        de: 'Espresso / starker, kurzer Espresso',
        es: 'Café solo / café corto muy cargado',
        pt: 'Café expresso / café curto e forte',
        it: 'Espresso / caffè ristretto',
      },
    },
    {
      word: 'Un allongé',
      meaning: 'Un expresso avec plus d’eau.',
      translations: {
        en: 'Long black / diluted espresso',
        ru: 'Эспрессо лунго / американо',
        de: 'Verlängerter Espresso',
        es: 'Café largo / americano',
        pt: 'Café cheio / abatanado',
        it: 'Caffè lungo / americano',
      },
    },
    {
      word: 'Un café crème',
      meaning: 'Un café avec du lait chaud.',
      translations: {
        en: 'Coffee with steamed milk',
        ru: 'Кофе с горячим молоком',
        de: 'Kaffee mit heißer Milch',
        es: 'Café con leche',
        pt: 'Café com leite quente',
        it: 'Caffè con latte caldo',
      },
    },
    {
      word: 'Sur place / à emporter',
      meaning: 'Pour boire au café / pour partir avec sa boisson.',
      translations: {
        en: 'To stay / to take away',
        ru: 'Здесь / с собой',
        de: 'Zum Hiertrinken / zum Mitnehmen',
        es: 'Para tomar aquí / para llevar',
        pt: 'Para consumir aqui / para levar',
        it: 'Qui / da asporto',
      },
    },
    {
      word: 'Une bière pression / en bouteille',
      meaning: 'Une bière servie au fût / dans une bouteille.',
      translations: {
        en: 'Draught beer / bottled beer',
        ru: 'Разливное пиво / пиво в бутылке',
        de: 'Bier vom Fass / Flaschenbier',
        es: 'Cerveza de barril / en botella',
        pt: 'Cerveja à pressão / em garrafa',
        it: 'Birra alla spina / in bottiglia',
      },
    },
    {
      word: 'Un demi / une pinte',
      meaning: '25 cl / généralement 50 cl, en France.',
      translations: {
        en: 'Small beer (250 ml) / pint (500 ml)',
        ru: 'Маленькое пиво (250 мл) / пинта (500 мл)',
        de: 'Kleines Bier (250 ml) / großes Bier (500 ml)',
        es: 'Caña (250 ml) / pinta (500 ml)',
        pt: 'Cerveja pequena (250 ml) / caneca (500 ml)',
        it: 'Birra piccola (250 ml) / pinta (500 ml)',
      },
    },
    {
      word: 'Une blonde / une ambrée',
      meaning: 'Deux types de bière, de couleurs différentes.',
      translations: {
        en: 'Blonde beer / amber beer',
        ru: 'Светлое пиво / янтарное пиво',
        de: 'Helles Bier / bernsteinfarbenes Bier',
        es: 'Cerveza rubia / cerveza ámbar',
        pt: 'Cerveja loira / cerveja âmbar',
        it: 'Birra chiara / birra ambrata',
      },
    },
    {
      word: 'Sans alcool',
      meaning: 'Pour demander une autre option : une bière sans alcool.',
      translations: {
        en: 'Alcohol-free / non-alcoholic',
        ru: 'Без алкоголя',
        de: 'Alkoholfrei',
        es: 'Sin alcohol',
        pt: 'Sem álcool',
        it: 'Analcolico / senza alcol',
      },
    },
    {
      word: 'Un verre / une carafe d’eau',
      meaning: 'Une petite quantité pour une personne / de l’eau à partager.',
      translations: {
        en: 'A glass / a jug of tap water',
        ru: 'Стакан / графин воды',
        de: 'Ein Glas / eine Karaffe Leitungswasser',
        es: 'Un vaso / una jarra de agua del grifo',
        pt: 'Um copo / um jarro de água da torneira',
        it: 'Un bicchiere / una caraffa d’acqua',
      },
    },
    {
      word: 'Tiède',
      meaning: 'Ni vraiment chaud ni froid.',
      translations: {
        en: 'Lukewarm',
        ru: 'Чуть тёплый',
        de: 'Lauwarm',
        es: 'Tibio',
        pt: 'Morno',
        it: 'Tiepido',
      },
    },
    {
      word: 'L’addition',
      meaning: 'Ce qu’il faut payer à la fin.',
      translations: {
        en: 'The bill / the check',
        ru: 'Счёт',
        de: 'Die Rechnung',
        es: 'La cuenta',
        pt: 'A conta',
        it: 'Il conto',
      },
    },
    {
      word: 'Par carte / en espèces',
      meaning: 'Avec une carte / avec des pièces et des billets.',
      translations: {
        en: 'By card / in cash',
        ru: 'Картой / наличными',
        de: 'Mit Karte / bar',
        es: 'Con tarjeta / en efectivo',
        pt: 'Com cartão / em dinheiro',
        it: 'Con carta / in contanti',
      },
    },
  ],
  phrases: [
    {
      title: 'Commander et préciser',
      phrases: [
        'Je voudrais un allongé à emporter, s’il vous plaît.',
        'Qu’est-ce que vous avez comme bières pression ?',
        'Vous avez une bière sans alcool ?',
        'Pourriez-vous nous apporter une carafe d’eau, s’il vous plaît ?',
      ],
    },
    {
      title: 'Signaler un problème',
      phrases: [
        'Excusez-moi, j’avais commandé un demi, pas une pinte.',
        'Mon café est tiède. Pourriez-vous le réchauffer, s’il vous plaît ?',
      ],
    },
    {
      title: 'Régler',
      phrases: [
        'Ça fait combien, s’il vous plaît ?',
        'L’addition, s’il vous plaît.',
        'Je peux payer par carte ?',
        'On peut payer séparément ?',
      ],
    },
  ],
  dialogues: [
    {
      title: 'Un café à emporter',
      turns: [
        { who: 'Serveur', text: 'Bonjour, vous désirez ?' },
        { who: 'Client', text: 'Bonjour, je voudrais un allongé, s’il vous plaît.' },
        { who: 'Serveur', text: 'Sur place ou à emporter ?' },
        { who: 'Client', text: 'À emporter. Ça fait combien ?' },
        { who: 'Serveur', text: 'Deux euros quatre-vingts.' },
        { who: 'Client', text: 'Je peux payer par carte ?' },
        { who: 'Serveur', text: 'Bien sûr. Vous pouvez poser votre carte ici.' },
      ],
    },
    {
      title: 'Une bière en terrasse et de l’eau',
      turns: [
        { who: 'Client', text: 'Bonjour, qu’est-ce que vous avez comme bières pression ?' },
        { who: 'Serveur', text: 'Une blonde et une ambrée. Un demi ou une pinte ?' },
        {
          who: 'Client',
          text: 'Une pinte de blonde, s’il vous plaît. Vous avez aussi une bière sans alcool ?',
        },
        { who: 'Serveur', text: 'Oui, en bouteille.' },
        { who: 'Client', text: 'Alors une de chaque, et une carafe d’eau, s’il vous plaît.' },
      ],
    },
    {
      title: 'Ce n’est pas la bonne commande',
      turns: [
        {
          who: 'Client',
          text: 'Excusez-moi, j’avais commandé un demi, mais vous m’avez apporté une pinte.',
        },
        {
          who: 'Serveur',
          text: 'Pardon, je me suis trompé. Je vous apporte un demi tout de suite.',
        },
        { who: 'Client', text: 'Merci beaucoup.' },
      ],
    },
    {
      title: 'Le café est tiède',
      turns: [
        {
          who: 'Client',
          text: 'Excusez-moi, mon café est tiède. Pourriez-vous le réchauffer, s’il vous plaît ?',
        },
        { who: 'Serveur', text: 'Bien sûr. Je vous le rapporte dans un instant.' },
        { who: 'Client', text: 'Merci !' },
      ],
    },
    {
      title: 'Demander l’addition et payer séparément',
      turns: [
        { who: 'Client', text: 'L’addition, s’il vous plaît. On peut payer séparément ?' },
        { who: 'Serveur', text: 'Oui, bien sûr. Vous payez comment ?' },
        { who: 'Client', text: 'Par carte pour moi, et en espèces pour mon ami.' },
        { who: 'Serveur', text: 'Très bien. Merci et bonne journée !' },
      ],
    },
    {
      title: 'Au café : bière sans alcool',
      turns: [
        { who: 'Client', text: 'Auriez-vous une bière sans alcool ?' },
        { who: 'Serveur', text: 'Oui.' },
        { who: 'Client', text: 'Génial ! Une, s’il vous plaît.' },
        { who: 'Variante', text: 'J’en prends une, s’il vous plaît.' },
      ],
    },
    {
      title: 'Au café : deuxième situation',
      turns: [
        { who: 'Client', text: 'Auriez-vous une bière sans alcool ?' },
        { who: 'Serveur', text: 'Non.' },
        { who: 'Client', text: 'Bien, dans ce cas, je prends de la vodka !' },
      ],
    },
  ],
  gapDialogues: [
    {
      title: 'Un café à emporter',
      wordBank: ['allongé', 'à emporter', 'par carte', 'en espèces'],
      turns: [
        { who: 'Serveur', segments: ['Bonjour, vous désirez ?'], answers: [] },
        {
          who: 'Client',
          segments: ['Bonjour, je voudrais un ', ', s’il vous plaît.'],
          answers: ['allongé'],
        },
        { who: 'Serveur', segments: ['Sur place ou ', ' ?'], answers: ['à emporter'] },
        {
          who: 'Client',
          segments: ['À emporter. Je peux payer ', ' ou seulement ', ' ?'],
          answers: ['par carte', 'en espèces'],
        },
        { who: 'Serveur', segments: ['Par carte sans problème !'], answers: [] },
      ],
    },
    {
      title: 'En terrasse entre amis',
      wordBank: ['bières pression', 'pinte', 'sans alcool', 'carafe d’eau'],
      turns: [
        {
          who: 'Client',
          segments: ['Bonjour, qu’est-ce que vous avez comme ', ' ?'],
          answers: ['bières pression'],
        },
        {
          who: 'Serveur',
          segments: ['Une blonde et une ambrée. Un demi ou une ', ' ?'],
          answers: ['pinte'],
        },
        {
          who: 'Client',
          segments: ['Une pinte de blonde, et vous avez aussi une bière ', ' ?'],
          answers: ['sans alcool'],
        },
        { who: 'Serveur', segments: ['Oui, en bouteille.'], answers: [] },
        {
          who: 'Client',
          segments: ['Parfait, une de chaque et une ', ', s’il vous plaît.'],
          answers: ['carafe d’eau'],
        },
      ],
    },
    {
      title: 'Un petit problème et l’addition',
      wordBank: ['demi', 'café crème', 'tiède', 'addition'],
      turns: [
        {
          who: 'Client',
          segments: ['Excusez-moi, j’avais commandé un ', ', pas une pinte.'],
          answers: ['demi'],
        },
        { who: 'Serveur', segments: ['Pardon, je vous change ça tout de suite.'], answers: [] },
        {
          who: 'Client',
          segments: ['Et mon ', ' est un peu ', '. Vous pourriez le réchauffer ?'],
          answers: ['café crème', 'tiède'],
        },
        { who: 'Serveur', segments: ['Bien sûr, j’arrive tout de suite.'], answers: [] },
        {
          who: 'Client',
          segments: ['Merci ! Et ensuite, on pourra avoir l’', ', s’il vous plaît.'],
          answers: ['addition'],
        },
      ],
    },
  ],
};
