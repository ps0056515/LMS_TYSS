/**
 * PageHero — Hero section for list/dashboard pages.
 * Gradient background, icon, title, description, optional stats.
 */
import React from 'react';
import './PageHero.css';

/**
 * @param {Object} props
 * @param {string} props.icon - Emoji or short text
 * @param {string} props.title
 * @param {string|React.ReactNode} [props.description]
 * @param {Array<{label:string,value:string|number}>} [props.stats] - e.g. [{label:'Questions',value:120}]
 */
export default function PageHero({ icon, title, description, stats }) {
  return (
    <section className="page-hero">
      <div className="page-hero-bg" />
      <div className="page-hero-content">
        <span className="page-hero-icon">{icon}</span>
        <h1 className="page-hero-title">{title}</h1>
        {description && <div className="page-hero-desc">{description}</div>}
        {stats?.length > 0 && (
          <div className="page-hero-stats">
            {stats.map((s, i) => (
              <div key={i} className="page-hero-stat">
                <span className="page-hero-stat-value">{s.value}</span>
                <span className="page-hero-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
