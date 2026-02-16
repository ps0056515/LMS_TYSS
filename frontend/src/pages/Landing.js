import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import Footer from '../components/Footer';
import StudentRoadmap from '../components/StudentRoadmap';
import './Landing.css';

function Landing() {
  return (
    <div className="landing-page">
      <header className="landing-header">
        <Logo size="medium" />
        <nav className="landing-nav">
          <Link to="/login" className="landing-nav-link">Sign In</Link>
          <Link to="/register" className="landing-nav-btn">Get Started</Link>
        </nav>
      </header>

      <main className="landing-hero">
        <h1>Learn to code.<br />At your pace.</h1>
        <p className="landing-subtitle">
          SkillForge helps you master Java Full Stack through interactive lessons,
          live coding, quizzes, and AI assistance. Start today — it&apos;s free.
        </p>
        <div className="landing-ctas">
          <Link to="/register" className="landing-cta-primary">Start learning free</Link>
          <Link to="/login" className="landing-cta-secondary">I have an account</Link>
        </div>
      </main>

      <section className="landing-roadmap-section">
        <StudentRoadmap />
      </section>

      <section className="landing-features">
        <div className="landing-feature">
          <span className="feature-icon">💻</span>
          <h3>Live Code Editor</h3>
          <p>Write and run Java, SQL, and JavaScript directly in your browser.</p>
        </div>
        <div className="landing-feature">
          <span className="feature-icon">📝</span>
          <h3>Quizzes & Exercises</h3>
          <p>Test your knowledge and practice with auto-graded exercises.</p>
        </div>
        <div className="landing-feature">
          <span className="feature-icon">🤖</span>
          <h3>AI Assistant</h3>
          <p>Get explanations and debug help when you&apos;re stuck.</p>
        </div>
        <div className="landing-feature">
          <span className="feature-icon">📊</span>
          <h3>Track Progress</h3>
          <p>Streaks, achievements, and personalized learning paths.</p>
        </div>
      </section>

      <section className="landing-cta-banner">
        <h2>Ready to start?</h2>
        <Link to="/register" className="landing-cta-primary">Create free account</Link>
      </section>

      <Footer />
    </div>
  );
}

export default Landing;
