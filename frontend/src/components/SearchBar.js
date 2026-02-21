import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchCurriculum } from '../services/searchService';
import './SearchBar.css';

function encodeTrackId(name) {
  return encodeURIComponent(name || '');
}

function SearchBar({ onNavigate, onClose, global }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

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
    if (r.skillPath && (global || !onNavigate)) {
      navigate(`/app/learn/${encodeTrackId(r.skillPath)}?day=${r.day}&lesson=${r.lessonIndex}`);
      onClose?.();
    } else if (onNavigate) {
      onNavigate(r.day, r.lessonIndex);
      onClose?.();
    }
  };

  return (
    <div className="search-bar-overlay" onClick={onClose}>
      <div className="search-bar-modal" onClick={(e) => e.stopPropagation()}>
        <div className="search-bar-input-wrap">
          <input
            type="search"
            placeholder="Search lessons (e.g. REST, Spring, JDBC)..."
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
              key={`${r.skillPath || ''}-${r.day}-${r.lessonIndex}`}
              type="button"
              className="search-result-item"
              onClick={() => handleSelect(r)}
            >
              <span className="search-result-title">{r.title}</span>
              <span className="search-result-meta">
                {r.skillPath && <span className="search-result-track">{r.skillPath}</span>}
                <span className="search-result-day">{r.chapter || r.dayTitle} · Lesson {r.lessonIndex + 1}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SearchBar;
