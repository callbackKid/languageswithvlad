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
    },
    { word: 'Un allongé', meaning: 'Un expresso avec plus d’eau.' },
    { word: 'Un café crème', meaning: 'Un café avec du lait chaud.' },
    {
      word: 'Sur place / à emporter',
      meaning: 'Pour boire au café / pour partir avec sa boisson.',
    },
    {
      word: 'Une bière pression / en bouteille',
      meaning: 'Une bière servie au fût / dans une bouteille.',
    },
    { word: 'Un demi / une pinte', meaning: '25 cl / généralement 50 cl, en France.' },
    { word: 'Une blonde / une ambrée', meaning: 'Deux types de bière, de couleurs différentes.' },
    { word: 'Sans alcool', meaning: 'Pour demander une autre option : une bière sans alcool.' },
    {
      word: 'Un verre / une carafe d’eau',
      meaning: 'Une petite quantité pour une personne / de l’eau à partager.',
    },
    { word: 'Tiède', meaning: 'Ni vraiment chaud ni froid.' },
    { word: 'L’addition', meaning: 'Ce qu’il faut payer à la fin.' },
    { word: 'Par carte / en espèces', meaning: 'Avec une carte / avec des pièces et des billets.' },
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
};
