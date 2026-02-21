import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import './Landing.css';

const VALUE_CARDS = [
  {
    icon: '📚',
    title: 'Structured Curriculum',
    desc: 'Java Full Stack, Python, AWS, DSA, DevOps & more. Pass exams and land jobs on your first try.',
    cta: 'Browse Curriculum',
    to: '/register',
  },
  {
    icon: '✍️',
    title: 'Practice Exams',
    desc: 'Review or Timed mode. Per-track questions with detailed explanations and curriculum quiz merge.',
    cta: 'View Practice Exams',
    to: '/practice',
  },
  {
    icon: '🖥️',
    title: 'Hands-On Labs',
    desc: 'Learn by doing in our in-browser Labs. Java, Python, SQL, JavaScript—no setup needed.',
    cta: 'Open Labs',
    to: '/labs',
  },
  {
    icon: '📖',
    title: 'Cheat Sheets',
    desc: 'Quick, essential one-page references. Java, Spring, SQL, React, AWS, Git and more.',
    cta: 'Cheat Sheets',
    to: '/cheatsheets',
  },
];

const FEATURED_TRACKS = [
  { name: 'Java Full Stack', icon: '☕', lessons: '80+', rating: '4.9', learners: '10,000+' },
  { name: 'Python Full Stack', icon: '🐍', lessons: '90+', rating: '4.9', learners: '12,000+' },
  { name: 'AWS Cloud Practitioner', icon: '☁️', lessons: '50+', rating: '5.0', learners: '8,000+' },
  { name: 'Frontend Technologies', icon: '⚛️', lessons: '60+', rating: '4.8', learners: '15,000+' },
  { name: 'DevOps', icon: '⚙️', lessons: '45+', rating: '5.0', learners: '6,000+' },
  { name: 'AI - Data', icon: '🧠', lessons: '55+', rating: '4.9', learners: '5,000+' },
];

const LAB_BENEFITS = [
  'Simulate real-world environments in a safe sandbox',
  'Build confidence with practical skills you can apply immediately',
  'Get instant feedback with detailed explanations and guidance',
];

const FREE_RESOURCES = [
  { title: 'Structured Curriculum', desc: 'Full tracks for Java, Python, AWS, DevOps, and more.', to: '/register', label: 'Start Learning' },
  { title: 'Practice Exam Samplers', desc: 'Try sample questions across tracks before committing.', to: '/practice', label: 'Try Free Sampler' },
  { title: 'Cheat Sheets', desc: 'One-page references to verify answers and understand concepts.', to: '/cheatsheets', label: 'Browse Cheat Sheets' },
];

const TESTIMONIALS = [
  { quote: 'The practice exams and curriculum merge helped me pass my AWS certification on the first try!', author: '— Cloud Learner' },
  { quote: 'Hands-on labs and cheat sheets made learning Java Full Stack so much easier.', author: '— Full Stack Dev' },
];

function Landing() {
  return (
    <div className="landing-page">
      {/* Hero */}
      <section className="landing-hero">
        <h1>Your One-Stop Learning Portal for Tech & Cloud Certifications</h1>
        <p className="landing-hero-subtitle">
          Pass your certification exam on your first try with our exam prep resources, hands-on labs, cheat sheets, and structured curriculum.
        </p>
        <div className="landing-hero-ctas">
          <Link to="/register" className="landing-cta-primary">Start Learning</Link>
          <Link to="/login" className="landing-cta-secondary">I have an account</Link>
        </div>
      </section>

      {/* Value props - 4 cards like Tutorials Dojo */}
      <section className="landing-value-cards">
        <div className="landing-value-cards-inner">
          {VALUE_CARDS.map((card) => (
            <Link key={card.title} to={card.to} className="landing-value-card">
              <span className="landing-value-icon">{card.icon}</span>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
              <span className="landing-value-cta">{card.cta}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Inspired By Excellence - Featured tracks */}
      <section className="landing-featured">
        <div className="landing-featured-inner">
          <h2 className="landing-section-title">Inspired By Excellence & Innovation</h2>
          <p className="landing-featured-intro">
            We offer a wide range of high-quality learning resources. Here are our best tracks:
          </p>
          <div className="landing-featured-grid">
            {FEATURED_TRACKS.map((track) => (
              <Link
                key={track.name}
                to="/register"
                className="landing-track-card"
              >
                <div className="landing-track-header">
                  <span className="landing-track-icon">{track.icon}</span>
                  <h3>{track.name}</h3>
                </div>
                <div className="landing-track-stats">
                  <span>{track.lessons} Lessons</span>
                  <span>⭐{track.rating}/5</span>
                  <span>{track.learners} learners</span>
                </div>
                <span className="landing-track-cta">Start Learning →</span>
              </Link>
            ))}
          </div>
          <Link to="/register" className="landing-view-all">View All Tracks</Link>
        </div>
      </section>

      {/* Hands-On Labs */}
      <section className="landing-labs">
        <div className="landing-labs-inner">
          <h2 className="landing-section-title">Hands-On Labs: Learn by Doing</h2>
          <p className="landing-labs-intro">
            At SkillForge, we believe hands-on experience is key to mastering technologies. Our labs let you:
          </p>
          <ul className="landing-labs-list">
            {LAB_BENEFITS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link to="/labs" className="landing-cta-primary">Hands-On Labs</Link>
        </div>
      </section>

      {/* Free Resources */}
      <section className="landing-free">
        <div className="landing-free-inner">
          <h2 className="landing-section-title">Learn with Our Free Resources</h2>
          <div className="landing-free-grid">
            {FREE_RESOURCES.map((r) => (
              <Link key={r.title} to={r.to} className="landing-free-card">
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
                <span className="landing-free-link">{r.label} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AI Mock Interviews - bonus feature highlight */}
      <section className="landing-interviews">
        <div className="landing-interviews-inner">
          <span className="landing-badge">New</span>
          <h2>AI Mock Interviews</h2>
          <p>Practice role-based interviews with voice, webcam, and AI-powered feedback. Choose your experience level—Fresher to Senior.</p>
          <Link to="/register" className="landing-cta-secondary">Try AI Interviews</Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="landing-testimonials">
        <div className="landing-testimonials-inner">
          <h2 className="landing-section-title">What Our Users Are Saying</h2>
          <div className="landing-testimonial-cards">
            {TESTIMONIALS.map((t) => (
              <blockquote key={t.quote} className="landing-testimonial">
                <p>&ldquo;{t.quote}&rdquo;</p>
                <cite>{t.author}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="landing-cta-banner">
        <h2>Ready to boost your earning potential?</h2>
        <p>Upgrade your career through proper training. Start for free—no credit card required.</p>
        <Link to="/register" className="landing-cta-primary">Start Learning Free</Link>
      </section>

      <Footer />
    </div>
  );
}

export default Landing;
