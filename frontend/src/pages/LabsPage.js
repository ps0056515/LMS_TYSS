/**
 * Labs / Playgrounds — grid of tech cards.
 * Public or post-login entry point for in-browser practice.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { LABS_CATEGORIES } from '../data/labsConfig';
import './LabsPage.css';

function LabsPage() {
  return (
    <div className="labs-page">
      <main className="labs-main">
        <section className="labs-hero">
          <h1>Playgrounds</h1>
          <p className="labs-hero-sub">Practice in-browser. No setup. Pick a language or tool and go.</p>
        </section>

        {LABS_CATEGORIES.map((cat) => (
          <section key={cat.id} className="labs-category">
            <h2 className="labs-category-title">
              <span className="labs-category-icon">{cat.icon}</span>
              {cat.label}
            </h2>
            <div className="labs-grid">
              {cat.techs.map((tech) => {
                if (tech.type === 'playground') {
                  return (
                    <Link
                      key={tech.id}
                      to={`/labs/${tech.id}`}
                      className="labs-card"
                    >
                      <span className="labs-card-logo">{tech.logo}</span>
                      <span className="labs-card-name">{tech.name}</span>
                      <span className="labs-card-desc">{tech.description}</span>
                      <span className="labs-card-cta">Open →</span>
                    </Link>
                  );
                }
                return (
                  <a
                    key={tech.id}
                    href={tech.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="labs-card labs-card-external"
                  >
                    <span className="labs-card-logo">{tech.logo}</span>
                    <span className="labs-card-name">{tech.name}</span>
                    <span className="labs-card-desc">{tech.description}</span>
                    <span className="labs-card-cta">Open ↗</span>
                  </a>
                );
              })}
            </div>
          </section>
        ))}

        <section className="labs-cta">
          <p>New to coding? Start with our structured courses.</p>
          <Link to="/register" className="labs-cta-btn">Start learning free</Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default LabsPage;
