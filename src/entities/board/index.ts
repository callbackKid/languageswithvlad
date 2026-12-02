// The public API of entities/board: everything outside the slice imports from here.
export {
  type SavedBoard,
  asPointer,
  asPointerButton,
  asSavedBoard,
  asSharedElements,
  asSharedFiles,
  batchBoardFiles,
} from './model/boardPayload';
export {
  getBoardRevision,
  readBoardPreview,
  updateBoardPreviews,
  writeBoardPreview,
} from './model/boardPreview';
