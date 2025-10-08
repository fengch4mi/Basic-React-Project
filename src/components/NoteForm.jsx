import { useState } from 'react';
import { useNotes } from '../hooks/useNotes';

export const NoteForm = () => {
  const { addNote } = useNotes();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const maxTitleLength = 50;

  const handleTitleChange = (e) => {
    const newTitle = e.target.value;
    if (newTitle.length <= maxTitleLength) {
      setTitle(newTitle);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newNote = {
      id: +new Date(),
      title,
      body,
      archived: false,
      createdAt: new Date().toISOString()
    };
    addNote(newNote);
    setTitle('');
    setBody('');
  };  

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          type="text"
          placeholder="Judul"
          value={title}
          onChange={handleTitleChange}
          required
        />
        <small>{maxTitleLength - title.length} karakter tersisa</small>
      </div>
      <div>
        <textarea
          placeholder="Isi catatan"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
        />
      </div>
      <button type="submit">Simpan</button>
    </form>
  );
};