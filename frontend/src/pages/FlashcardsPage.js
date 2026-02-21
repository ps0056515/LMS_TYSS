/**
 * Flashcards — key points from curriculum, flip to reveal.
 */
import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Footer from '../components/Footer';
import { getFlashcardTracks, getFlashcards } from '../services/flashcardsService';
import './FlashcardsPage.css';

function FlashcardsPage() {
  const { trackId } = useParams();
  const [tracks, setTracks] = useState([]);
  const [cards, setCards] = useState([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (trackId) {
      getFlashcards(decodeURIComponent(trackId)).then((c) => {
        setCards(c || []);
        setIndex(0);
        setFlipped(false);
        setLoading(false);
      });
    } else {
      getFlashcardTracks().then(setTracks);
      setLoading(false);
    }
  }, [trackId]);

  if (loading) return <div className="flashcards-loading">Loading...</div>;

  if (trackId && cards.length > 0) {
    const card = cards[index];
    return (
      <div className="flashcards-page">
        <div className="flashcards-sheet-header">
          <Link to="/flashcards" className="flashcards-back">← All decks</Link>
        </div>
        <main className="flashcards-session">
          <span className="flashcards-progress">{index + 1} / {cards.length}</span>
          <div
            className={`flashcard ${flipped ? 'flipped' : ''}`}
            onClick={() => setFlipped((f) => !f)}
          >
            <div className="flashcard-inner">
              <div className="flashcard-front">
                <h3>{card.term}</h3>
                <p>Tap to reveal</p>
              </div>
              <div className="flashcard-back">
                <p>{card.definition}</p>
              </div>
            </div>
          </div>
          <div className="flashcards-nav">
            <button
              disabled={index === 0}
              onClick={() => { setIndex((i) => i - 1); setFlipped(false); }}
            >
              ← Prev
            </button>
            <button
              disabled={index >= cards.length - 1}
              onClick={() => { setIndex((i) => i + 1); setFlipped(false); }}
            >
              Next →
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (trackId && cards.length === 0) {
    return (
      <div className="flashcards-page">
        <div className="flashcards-sheet-header">
          <Link to="/flashcards" className="flashcards-back">← All decks</Link>
        </div>
        <main className="flashcards-empty">
          <p>No flashcards for this track.</p>
          <Link to="/flashcards">Back to decks</Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flashcards-page">
      <main className="flashcards-list">
        <h1>Flashcards</h1>
        <p className="flashcards-desc">Key points from the curriculum. Click a deck to study.</p>
        <div className="flashcards-decks">
          {tracks.map((t) => (
            <Link
              key={t.track}
              to={`/flashcards/${encodeURIComponent(t.track)}`}
              className="flashcard-deck"
            >
              <h3>{t.track}</h3>
              <span>{t.count} cards</span>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default FlashcardsPage;
