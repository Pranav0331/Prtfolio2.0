import { useNotesContext, type NotesContextValue } from '../context/NotesContext';

export type UseStickyNotesReturn = NotesContextValue;

export const useStickyNotes = (): UseStickyNotesReturn => {
  return useNotesContext();
};

export default useStickyNotes;
