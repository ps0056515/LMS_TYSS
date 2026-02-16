import React, { useState, useEffect, useCallback } from 'react';
import { searchCurriculum } from '../services/searchService';
import './SearchBar.css';

function SearchBar({ onNavigate, onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const doSearch = useCallback(async () => {
    if (!query.trim() || query.length < 2) {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const list = await searchCurriculum(query);
      setResults(list);
    } catch (e) {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => {
    const t = setTimeout(doSearch, 250);
    return () => clearTimeout(t);
  }, [doSearch]);

  const handleSelect = (r) => {
    onNavigate?.(r.day, r.lessonIndex);
    onClose?.();
  };

  return (
    <div className="search-bar-overlay" onClick={onClose}>
      <div className="search-bar-modal" onClick={(e) => e.stopPropagation()}>
        <div className="search-bar-input-wrap">
          <input
            type="search"
            placeholder="Search lessons..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="search-bar-input"
          />
          <button type="button" onClick={onClose} className="search-bar-close">×</button>
        </div>
        <div className="search-bar-results">
          {loading && <p className="search-loading">Searching...</p>}
          {!loading && query.length >= 2 && results.length === 0 && <p className="search-empty">No results</p>}
          {!loading && results.map((r) => (
            <button
              key={`${r.day}-${r.lessonIndex}`}
              type="button"
              className="search-result-item"
              onClick={() => handleSelect(r)}
            >
              <span className="search-result-title">{r.title}</span>
              <span className="search-result-day">Day {r.day}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SearchBar;
