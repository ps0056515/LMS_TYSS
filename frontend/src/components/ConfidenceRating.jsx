/**
 * Confidence rating — "How confident are you?" (1-5).
 * Adaptive: low confidence → suggest review.
 */
import React, { useState, useEffect } from 'react';

const CONFIDENCE_KEY = 'skillforge-confidence';

function getStoredConfidence() {
  try {
    const raw = localStorage.getItem(CONFIDENCE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveConfidence(key, value) {
  try {
    const all = getStoredConfidence();
    all[key] = value;
    localStorage.setItem(CONFIDENCE_KEY, JSON.stringify(all));
  } catch {}
}

export default function ConfidenceRating({ day, lesson, lessonTitle, onRated }) {
  const key = `${day}-${lesson}`;
  const [rating, setRating] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const stored = getStoredConfidence();
    const val = stored[key];
    if (val != null) {
      setRating(val);
      setSubmitted(true);
    }
  }, [key]);

  const handleRate = (val) => {
    setRating(val);
    saveConfidence(key, val);
    setSubmitted(true);
    onRated?.(val);
  };

  if (submitted && rating != null) {
    return (
      <div className="confidence-rating submitted">
        <span className="confidence-label">Confidence:</span>
        <span className="confidence-stars">{'★'.repeat(rating)}{'☆'.repeat(5 - rating)}</span>
        {rating <= 2 && (
          <p className="confidence-suggestion">💡 Consider reviewing this lesson before moving on.</p>
        )}
      </div>
    );
  }

  return (
    <div className="confidence-rating">
      <span className="confidence-label">How confident are you?</span>
      <div className="confidence-stars-input">
        {[1, 2, 3, 4, 5].map((r) => (
          <button
            key={r}
            type="button"
            className={`confidence-star-btn ${rating === r ? 'selected' : ''}`}
            onClick={() => handleRate(r)}
            aria-label={`Rate ${r} out of 5`}
          >
            {r} ★
          </button>
        ))}
      </div>
    </div>
  );
}
