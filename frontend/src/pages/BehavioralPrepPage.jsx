/**
 * Behavioral / STAR prep — question bank + STAR format guide.
 */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import PageLayout from '../components/PageLayout';
import PageHero from '../components/PageHero';
import './BehavioralPrepPage.css';

const API = process.env.REACT_APP_API_URL || '/api';

export default function BehavioralPrepPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get(`${API}/behavioral`).then((r) => setData(r.data));
  }, []);

  if (!data) {
    return (
      <PageLayout title="Behavioral & STAR Prep" maxWidth="medium">
        <div className="behavioral-loading">Loading…</div>
      </PageLayout>
    );
  }

  const { starGuide, questions } = data;

  const sidebar = (
    <>
      <div className="sidebar-block">
        <h3>Practice</h3>
        <ul>
          <li><Link to="/app/interviews/behavioral">AI Behavioral Mock</Link></li>
          <li><Link to="/practice">Practice Exams</Link></li>
          <li><Link to="/coding">Coding Problems</Link></li>
        </ul>
      </div>
    </>
  );

  return (
    <PageLayout maxWidth="wide" withSidebar sidebar={sidebar}>
        <PageHero
          icon="🎯"
          title="Behavioral & STAR Prep"
          description={
            <>Structure your answers with the STAR method. Practice with common questions, then try the{' '}
              <Link to="/app/interviews/behavioral" style={{ color: 'var(--accent)', fontWeight: 600 }}>AI Behavioral Mock</Link>.
            </>
          }
          stats={[{ label: 'Questions', value: questions?.length || 0 }]}
        />
      {starGuide && (
          <section className="behavioral-star">
            <h2>{starGuide.title}</h2>
            <p>{starGuide.description}</p>
            <div className="behavioral-star-grid">
              {starGuide.sections?.map((s, i) => (
                <div key={i} className="behavioral-star-card">
                  <h3>{s.name}</h3>
                  <p>{s.tip}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="behavioral-questions">
          <h2>Common Questions</h2>
          <div className="behavioral-question-list">
            {questions?.map((q) => (
              <div key={q.id} className="behavioral-question-card">
                <span className={`behavioral-cat ${q.category}`}>{q.category}</span>
                <p className="behavioral-q-text">{q.question}</p>
                {q.hints?.length > 0 && (
                  <ul className="behavioral-hints">
                    {q.hints.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        <div className="behavioral-cta">
        <Link to="/app/interviews/behavioral" className="behavioral-cta-btn">
          Start AI Behavioral Mock →
        </Link>
      </div>
    </PageLayout>
  );
}
