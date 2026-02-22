/**
 * Global navigation — HackerRank-style single nav bar.
 * Logo | Curriculum, Practice, Cheat Sheets, Labs, Flashcards | User dropdown
 */
import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useAppTools } from '../context/AppToolsContext';
import Logo from './Logo';
import './GlobalNav.css';

function GlobalNav() {
  const { user, logout } = useAuth();
  const tools = useAppTools();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleToolClick = (openFn) => {
    if (openFn) openFn();
    setUserMenuOpen(false);
  };

  return (
    <header className="global-nav">
      <Link to="/" className="global-nav-logo">
        <Logo size="small" />
      </Link>

      <button
        type="button"
        className="global-nav-toggle"
        aria-label="Toggle menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <nav className={`global-nav-links ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)}>
        {tools?.openGlobalSearch && (
          <button
            type="button"
            className="global-nav-search-btn"
            onClick={tools.openGlobalSearch}
            aria-label="Search lessons"
          >
            🔍 Search
          </button>
        )}
        {tools?.openHelpBot && (
          <button
            type="button"
            className="global-nav-search-btn"
            onClick={tools.openHelpBot}
            aria-label="Ask for help"
          >
            💬 Ask
          </button>
        )}
        <NavLink to="/app/hub" className={({ isActive }) => `global-nav-link ${isActive ? 'active' : ''}`}>
          Learn
        </NavLink>
        <NavLink to="/paths" className={({ isActive }) => `global-nav-link ${isActive ? 'active' : ''}`}>
          Paths
        </NavLink>
        <NavLink to="/practice" className={({ isActive }) => `global-nav-link ${isActive ? 'active' : ''}`}>
          Practice
        </NavLink>
        <NavLink to="/cheatsheets" className={({ isActive }) => `global-nav-link ${isActive ? 'active' : ''}`}>
          Cheat Sheets
        </NavLink>
        <NavLink to="/labs" className={({ isActive }) => `global-nav-link ${isActive ? 'active' : ''}`}>
          Labs
        </NavLink>
        <NavLink to="/flashcards" className={({ isActive }) => `global-nav-link ${isActive ? 'active' : ''}`}>
          Flashcards
        </NavLink>
        <NavLink to="/app/interviews" className={({ isActive }) => `global-nav-link ${isActive ? 'active' : ''}`}>
          Interviews
        </NavLink>
      </nav>

      <div className={`global-nav-actions ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)}>
        {user ? (
          <div className="global-nav-user-wrap" ref={userMenuRef}>
            <button
              type="button"
              className="global-nav-user-btn"
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              aria-expanded={userMenuOpen}
              aria-haspopup="true"
            >
              <span className="global-nav-user-avatar">
                {user.displayName?.charAt(0) || user.email?.charAt(0) || '?'}
              </span>
              <span className="global-nav-user-name">{user.displayName || 'User'}</span>
              {tools?.streak > 0 && (
                <span className="global-nav-user-streak" title="Day streak">🔥 {tools.streak}</span>
              )}
              <span className="global-nav-user-chevron">{userMenuOpen ? '▴' : '▾'}</span>
            </button>
            {userMenuOpen && (
              <div className="global-nav-dropdown">
                <div className="global-nav-dropdown-header">
                  <span className="global-nav-dropdown-email">{user.email}</span>
                </div>
                <div className="global-nav-dropdown-section">
                  <Link to="/profile" className="global-nav-dropdown-item" onClick={() => setUserMenuOpen(false)}>Profile</Link>
                  <Link to="/help" className="global-nav-dropdown-item" onClick={() => setUserMenuOpen(false)}>Help</Link>
                </div>
                <div className="global-nav-dropdown-section">
                  <span className="global-nav-dropdown-label">Tools</span>
                  {tools?.openHelpBot && <button type="button" className="global-nav-dropdown-item" onClick={() => handleToolClick(tools.openHelpBot)}>💬 Help assistant</button>}
                  {tools?.openNotes && <button type="button" className="global-nav-dropdown-item" onClick={() => handleToolClick(tools.openNotes)}>📝 Notes & Bookmarks</button>}
                  <Link to="/app/interviews" className="global-nav-dropdown-item" onClick={() => setUserMenuOpen(false)}>🎤 AI Mock Interviews</Link>
                  {tools?.openProjects && <button type="button" className="global-nav-dropdown-item" onClick={() => handleToolClick(tools.openProjects)}>📂 Projects</button>}
                  {tools?.openLeaderboard && <button type="button" className="global-nav-dropdown-item" onClick={() => handleToolClick(tools.openLeaderboard)}>🏅 Leaderboard</button>}
                  {tools?.openBadges && <button type="button" className="global-nav-dropdown-item" onClick={() => handleToolClick(tools.openBadges)}>🏆 Badges</button>}
                  {tools?.openSprint && <button type="button" className="global-nav-dropdown-item" onClick={() => handleToolClick(tools.openSprint)}>🍅 Study Sprint</button>}
                  <Link to="/app/videos" className="global-nav-dropdown-item" onClick={() => setUserMenuOpen(false)}>🎬 Videos</Link>
                </div>
                <div className="global-nav-dropdown-section">
                  <span className="global-nav-dropdown-label">Portal</span>
                  {(user?.isTrainer || user?.isAdmin) && <Link to="/trainer" className="global-nav-dropdown-item" onClick={() => setUserMenuOpen(false)}>📚 Trainer</Link>}
                  {user?.isAdmin && <Link to="/admin" className="global-nav-dropdown-item" onClick={() => setUserMenuOpen(false)}>📊 Admin</Link>}
                  <Link to="/employer" className="global-nav-dropdown-item" onClick={() => setUserMenuOpen(false)}>🏢 Employer</Link>
                  <Link to="/opportunities" className="global-nav-dropdown-item" onClick={() => setUserMenuOpen(false)}>💼 Opportunities</Link>
                </div>
                <div className="global-nav-dropdown-footer">
                  <button type="button" className="global-nav-dropdown-item global-nav-dropdown-signout" onClick={() => { setUserMenuOpen(false); logout(); }}>
                    Sign out
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <>
            <Link to="/help" className="global-nav-link">Help</Link>
            <Link to="/login" className="global-nav-link">Sign In</Link>
            <Link to="/register" className="global-nav-btn global-nav-register">Get Started</Link>
          </>
        )}
      </div>
    </header>
  );
}

export default GlobalNav;
