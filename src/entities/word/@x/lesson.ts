// What entities/lesson may take from entities/word (FSD cross-import, @x).
export { splitTranscription, withTranscription } from '../lib/transcription';
export {
  type Progress,
  formKey,
  hasKnownTense,
  isLearned,
  statWord,
  wordIdentity,
  wordKey,
  wordStatOf,
} from '../model/progress';
export { type Pair, type Word } from '../model/types';
export { default as Transcription } from '../ui/Transcription';
