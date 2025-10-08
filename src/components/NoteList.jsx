import React from 'react';
import { Note } from './Note';
import { useNotes } from '../hooks/useNotes';

export const NoteList = () => {
  const { notes } = useNotes();
  
  const activeNotes = notes.filter(note => !note.archived);
  const archivedNotes = notes.filter(note => note.archived);

  return (
    <div className="notes-container">
      <section className="active-section">
        <h2>Catatan Aktif</h2>
        {activeNotes.length === 0 ? (
          <p className="empty-notes">Tidak ada catatan aktif</p>
        ) : (
          <div className="active-notes">
            {activeNotes.map(note => <Note key={note.id} note={note} />)}
          </div>
        )}
      </section>

      <section className="archived-section">
        <h2>Catatan Terarsip</h2>
        {archivedNotes.length === 0 ? (
          <p className="empty-notes">Tidak ada catatan terarsip</p>
        ) : (
          <div className="archived-notes">
            {archivedNotes.map(note => <Note key={note.id} note={note} />)}
          </div>
        )}
      </section>
    </div>
  );
};