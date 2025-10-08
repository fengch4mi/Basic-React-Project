import React from 'react';
import { Link } from 'react-router-dom';

export const NotFound = () => {
  return (
    <div className="main-inner">
      <div id="content">
        <article className="portfolio-card">
          <header>
            <h2 className="section-title">404 - Halaman Tidak Ditemukan</h2>
          </header>
          <p>Maaf, halaman yang kamu cari tidak ada. Coba kembali ke <Link to="/">beranda</Link>.</p>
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

export default NotFound;
