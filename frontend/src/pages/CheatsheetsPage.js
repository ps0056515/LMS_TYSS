/**
 * Cheat sheets — navigator-style layout.
 * Left: topic tree with sheets; right: content or browse.
 */
import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Footer from '../components/Footer';
import { SimpleMarkdown, extractHeadings } from '../components/SimpleMarkdown';
import { CHEATSHEETS, getCheatsheetById, getTopics } from '../data/cheatsheets';
import './CheatsheetsPage.css';

function CheatsheetsPage() {
  const { sheetId } = useParams();
  const sheet = sheetId ? getCheatsheetById(sheetId) : null;
  const topics = getTopics();
  const [activeSection, setActiveSection] = useState('');
  const [expandedTopics, setExpandedTopics] = useState({});
  const headings = sheet ? extractHeadings(sheet.content) : [];

  useEffect(() => {
    if (topics.length && Object.keys(expandedTopics).length === 0) {
      const init = {};
      topics.forEach((t) => { init[t] = true; });
      setExpandedTopics(init);
    }
  }, [topics]);

  useEffect(() => {
    if (sheet?.topic) {
      setExpandedTopics((p) => ({ ...p, [sheet.topic]: true }));
    }
  }, [sheet?.topic]);

  useEffect(() => {
    if (!headings.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setActiveSection(e.target.id);
            break;
          }
        }
      },
      { rootMargin: '-80px 0px -70% 0px', threshold: 0 }
    );
    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sheet?.id, headings.length]);

  const toggleTopic = (topic) => {
    setExpandedTopics((p) => ({ ...p, [topic]: !p[topic] }));
  };

  return (
    <div className="cheatsheets-page">
      <div className="cheatsheets-navigator">
      <aside className="cheatsheets-navigator-panel">
        <div className="cheatsheets-navigator-header">
          <Link to="/cheatsheets" className="cheatsheets-navigator-home">
            📋 Cheat Sheets
          </Link>
          <p className="cheatsheets-navigator-sub">Browse by topic</p>
        </div>
        <nav className="cheatsheets-navigator-tree">
          {topics.map((topic) => {
            const items = CHEATSHEETS.filter((c) => c.topic === topic);
            const expanded = expandedTopics[topic] ?? true;
            return (
              <div key={topic} className="cheatsheets-nav-topic">
                <button
                  type="button"
                  className="cheatsheets-nav-topic-btn"
                  onClick={() => toggleTopic(topic)}
                  aria-expanded={expanded}
                >
                  <span className="cheatsheets-nav-chevron">{expanded ? '▼' : '▶'}</span>
                  <span className="cheatsheets-nav-topic-label">{topic}</span>
                  <span className="cheatsheets-nav-count">{items.length}</span>
                </button>
                {expanded && (
                  <ul className="cheatsheets-nav-sheets">
                    {items.map((c) => (
                      <li key={c.id}>
                        <Link
                          to={`/cheatsheets/${c.id}`}
                          className={`cheatsheets-nav-sheet ${sheetId === c.id ? 'active' : ''}`}
                        >
                          {c.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>
        {sheet && headings.length > 0 && (
          <div className="cheatsheets-nav-sections">
            <h4 className="cheatsheets-nav-sections-title">On this page</h4>
            <ul className="cheatsheets-nav-sections-list">
              {headings.map((h) => (
                <li key={h.id} className={h.level === 3 ? 'toc-h3' : ''}>
                  <a
                    href={`#${h.id}`}
                    className={activeSection === h.id ? 'active' : ''}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>

      <main className="cheatsheets-navigator-content">
        {sheet ? (
          <article className="cheatsheets-article">
            <div className="cheatsheets-meta">
              <span className="cheatsheets-topic-badge">{sheet.topic}</span>
              <Link to="/cheatsheets" className="cheatsheets-back-link">← All sheets</Link>
            </div>
            <h1 className="cheatsheets-title">{sheet.title}</h1>
            <div className="cheatsheets-content">
              <SimpleMarkdown content={sheet.content} />
            </div>
          </article>
        ) : (
          <div className="cheatsheets-browse">
            <h1>Cheat Sheets</h1>
            <p className="cheatsheets-desc">Select a topic in the navigator, or browse by category:</p>
            <div className="cheatsheets-browse-grid">
              {topics.map((topic) => (
                <div key={topic} className="cheatsheets-browse-topic">
                  <h2>{topic}</h2>
                  <ul>
                    {CHEATSHEETS.filter((c) => c.topic === topic).map((c) => (
                      <li key={c.id}>
                        <Link to={`/cheatsheets/${c.id}`} className="cheatsheets-browse-link">
                          {c.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
      </div>
      <Footer />
    </div>
  );
}

export default CheatsheetsPage;
