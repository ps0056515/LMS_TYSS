/**
 * About page — Trust, How it works, value proposition.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import './About.css';

function About() {
  return (
    <div className="about-page">
      <main className="about-main">
        <section className="about-hero">
          <h1>About SkillForge</h1>
          <p className="about-lead">
            Professional learning for developers and teams. We combine structured curricula,
            hands-on coding, and spaced repetition so skills stick.
          </p>
        </section>

        <section className="about-section">
          <h2>How it works</h2>
          <div className="about-steps">
            <div className="about-step">
              <span className="about-step-num">1</span>
              <h3>Choose a track</h3>
              <p>Pick Java Full Stack, Python Full Stack, DSA, or other paths. Each has modules and lessons in a logical order.</p>
            </div>
            <div className="about-step">
              <span className="about-step-num">2</span>
              <h3>Read → Code → Review</h3>
              <p>Read the lesson, practice in the live editor, then reinforce with review mode. Optional read-aloud for accessibility.</p>
            </div>
            <div className="about-step">
              <span className="about-step-num">3</span>
              <h3>Track progress</h3>
              <p>Complete lessons to build streaks. Take quizzes, tackle projects, and use the leaderboard for motivation.</p>
            </div>
            <div className="about-step">
              <span className="about-step-num">4</span>
              <h3>Go further</h3>
              <p>Projects, interview prep, AI tutor, and L&amp;D dashboards for teams. Learn at your pace, on your schedule.</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Built for</h2>
          <ul className="about-audience">
            <li><strong>Individual learners</strong> — Self-paced, structured paths to job-ready skills</li>
            <li><strong>Bootcamp graduates</strong> — Fill gaps, prep for interviews, stay sharp</li>
            <li><strong>L&amp;D teams</strong> — Track team progress, readiness scores, and engagement</li>
            <li><strong>Trainers</strong> — Create and manage content, assign tracks</li>
          </ul>
        </section>

        <section className="about-cta">
          <p>Ready to build real skills?</p>
          <Link to="/register" className="about-cta-btn">Create free account</Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default About;
