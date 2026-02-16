import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import Footer from '../components/Footer';
import './Help.css';

function Help() {
  return (
    <div className="help-page">
      <header className="help-header">
        <Link to="/" className="help-logo">
          <Logo size="small" />
        </Link>
        <Link to="/login" className="help-back">Sign In</Link>
      </header>
      <main className="help-main">
        <h1>Help & FAQ</h1>
        <section>
          <h2>Getting started</h2>
          <p>Create a free account to access the full curriculum. Take the placement quiz to get a personalized starting point, or skip and start from Day 1.</p>
        </section>
        <section>
          <h2>Code editor</h2>
          <p>Use <kbd>Ctrl+Enter</kbd> to run your code. Click &quot;Submit & Grade&quot; on lessons with exercises to check your solution against test cases.</p>
        </section>
        <section>
          <h2>Progress & streaks</h2>
          <p>Complete at least one lesson per day to build your streak. Your progress is saved automatically.</p>
        </section>
        <section>
          <h2>Need more help?</h2>
          <p>Contact support at support@skillforge.example.com</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Help;
