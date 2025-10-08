import React from "react";
import { NoteList } from "./NoteList";
import { Stats } from "./Stats";
import { Link } from 'react-router-dom';

export const Home = () => {
  return (
    <div className="main-inner">
      <div id="content">
        <article className="portfolio-card">
          <header>
            <h2 className="section-title">Aplikasi Catatan</h2>
            <p className="post-meta">Kelola catatan pribadi kamu di sini</p>
          </header>
          <div>
            <div style={{ marginBottom: 12, display: 'flex', gap: 12 }}>
              <Link to="/notes/new" className="button-link">Buat Catatan Baru</Link>
              <span style={{ alignSelf: 'center', color: '#666' }}>atau klik tombol untuk buka form di halaman terpisah</span>
            </div>
            <NoteList />
          </div>
        </article>
      </div>

      <aside>
        <div className="profile-card">
          <h3>Statistik</h3>
          <Stats />
        </div>
      </aside>
    </div>
  );
};

export default Home;