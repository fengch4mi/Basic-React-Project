import React, { useState } from 'react';
import { useNotes } from '../hooks/useNotes';

export const Stats = () => {
  const { rawNotes } = useNotes();
  const total = rawNotes ? rawNotes.length : 0;
  const active = rawNotes ? rawNotes.filter(n => !n.archived).length : 0;
  const archived = total - active;
  const [open, setOpen] = useState(true);

  return (
    <div className="stats">
      <button
        className="stats-toggle"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
      >
        {open ? 'Sembunyikan Statistik' : 'Tampilkan Statistik'}
      </button>

      {open && (
        <div className="stats-body">
          <p>Total catatan: <strong>{total}</strong></p>
          <p>Aktif: <strong>{active}</strong></p>
          <p>Terarsip: <strong>{archived}</strong></p>
        </div>
      )}
    </div>
  );
};
