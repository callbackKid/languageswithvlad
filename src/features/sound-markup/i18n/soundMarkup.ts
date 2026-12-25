import { defineMessages } from '@/shared/i18n';

// Shared texts for the French sound colour-coding toggle and colour legend.
export const soundMarkup = defineMessages({
  en: {
    toggle: 'Colour-code sounds',
    hint: 'Each sound keeps its own colour. Crossed-out letters are silent.',
    legendLabel: 'French sound colour legend',
    silentLetters: 'Silent letters',
  },
  ru: {
    toggle: 'Выделять звуки цветом',
    hint: 'У каждого звука свой цвет. Зачёркнутые буквы не произносятся.',
    legendLabel: 'Обозначения цветов для звуков французского языка',
    silentLetters: 'Немые буквы',
  },
  fr: {
    toggle: 'Colorer les sons',
    hint: 'Chaque son garde sa couleur. Les lettres barrées ne se prononcent pas.',
    legendLabel: 'Légende des couleurs des sons du français',
    silentLetters: 'Lettres muettes',
  },
  de: {
    toggle: 'Laute farbig markieren',
    hint: 'Jeder Laut hat seine eigene Farbe. Durchgestrichene Buchstaben sind stumm.',
    legendLabel: 'Farblegende der französischen Laute',
    silentLetters: 'Stumme Buchstaben',
  },
  es: {
    toggle: 'Marcar los sonidos con colores',
    hint: 'Cada sonido tiene su propio color. Las letras tachadas no se pronuncian.',
    legendLabel: 'Leyenda de colores de los sonidos del francés',
    silentLetters: 'Letras mudas',
  },
  pt: {
    toggle: 'Destacar os sons com cores',
    hint: 'Cada som tem a sua própria cor. As letras riscadas não se pronunciam.',
    legendLabel: 'Legenda de cores dos sons do francês',
    silentLetters: 'Letras mudas',
  },
  it: {
    toggle: 'Evidenzia i suoni con i colori',
    hint: 'Ogni suono ha il proprio colore. Le lettere barrate non si pronunciano.',
    legendLabel: 'Legenda dei colori dei suoni del francese',
    silentLetters: 'Lettere mute',
  },
});
