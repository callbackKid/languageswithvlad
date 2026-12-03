// The public API of entities/board: everything outside the slice imports from here.
export {
  type SavedBoard,
  activeBoardFiles,
  asPointer,
  asPointerButton,
  asSavedBoard,
  asSharedElements,
  asSharedFiles,
  batchBoardElements,
  batchBoardFiles,
  prepareSavedBoard,
  visibleBoardElements,
} from './model/boardPayload';
export {
  getBoardRevision,
  readBoardPreview,
  updateBoardPreviews,
  writeBoardPreview,
} from './model/boardPreview';
