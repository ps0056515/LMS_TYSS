import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-links">
          <Link to="/about" className="footer-link">About</Link>
          <Link to="/labs" className="footer-link">Labs</Link>
          <Link to="/practice" className="footer-link">Practice</Link>
          <Link to="/cheatsheets" className="footer-link">Cheat Sheets</Link>
          <Link to="/flashcards" className="footer-link">Flashcards</Link>
          <Link to="/presentation" className="footer-link">CEO Presentation</Link>
          <Link to="/terms" className="footer-link">Terms</Link>
          <Link to="/privacy" className="footer-link">Privacy</Link>
          <Link to="/help" className="footer-link">Help</Link>
        </div>
        <p className="footer-copy">© {new Date().getFullYear()} SkillForge. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
