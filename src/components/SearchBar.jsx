import React, { useEffect } from 'react';
import { useNotes } from '../hooks/useNotes';
import { useSearchParams } from 'react-router-dom';

export const SearchBar = () => {
  const { searchKeyword, setSearchKeyword } = useNotes();
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const q = searchParams.get('q') || '';
    if (q !== searchKeyword) setSearchKeyword(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const handleChange = (e) => {
    const v = e.target.value;
    setSearchKeyword(v);
    if (v) setSearchParams({ q: v });
    else setSearchParams({});
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Cari catatan..."
        value={searchKeyword}
        onChange={handleChange}
      />
    </div>
  );
};