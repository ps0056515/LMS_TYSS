/**
 * Syllabus preview modal — shows chapters + lessons for a track.
 * Click a lesson to go directly to it. Used on Hub track cards.
 */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchSyllabus } from '../services/curriculumService';
import './SyllabusPreviewModal.css';

function encodeTrackId(name) {
  return encodeURIComponent(name || '');
}

export default function SyllabusPreviewModal({ trackName, onClose }) {
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!trackName) return;
    fetchSyllabus(trackName).then((data) => {
      setChapters(data || []);
      setLoading(false);
    });
  }, [trackName]);

  return (
    <div className="syllabus-preview-overlay" onClick={onClose}>
      <div className="syllabus-preview-modal" onClick={(e) => e.stopPropagation()}>
        <div className="syllabus-preview-header">
          <h2>Syllabus: {trackName}</h2>
          <button type="button" className="syllabus-preview-close" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="syllabus-preview-body">
          {loading && <p className="syllabus-preview-loading">Loading syllabus…</p>}
          {!loading && chapters.length === 0 && <p className="syllabus-preview-empty">No syllabus available.</p>}
          {!loading && chapters.map((ch) => (
            <div key={ch.day} className="syllabus-preview-chapter">
              <h3 className="syllabus-preview-chapter-title">
                {ch.chapter || ch.title} <span className="syllabus-preview-lesson-count">({(ch.lessons || []).length} lessons)</span>
              </h3>
              <ul className="syllabus-preview-lessons">
                {(ch.lessons || []).map((les, idx) => (
                  <li key={`${ch.day}-${idx}`}>
                    <Link
                      to={`/app/learn/${encodeTrackId(trackName)}?day=${ch.day}&lesson=${idx}`}
                      onClick={onClose}
                      className="syllabus-preview-lesson-link"
                    >
                      <span className="syllabus-preview-lesson-title">{les.title}</span>
                      {les.duration && <span className="syllabus-preview-lesson-dur">{les.duration}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
