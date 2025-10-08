import React from 'react';
import { NoteProvider } from './context/NoteContext';
import { SearchBar } from './components/SearchBar';
import { Link } from 'react-router-dom';
import Archived from './components/Archived';
import NotFound from './components/NotFound';
import { NoteForm } from './components/NoteForm';
import { NoteList } from './components/NoteList';
import { Stats } from './components/Stats';
import { Home } from './components/Home';
import NewNote from './components/NewNote';
import { Route, Routes } from 'react-router-dom';
import { NoteDetail } from './components/NoteDetail';
import './styles.css';

function App() {
  return (
    <NoteProvider>
      <div className="app-root">
        <header>
          <nav className="nav-container">
            <div className="nav-inner" style={{ display: 'flex', gap: 12, padding: '8px 12px' }}>
              <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
              <Link to="/archived" style={{ color: 'white', textDecoration: 'none' }}>Arsip</Link>
              <Link to="/notes/new" style={{ color: 'white', textDecoration: 'none' }}>Buat Catatan</Link>
            </div>
          </nav>
          <div className="header-container">
            <div className="portfolio-subtitle">Day-to-day Dairy~</div>
            <h1 className="header-title">Fei's Note!</h1>
          </div>
        </header>

        <section className="search-section">
          <div className="search-container">
            <SearchBar />
          </div>
        </section>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/notes/:id" element={<NoteDetail />} />
            <Route path="/notes/new" element={<NewNote />} />
            <Route path="/archived" element={<Archived />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        
        <footer>
          <p>&copy; {new Date().getFullYear()} | Dibuat oleh Fei</p>
        </footer>
      </div>
    </NoteProvider>
  );
}

export default App;