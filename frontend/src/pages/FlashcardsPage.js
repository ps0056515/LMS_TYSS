/**
 * Flashcards — key points from curriculum, flip to reveal.
 */
import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import PageHero from '../components/PageHero';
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
      <PageLayout
        breadcrumb={<Link to="/flashcards" className="flashcards-back">← All decks</Link>}
        maxWidth="narrow"
      >
        <div className="flashcards-session">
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
        </div>
      </PageLayout>
    );
  }

  if (trackId && cards.length === 0) {
    return (
      <PageLayout
        breadcrumb={<Link to="/flashcards" className="flashcards-back">← All decks</Link>}
        maxWidth="narrow"
      >
        <div className="flashcards-empty">
          <p>No flashcards for this track.</p>
          <Link to="/flashcards">Back to decks</Link>
        </div>
      </PageLayout>
    );
  }

  const totalCards = tracks.reduce((s, t) => s + (t.count || 0), 0);
  const sidebar = (
    <>
      <div className="sidebar-block">
        <h3>Quick links</h3>
        <ul>
          <li><Link to="/practice">Practice Exams</Link></li>
          <li><Link to="/coding">Coding Problems</Link></li>
          <li><Link to="/app/hub">Learning Hub</Link></li>
        </ul>
      </div>
    </>
  );

  return (
    <PageLayout maxWidth="wide" withSidebar sidebar={sidebar}>
        <PageHero
          icon="📖"
          title="Flashcards"
          description="Key points from the curriculum. Flip to reveal—great for spaced repetition and exam prep."
          stats={[
            { label: 'Decks', value: tracks.length },
            { label: 'Cards', value: totalCards }
          ]}
        />
        <div className="flashcards-decks flashcards-decks-enhanced">
          {tracks.map((t, i) => (
            <Link
              key={t.track}
              to={`/flashcards/${encodeURIComponent(t.track)}`}
              className="flashcard-deck flashcard-deck-enhanced"
              style={{ '--card-accent': `hsl(${(i * 67 + 180) % 360}, 55%, 42%)` }}
            >
              <div className="flashcard-deck-thumb" />
              <div className="flashcard-deck-body">
                <h3>{t.track}</h3>
                <span className="flashcard-deck-meta">{t.count} cards</span>
                <span className="flashcard-deck-cta">Study →</span>
              </div>
            </Link>
          ))}
        </div>
    </PageLayout>
  );
}

export default FlashcardsPage;
