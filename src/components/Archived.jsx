import React from 'react';
import { useNotes } from '../hooks/useNotes';
import { Note } from './Note';
import { Link } from 'react-router-dom';

export const Archived = () => {
  const { rawNotes } = useNotes();
  const archived = rawNotes.filter(n => n.archived);

  return (
    <div className="main-inner">
      <div id="content">
        <article className="portfolio-card">
          <header>
            <h2 className="section-title">Arsip Catatan</h2>
            <p className="post-meta">Daftar catatan yang terarsip</p>
          </header>

          {archived.length === 0 ? (
            <p className="empty-notes">Arsip kosong</p>
          ) : (
            <div className="archived-notes">
              {archived.map(note => <Note key={note.id} note={note} />)}
            </div>
          )}

          <p style={{ marginTop: 12 }}><Link to="/">Kembali ke Daftar</Link></p>
        </article>
      </div>

      <aside>
        <div className="profile-card">
          <h3>Statistik</h3>
        </div>
      </aside>
    </div>
  );
};

export default Archived;
