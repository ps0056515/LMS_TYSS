import React from 'react';
import './SkeletonLoader.css';

export function SkeletonLine({ width = '100%' }) {
  return <div className="skeleton-line" style={{ width }} />;
}

export function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-line" style={{ width: '60%' }} />
      <div className="skeleton-line" style={{ width: '90%', marginTop: 12 }} />
      <div className="skeleton-line" style={{ width: '40%', marginTop: 8 }} />
    </div>
  );
}

export function SkeletonDashboard() {
  return (
    <div className="skeleton-dashboard">
      <div className="skeleton-strip">
        <div className="skeleton-box" style={{ flex: 1 }} />
        <div className="skeleton-box" style={{ width: 120 }} />
        <div className="skeleton-box" style={{ width: 140 }} />
      </div>
      <div className="skeleton-cards">
        {[1, 2, 3].map((i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  );
}

export function SkeletonLesson() {
  return (
    <div className="skeleton-lesson">
      <div className="skeleton-line" style={{ width: '70%', height: 32 }} />
      <div className="skeleton-line" style={{ width: '100%', marginTop: 16 }} />
      <div className="skeleton-line" style={{ width: '95%', marginTop: 8 }} />
      <div className="skeleton-line" style={{ width: '80%', marginTop: 8 }} />
      <div className="skeleton-line" style={{ width: '60%', marginTop: 24, height: 120 }} />
    </div>
  );
}
