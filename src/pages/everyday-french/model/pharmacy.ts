import { PHARMACY_PATH } from '@/shared/config';

import type { EverydayLesson } from './types';

export const PHARMACY_LESSON: EverydayLesson = {
  id: 'pharmacy',
  path: PHARMACY_PATH,
  eyebrow: 'Santé · A2–B1',
  title: 'Aller à la pharmacie',
  cardSummary:
    'Décrire ses symptômes, demander un médicament avec ou sans ordonnance et comprendre la posologie, avec six dialogues.',
  intro:
    'Expliquez vos symptômes au pharmacien, demandez un traitement adapté et vérifiez comment prendre vos médicaments.',
  dialoguesTitle: 'Six dialogues pour s’entraîner',
  words: [
    {
      word: 'Une pharmacie / un pharmacien',
      meaning: 'Le lieu où l’on achète des médicaments / le professionnel de santé qui conseille.',
      translations: {
        en: 'Pharmacy / pharmacist',
        ru: 'Аптека / фармацевт',
        de: 'Apotheke / Apotheker',
        es: 'Farmacia / farmacéutico',
        pt: 'Farmácia / farmacêutico',
        it: 'Farmacia / farmacista',
      },
    },
    {
      word: 'Une ordonnance',
      meaning: 'Le document écrit par un médecin pour obtenir certains médicaments.',
      translations: {
        en: 'Prescription',
        ru: 'Рецепт врача',
        de: 'Rezept',
        es: 'Receta médica',
        pt: 'Receita médica',
        it: 'Ricetta medica',
      },
    },
    {
      word: 'Sans ordonnance',
      meaning: 'Un médicament que l’on peut acheter librement, sans prescription médicale.',
      translations: {
        en: 'Over the counter / without a prescription',
        ru: 'Без рецепта',
        de: 'Rezeptfrei',
        es: 'Sin receta',
        pt: 'Sem receita médica',
        it: 'Senza ricetta / da banco',
      },
    },
    {
      word: 'Un médicament / un générique',
      meaning: 'Un produit pour soigner / une version équivalente et souvent moins chère.',
      translations: {
        en: 'Medicine / generic version',
        ru: 'Лекарство / дженерик',
        de: 'Medikament / Generikum',
        es: 'Medicamento / genérico',
        pt: 'Medicamento / genérico',
        it: 'Medicinale / generico',
      },
    },
    {
      word: 'La carte Vitale',
      meaning: 'La carte d’assurance maladie en France pour le remboursement des soins.',
      translations: {
        en: 'French health insurance card',
        ru: 'Французская карта медстрахования',
        de: 'Französische Krankenversicherungskarte',
        es: 'Tarjeta sanitaria francesa',
        pt: 'Cartão de seguro de saúde francês',
        it: 'Tessera sanitaria francese',
      },
    },
    {
      word: 'La posologie',
      meaning: 'La dose à prendre et la fréquence (combien de fois par jour).',
      translations: {
        en: 'Dosage instructions',
        ru: 'Дозировка / схема приёма',
        de: 'Dosierung / Einnahmevorschrift',
        es: 'Posología / dosis',
        pt: 'Posologia / dosagem',
        it: 'Posologia / dosaggio',
      },
    },
    {
      word: 'Un comprimé / une gélule',
      meaning: 'Un médicament solide à avaler avec un verre d’eau.',
      translations: {
        en: 'Tablet / capsule',
        ru: 'Таблетка / капсула',
        de: 'Tablette / Kapsel',
        es: 'Comprimido / cápsula',
        pt: 'Comprimido / cápsula',
        it: 'Compressa / capsula',
      },
    },
    {
      word: 'Un sirop / des pastilles',
      meaning: 'Un liquide pour la toux / de petits comprimés à sucer pour la gorge.',
      translations: {
        en: 'Cough syrup / throat lozenges',
        ru: 'Сироп от кашля / пастилки для горла',
        de: 'Hustensaft / Halspastillen',
        es: 'Jarabe / pastillas para la garganta',
        pt: 'Xarope / pastilhas para a garganta',
        it: 'Sciroppo / pastiglie per la gola',
      },
    },
    {
      word: 'Une pommade / une crème',
      meaning: 'Un produit à appliquer sur la peau (piqûre, brûlure, douleur).',
      translations: {
        en: 'Ointment / cream',
        ru: 'Мазь / крем',
        de: 'Salbe / Creme',
        es: 'Pomada / crema',
        pt: 'Pomada / creme',
        it: 'Pomata / crema',
      },
    },
    {
      word: 'Un pansement / un désinfectant',
      meaning: 'Pour protéger une petite plaie / pour nettoyer une blessure.',
      translations: {
        en: 'Plaster (bandage) / antiseptic',
        ru: 'Пластырь / антисептик',
        de: 'Pflaster / Desinfektionsmittel',
        es: 'Tirita / desinfectante',
        pt: 'Penso rápido / desinfetante',
        it: 'Cerotto / disinfettante',
      },
    },
    {
      word: 'Un rhume / la fièvre',
      meaning: 'Nez qui coule et éternuements / température du corps élevée.',
      translations: {
        en: 'A cold / fever',
        ru: 'Простуда (насморк) / температура',
        de: 'Erkältung / Fieber',
        es: 'Resfriado / fiebre',
        pt: 'Constipação / febre',
        it: 'Raffreddore / febbre',
      },
    },
    {
      word: 'La toux / le mal de gorge',
      meaning: 'Quand on tousse / quand avaler fait mal.',
      translations: {
        en: 'Cough / sore throat',
        ru: 'Кашель / боль в горле',
        de: 'Husten / Halsschmerzen',
        es: 'Tos / dolor de garganta',
        pt: 'Tosse / dor de garganta',
        it: 'Tosse / mal di gola',
      },
    },
    {
      word: 'Le mal de tête / la migraine',
      meaning: 'Une douleur dans la tête, légère ou très forte.',
      translations: {
        en: 'Headache / migraine',
        ru: 'Головная боль / мигрень',
        de: 'Kopfschmerzen / Migräne',
        es: 'Dolor de cabeza / migraña',
        pt: 'Dor de cabeça / enxaqueca',
        it: 'Mal di testa / emicrania',
      },
    },
    {
      word: 'Une allergie',
      meaning: 'Une réaction du corps (pollen, poussière, médicament, aliment).',
      translations: {
        en: 'An allergy',
        ru: 'Аллергия',
        de: 'Eine Allergie',
        es: 'Una alergia',
        pt: 'Uma alergia',
        it: 'Un’allergia',
      },
    },
    {
      word: 'Des effets secondaires',
      meaning: 'Des réactions indésirables possibles d’un médicament (somnolence…).',
      translations: {
        en: 'Side effects',
        ru: 'Побочные эффекты',
        de: 'Nebenwirkungen',
        es: 'Efectos secundarios',
        pt: 'Efeitos secundários',
        it: 'Effetti collaterali',
      },
    },
    {
      word: 'Avant / pendant les repas',
      meaning: 'Le moment indiqué pour prendre un traitement.',
      translations: {
        en: 'Before / with meals',
        ru: 'До / во время еды',
        de: 'Vor / zu den Mahlzeiten',
        es: 'Antes / durante las comidas',
        pt: 'Antes / durante as refeições',
        it: 'Prima / durante i pasti',
      },
    },
    {
      word: 'Matin, midi et soir',
      meaning: 'Trois fois par jour, au rythme des repas.',
      translations: {
        en: 'Morning, noon and evening',
        ru: 'Утром, днём и вечером',
        de: 'Morgens, mittags und abends',
        es: 'Mañana, mediodía y noche',
        pt: 'Manhã, meio-dia e noite',
        it: 'Mattina, mezzogiorno e sera',
      },
    },
    {
      word: 'Une pharmacie de garde',
      meaning: 'Une pharmacie ouverte la nuit, le dimanche ou un jour férié.',
      translations: {
        en: 'On-duty (out-of-hours) pharmacy',
        ru: 'Дежурная аптека',
        de: 'Notdienstapotheke',
        es: 'Farmacia de guardia',
        pt: 'Farmácia de serviço',
        it: 'Farmacia di turno',
      },
    },
  ],
  phrases: [
    {
      title: 'Expliquer ses symptômes',
      phrases: [
        'Bonjour, j’ai mal à la gorge et je tousse depuis deux jours.',
        'J’ai un gros rhume et un peu de fièvre.',
        'J’ai très mal à la tête, qu’est-ce que vous me conseillez ?',
        'Je fais une allergie au pollen, j’ai les yeux qui piquent.',
        'Je me suis coupé le doigt, j’ai besoin d’un désinfectant et de pansements.',
      ],
    },
    {
      title: 'Avec ou sans ordonnance',
      phrases: [
        'Bonjour, j’ai une ordonnance de mon médecin.',
        'Voici ma carte Vitale et ma carte de mutuelle.',
        'Est-ce qu’on peut l’avoir sans ordonnance ?',
        'Vous pouvez me donner le générique, s’il vous plaît ?',
        'Je suis allergique à la pénicilline.',
      ],
    },
    {
      title: 'Comprendre la posologie',
      phrases: [
        'Combien de comprimés je dois prendre par jour ?',
        'Je le prends avant ou pendant les repas ?',
        'Pendant combien de jours dure le traitement ?',
        'Est-ce qu’il y a des effets secondaires ?',
        'Est-ce que je peux conduire après l’avoir pris ?',
      ],
    },
  ],
  dialogues: [
    {
      title: 'Un rhume et un mal de gorge',
      turns: [
        { who: 'Pharmacienne', text: 'Bonjour ! Qu’est-ce qui vous amène ?' },
        {
          who: 'Client',
          text: 'Bonjour, j’ai un gros rhume et mal à la gorge depuis hier.',
        },
        { who: 'Pharmacienne', text: 'Est-ce que vous avez de la fièvre ?' },
        {
          who: 'Client',
          text: 'Un petit peu, autour de 38 degrés. Vous avez quelque chose sans ordonnance ?',
        },
        {
          who: 'Pharmacienne',
          text: 'Oui, je vous conseille ces pastilles pour la gorge et un spray pour le nez.',
        },
        { who: 'Client', text: 'Très bien, je les prends. Merci beaucoup !' },
      ],
    },
    {
      title: 'Venir avec une ordonnance',
      turns: [
        { who: 'Cliente', text: 'Bonjour, j’ai une ordonnance de mon médecin.' },
        { who: 'Pharmacien', text: 'Bonjour ! Vous avez votre carte Vitale ?' },
        { who: 'Cliente', text: 'Oui, la voilà. Le générique me convient très bien.' },
        {
          who: 'Pharmacien',
          text: 'Parfait. Pour la posologie : un comprimé matin et soir pendant les repas.',
        },
        { who: 'Cliente', text: 'Pendant combien de jours ?' },
        { who: 'Pharmacien', text: 'Pendant sept jours, même si vous vous sentez mieux avant.' },
      ],
    },
    {
      title: 'Mal de tête et dosage',
      turns: [
        { who: 'Client', text: 'Bonjour, j’ai très mal à la tête depuis ce matin.' },
        {
          who: 'Pharmacienne',
          text: 'Je peux vous donner du paracétamol en comprimés. Vous avez des allergies ?',
        },
        {
          who: 'Client',
          text: 'Non, aucune allergie. Combien de comprimés je peux prendre par jour ?',
        },
        {
          who: 'Pharmacienne',
          text: 'Un comprimé toutes les six heures, et pas plus de trois par jour.',
        },
        { who: 'Client', text: 'D’accord, c’est très clair. Merci !' },
      ],
    },
    {
      title: 'Une allergie au pollen',
      turns: [
        {
          who: 'Cliente',
          text: 'Bonjour, je fais une allergie au pollen et j’éternue tout le temps.',
        },
        {
          who: 'Pharmacien',
          text: 'Voici un antihistaminique sans ordonnance : une gélule par jour le soir.',
        },
        { who: 'Cliente', text: 'Est-ce qu’il y a des effets secondaires ? Je peux conduire ?' },
        {
          who: 'Pharmacien',
          text: 'Il peut provoquer un peu de somnolence, c’est pour ça qu’il vaut mieux le prendre le soir.',
        },
        { who: 'Cliente', text: 'Merci pour le conseil !' },
      ],
    },
    {
      title: 'Une petite blessure',
      turns: [
        {
          who: 'Client',
          text: 'Bonjour, je me suis coupé le doigt en cuisinant. Il me faudrait un désinfectant.',
        },
        {
          who: 'Pharmacienne',
          text: 'Voici un désinfectant en spray qui ne pique pas, et une boîte de pansements.',
        },
        { who: 'Client', text: 'Et vous auriez aussi une pommade pour une piqûre d’insecte ?' },
        {
          who: 'Pharmacienne',
          text: 'Oui, cette crème apaisante fonctionne très bien. Appliquez-la deux fois par jour.',
        },
        { who: 'Client', text: 'Parfait, merci beaucoup !' },
      ],
    },
    {
      title: 'Un sirop pour la toux',
      turns: [
        { who: 'Cliente', text: 'Bonjour, je tousse beaucoup, surtout la nuit.' },
        { who: 'Pharmacien', text: 'C’est une toux sèche ou une toux grasse ?' },
        { who: 'Cliente', text: 'Plutôt une toux sèche, qui irrite la gorge.' },
        {
          who: 'Pharmacien',
          text: 'Alors je vous conseille ce sirop : une cuillère matin, midi et soir.',
        },
        {
          who: 'Cliente',
          text: 'Merci ! Si ça ne passe pas d’ici trois jours, j’irai voir un médecin.',
        },
      ],
    },
  ],
  gapDialogues: [
    {
      title: 'Avec une ordonnance',
      wordBank: ['ordonnance', 'carte Vitale', 'générique', 'posologie', 'comprimés'],
      turns: [
        {
          who: 'Cliente',
          segments: ['Bonjour, voici mon ', ' et ma ', '.'],
          answers: ['ordonnance', 'carte Vitale'],
        },
        { who: 'Pharmacien', segments: ['Merci. Vous acceptez le ', ' ?'], answers: ['générique'] },
        {
          who: 'Cliente',
          segments: ['Oui, bien sûr. Quelle est la ', ' ?'],
          answers: ['posologie'],
        },
        {
          who: 'Pharmacien',
          segments: ['Deux ', ' par jour pendant les repas, durant cinq jours.'],
          answers: ['comprimés'],
        },
      ],
    },
    {
      title: 'Un gros rhume',
      wordBank: ['rhume', 'fièvre', 'mal de gorge', 'pastilles', 'sans ordonnance'],
      turns: [
        {
          who: 'Client',
          segments: ['Bonjour, j’ai un gros ', ', de la ', ' et un ', '.'],
          answers: ['rhume', 'fièvre', 'mal de gorge'],
        },
        {
          who: 'Pharmacienne',
          segments: ['Je peux vous proposer ces ', ' pour la gorge, disponibles ', '.'],
          answers: ['pastilles', 'sans ordonnance'],
        },
        { who: 'Client', segments: ['Parfait, merci beaucoup !'], answers: [] },
      ],
    },
    {
      title: 'Allergie et petits soins',
      wordBank: ['allergie', 'effets secondaires', 'désinfectant', 'pansement', 'pommade'],
      turns: [
        {
          who: 'Cliente',
          segments: ['Bonjour, j’ai une ', ' au pollen. Ce médicament a des ', ' ?'],
          answers: ['allergie', 'effets secondaires'],
        },
        {
          who: 'Pharmacien',
          segments: ['Un peu de fatigue, prenez-le plutôt le soir.'],
          answers: [],
        },
        {
          who: 'Cliente',
          segments: ['Et il me faut aussi du ', ', un ', ' et une ', ' pour une piqûre.'],
          answers: ['désinfectant', 'pansement', 'pommade'],
        },
        { who: 'Pharmacien', segments: ['Voilà tout ce qu’il vous faut !'], answers: [] },
      ],
    },
  ],
};
