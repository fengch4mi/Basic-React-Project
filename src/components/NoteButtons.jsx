import { useNotes } from '../hooks/useNotes';

export const NoteButtons = ({ id, archived }) => {
  const { deleteNote, toggleArchive } = useNotes();

  return (
    <div className="note-buttons">
      <button onClick={() => toggleArchive(id)}>
        {archived ? 'Pindahkan' : 'Arsipkan'}
      </button>
      <button onClick={() => deleteNote(id)}>Hapus</button>
    </div>
  );
};
