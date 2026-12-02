// The public API of features/look-up-word: everything outside the slice imports from here.
export {
  type CardFound,
  type LookUp,
  CARD_EVENT,
  LOOK_UP_EVENT,
  asLookUp,
  cardNote,
  cardWord,
  cleanSelection,
  docLine,
  learnedLanguage,
  lookUp,
  menuPlace,
  readWordCard,
  saveWordCard,
  sentenceAround,
} from './model/wordActions';
export { default as LookUpWord } from './ui/LookUpWord';
