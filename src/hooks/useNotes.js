import { useContext } from 'react';
import { NoteContext } from '../context/NoteContext';

export const useNotes = () => {
  return useContext(NoteContext);
};