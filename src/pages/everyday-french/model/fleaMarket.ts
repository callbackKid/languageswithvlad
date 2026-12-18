import { FLEA_MARKET_PATH } from '@/shared/config';

import type { EverydayLesson } from './types';

export const FLEA_MARKET_LESSON: EverydayLesson = {
  id: 'flea-market',
  path: FLEA_MARKET_PATH,
  eyebrow: 'Aux puces · B1–B2',
  title: 'Aller au marché aux puces',
  cardSummary: 'Des mots utiles et cinq dialogues, pour chiner, poser des questions et négocier.',
  intro:
    'Chinez sur les stands, renseignez-vous sur l’état et l’époque d’un objet, puis négociez le prix.',
  words: [
    {
      word: 'Un marché aux puces / une brocante',
      meaning: 'Un marché où l’on vend des objets anciens ou d’occasion.',
    },
    {
      word: 'Chiner',
      meaning: 'Chercher des objets rares ou anciens en flânant sur les stands.',
    },
    {
      word: 'Un stand / un étal',
      meaning: 'L’emplacement où un vendeur expose ses objets.',
    },
    {
      word: 'Un brocanteur / une brocanteuse',
      meaning: 'Un commerçant qui achète et vend des objets anciens.',
    },
    {
      word: 'D’occasion / de seconde main',
      meaning: 'Qui a déjà servi, qui n’est pas neuf.',
    },
    {
      word: 'D’époque / authentique',
      meaning: 'Qui date vraiment de la période annoncée, pas une copie.',
    },
    {
      word: 'Une trouvaille / une pépite',
      meaning: 'Un objet rare ou intéressant trouvé par chance.',
    },
    {
      word: 'En bon état / abîmé',
      meaning: 'Bien conservé / qui a un défaut, une rayure ou un éclat.',
    },
    {
      word: 'Un défaut / un éclat',
      meaning: 'Une imperfection ou un petit morceau cassé, par exemple sur de la vaisselle.',
    },
    {
      word: 'Marchander / négocier',
      meaning: 'Discuter le prix avec le vendeur pour obtenir une réduction.',
    },
    {
      word: 'Faire un geste / faire un prix',
      meaning: 'Accorder une petite baisse de prix au client.',
    },
    {
      word: 'En espèces / de la monnaie',
      meaning: 'En billets et en pièces ; souvent préféré sur les brocantes.',
    },
  ],
  phrases: [
    {
      title: 'Se renseigner sur un objet',
      phrases: [
        'Bonjour, je peux regarder de plus près ?',
        'Ça date de quelle époque ?',
        'Est-ce que ça fonctionne encore ?',
        'Il y a un petit éclat ici, non ?',
      ],
    },
    {
      title: 'Demander et négocier le prix',
      phrases: [
        'Vous la faites à combien, cette lampe ?',
        'C’est votre dernier prix ?',
        'Vous pourriez faire un petit geste ?',
        'Si je prends les deux, vous me faites un prix ?',
      ],
    },
    {
      title: 'Conclure ou passer son chemin',
      phrases: [
        'D’accord, je la prends !',
        'Vous prenez la carte ou seulement les espèces ?',
        'Je vais faire un tour et je réfléchis, merci.',
        'Vous avez du papier journal pour l’emballer ?',
      ],
    },
  ],
  dialogues: [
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
};
