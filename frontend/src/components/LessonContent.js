import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getNotes, saveNote, addBookmark, removeBookmark, getBookmarks } from '../services/progressService';
import { submitRating, logEvent } from '../services/feedbackService';
import speechService from '../services/speechService';
import { getCheatsheetsForLesson } from '../data/lessonCheatsheetMap';
import CodeBlock from './CodeBlock';
import EngagementLessonView from './EngagementLessonView';
import ConfidenceRating from './ConfidenceRating';
import './LessonContent.css';

const QUIZ_MIN_POOL = 6;
const QUIZ_DRAW_COUNT = 5;
const QUIZ_PASS_PERCENT = 70;

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function drawRandomQuiz(pool, count = QUIZ_DRAW_COUNT) {
  if (!pool.length) return [];
  const take = Math.min(count, pool.length);
  const shuffled = shuffleArray(pool);
  const drawn = shuffled.slice(0, take);
  return drawn.map((item) => {
    const indices = item.options.map((_, i) => i);
    const shuffledIndices = shuffleArray(indices);
    const newOptions = shuffledIndices.map((i) => item.options[i]);
    const newCorrect = shuffledIndices.indexOf(item.correct);
    return { ...item, options: newOptions, correct: newCorrect };
  });
}

function Collapsible({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="collapsible">
      <button
        type="button"
        className="collapsible-header"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="collapsible-icon">{open ? '▼' : '▶'}</span>
        {title}
      </button>
      {open && <div className="collapsible-body">{children}</div>}
    </div>
  );
}

function LessonContent({
  currentDay,
  currentLesson,
  lessonData,
  curriculum,
  progress,
  onNavigate,
  onMarkComplete,
  onClearQuizScore,
  compact = false,
  showReadAloud = false
}) {
  const [activeTab, setActiveTab] = useState('examples');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScoreLocal, setQuizScoreLocal] = useState(null);
  const [drawnQuizItems, setDrawnQuizItems] = useState(null);
  const [notes, setNotes] = useState('');
  const [bookmarks, setBookmarks] = useState([]);
  const [rating, setRating] = useState(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [ratingSubmitted, setRatingSubmitted] = useState(false);
  const key = `${currentDay}-${currentLesson}`;
  const isBookmarked = bookmarks.includes(key);

  useEffect(() => {
    getNotes().then((n) => setNotes(n[key] || ''));
    getBookmarks().then(setBookmarks);
  }, [key]);

  useEffect(() => {
    logEvent(currentDay, currentLesson, 'viewed', {}).catch(() => {});
  }, [currentDay, currentLesson]);

  const handleSubmitRating = () => {
    if (!rating || rating < 1 || rating > 5) return;
    submitRating(currentDay, currentLesson, rating, feedbackText).then(() => {
      setRatingSubmitted(true);
    });
  };

  const handleSaveNote = (content) => {
    saveNote(currentDay, currentLesson, content).catch(() => {});
  };

  const toggleBookmark = () => {
    if (isBookmarked) {
      removeBookmark(currentDay, currentLesson).then(() => getBookmarks().then(setBookmarks));
    } else {
      addBookmark(currentDay, currentLesson).then(() => getBookmarks().then(setBookmarks));
    }
  };

  useEffect(() => {
    const k = `${currentDay}-${currentLesson}`;
    const p = progress[k];
    const stored = typeof p === 'object' && p?.quizScore != null;
    setQuizAnswers({});
    setQuizSubmitted(stored);
    setQuizScoreLocal(stored ? p.quizScore : null);
    setDrawnQuizItems(null);
  }, [currentDay, currentLesson, progress]);

  const quizPool = useMemo(() => lessonData?.quiz || [], [lessonData?.quiz]);
  const hasQuiz = quizPool.length > 0;

  useEffect(() => {
    if (
      hasQuiz &&
      activeTab === 'quiz' &&
      !quizSubmitted &&
      drawnQuizItems === null &&
      quizPool.length > 0
    ) {
      const count = quizPool.length >= QUIZ_MIN_POOL ? QUIZ_DRAW_COUNT : quizPool.length;
      setDrawnQuizItems(drawRandomQuiz([...quizPool], count));
    }
  }, [hasQuiz, activeTab, quizSubmitted, drawnQuizItems, quizPool]);

  const ex = lessonData?.exerciseDetail;
  const hasExerciseDetail = ex && (ex.hints?.length || ex.starterCode || ex.solutionCode);
  const codeExamplesForTab = (lessonData?.codeExamples || []).filter(
    (exItem) => exItem.lang !== 'table' && !(exItem.title && exItem.title.toLowerCase().includes('table'))
  );
  const hasExamples = codeExamplesForTab.length > 0 || (lessonData?.codeExample && !lessonData?.codeExamples?.some((e) => e.lang === 'table'));
  const hasExercise = lessonData?.exercise || ex?.starterCode || ex?.solutionCode || ex?.hints?.length;
  const hasResources = (lessonData?.resources?.length ?? 0) > 0;

  const tabs = [
    ...(hasExamples ? [{ id: 'examples', label: 'Examples', icon: '💡' }] : []),
    ...(hasExercise ? [{ id: 'exercise', label: 'Exercise', icon: '✏️' }] : []),
    ...(hasQuiz ? [{ id: 'quiz', label: 'Quiz', icon: '📝' }] : []),
    ...(hasResources ? [{ id: 'resources', label: 'Resources', icon: '📚' }] : [])
  ];

  useEffect(() => {
    if (tabs.length > 0 && !tabs.some((t) => t.id === activeTab)) {
      setActiveTab(tabs[0].id);
    }
  }, [currentDay, currentLesson]);

  const dayIndex = curriculum?.findIndex((d) => d.day === currentDay) ?? 0;
  const dayData = curriculum?.[dayIndex];
  const relatedCheatsheet = useMemo(() => {
    const sheets = getCheatsheetsForLesson(dayData?.technology || dayData?.skillPath, lessonData?.title);
    return sheets[0] || null;
  }, [dayData?.technology, dayData?.skillPath, lessonData?.title]);

  if (!lessonData) return null;
  const isFirstLesson = dayIndex === 0 && currentLesson === 0;
  const isLastLesson =
    dayIndex === curriculum.length - 1 &&
    currentLesson === (dayData?.lessons?.length ?? 1) - 1;

  const previous = () => {
    if (currentLesson > 0) {
      onNavigate(currentDay, currentLesson - 1);
    } else if (dayIndex > 0) {
      const prevDay = curriculum[dayIndex - 1];
      onNavigate(prevDay.day, prevDay.lessons.length - 1);
    }
  };

  const next = () => {
    if (currentLesson < (dayData?.lessons?.length ?? 1) - 1) {
      onNavigate(currentDay, currentLesson + 1);
    } else if (dayIndex < curriculum.length - 1) {
      const nextDay = curriculum[dayIndex + 1];
      onNavigate(nextDay.day, 0);
    }
  };

  const markComplete = (options) => onMarkComplete(currentDay, currentLesson, options);

  const textToRead = [
    lessonData?.description || lessonData?.descriptionLong,
    lessonData?.summary,
    (lessonData?.keyPoints || []).map((p) => `• ${p}`).join('\n')
  ].filter(Boolean).join('\n\n');

  const toggleReadAloud = () => {
    if (speechService.isSpeaking()) {
      speechService.stop();
      setIsSpeaking(false);
    } else if (textToRead.trim()) {
      setIsSpeaking(true);
      speechService.speak(textToRead, {
        onEnd: () => setIsSpeaking(false),
        onError: () => setIsSpeaking(false)
      });
    }
  };

  const reportQuizScore = (score) => {
    setQuizSubmitted(true);
    setQuizScoreLocal(score);
    onMarkComplete(currentDay, currentLesson, { quizScore: score });
  };

  const copyToEditor = (code) => {
    if (code) {
      const evt = new CustomEvent('copy-code-to-editor', { detail: code });
      window.dispatchEvent(evt);
    }
  };

  const quizItems = drawnQuizItems || [];

  const skillPath = dayData?.skillPath || curriculum?.[0]?.skillPath;

  return (
    <div className={`lesson-content ${compact ? 'lesson-content-compact' : ''}`}>
      <div className="lesson-hero">
        <div className="lesson-hero-title-row">
          <h1>{lessonData.title}</h1>
          {(lessonData.duration || lessonData.estimatedMinutes) && (
            <span className="lesson-duration-badge" title="Estimated time">
              ⏱ {lessonData.estimatedMinutes ? `${lessonData.estimatedMinutes} min` : lessonData.duration}
            </span>
          )}
        </div>
        <div className="lesson-meta">
          {showReadAloud && textToRead.trim() && (
            <button
              type="button"
              className={`lesson-read-aloud-btn ${isSpeaking ? 'playing' : ''}`}
              onClick={toggleReadAloud}
              title="Optional: hear the lesson read aloud"
            >
              {isSpeaking ? '⏹ Stop' : '🔊 Read aloud'}
            </button>
          )}
          {(lessonData.duration || lessonData.estimatedMinutes) && (
            <span>⏱️ {lessonData.estimatedMinutes ? `${lessonData.estimatedMinutes} min` : lessonData.duration}</span>
          )}
          <span>📊 {lessonData.type}</span>
          {lessonData.difficulty && (
            <span className={`difficulty-badge difficulty-${lessonData.difficulty}`}>
              {lessonData.difficulty}
            </span>
          )}
          {curriculum?.length > 0 && (
            <span title="Your position in this track">
              Module {dayIndex + 1} of {curriculum.length}
              {dayData?.lessons?.length > 0 && ` · Lesson ${currentLesson + 1} of ${dayData.lessons.length}`}
            </span>
          )}
          {dayData?.technology && <span>🔧 {dayData.technology}</span>}
          <button type="button" onClick={toggleBookmark} className={`bookmark-btn ${isBookmarked ? 'bookmarked' : ''}`} title={isBookmarked ? 'Remove bookmark' : 'Bookmark'}>
            {isBookmarked ? '🔖' : '📑'}
          </button>
        </div>
      </div>

      <nav className="lesson-quick-links" aria-label="Quick navigation">
        {dayData?.moduleOverview && currentLesson === 0 && (
          <a
            href="#module-overview"
            onClick={(e) => { e.preventDefault(); document.getElementById('module-overview')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="lesson-quick-link"
          >
            📋 Module Overview
          </a>
        )}
        {skillPath && (
          <Link to={`/practice/${encodeURIComponent(skillPath)}`} className="lesson-quick-link">
            📝 Practice this topic
          </Link>
        )}
        {relatedCheatsheet && (
          <Link to={`/cheatsheets/${relatedCheatsheet}`} className="lesson-quick-link">
            📋 Cheat sheet
          </Link>
        )}
        {(hasExamples || hasExercise) && (
          <Link to="/labs" className="lesson-quick-link">
            💻 Code Editor
          </Link>
        )}
        <a
          href="#lesson-notes"
          onClick={(e) => { e.preventDefault(); document.getElementById('lesson-notes')?.scrollIntoView({ behavior: 'smooth' }); }}
          className="lesson-quick-link"
        >
          📝 Notes
        </a>
        <a
          href="#practice-more"
          onClick={(e) => { e.preventDefault(); document.getElementById('practice-more')?.scrollIntoView({ behavior: 'smooth' }); }}
          className="lesson-quick-link"
        >
          📝 Practise more
        </a>
      </nav>

      <section className="lesson-document-content">
        <EngagementLessonView
          lessonData={lessonData}
          currentDay={currentDay}
          currentLesson={currentLesson}
          dayData={dayData}
          copyToEditor={copyToEditor}
        />
      </section>

      <div id="lesson-notes">
        <Collapsible title="📝 My Notes" defaultOpen={true}>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          onBlur={() => handleSaveNote(notes)}
          placeholder="Add your notes..."
          className="lesson-notes-input"
          rows={4}
        />
      </Collapsible>
      </div>

      {dayData?.moduleOverview && currentLesson === 0 && (
        <div id="module-overview">
        <Collapsible title="📋 Module Overview" defaultOpen={true}>
          <p className="module-overview-text">{dayData.moduleOverview}</p>
        </Collapsible>
        </div>
      )}

      {tabs.length > 0 && (
      <>
      <div className="lesson-tabs">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`tab-btn ${activeTab === t.id ? 'active' : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      <div className="lesson-tab-content">
        {activeTab === 'examples' && (
          <div className="code-examples-section">
            <h3>💡 Code Examples</h3>
            {codeExamplesForTab.length > 0
              ? codeExamplesForTab.map((exItem, i) => (
                  <div key={i} className="code-example">
                    <h4 className="code-example-title">{exItem.title}</h4>
                    <CodeBlock code={exItem.code} />
                    {exItem.expectedOutput && (
                      <div className="expected-output">
                        <strong>Expected output:</strong>
                        <pre>{exItem.expectedOutput}</pre>
                      </div>
                    )}
                    {exItem.badExample && (
                      <Collapsible title="❌ Common mistake to avoid" defaultOpen={false}>
                        <CodeBlock code={exItem.badExample} className="bad-example" />
                      </Collapsible>
                    )}
                    <button onClick={() => copyToEditor(exItem.code)}>
                      📋 Copy to Editor
                    </button>
                  </div>
                ))
              : (lessonData.codeExample && !lessonData.codeExamples?.some((e) => e.lang === 'table')) && (
                  <div className="code-example">
                    <CodeBlock code={lessonData.codeExample} />
                    <button onClick={() => copyToEditor(lessonData.codeExample)}>
                      📋 Copy to Editor
                    </button>
                  </div>
                )}
          </div>
        )}

        {activeTab === 'exercise' && (
          <div className="exercise-section">
            <h3>✏️ Practice Exercise</h3>
            <p className="exercise-text">{lessonData.exercise}</p>
            {ex?.difficulty && (
              <span className={`difficulty-badge difficulty-${ex.difficulty}`}>
                {ex.difficulty}
              </span>
            )}
            {hasExerciseDetail && (
              <div className="exercise-extras">
                {ex.starterCode && (
                  <Collapsible title="📄 Starter Code" defaultOpen={false}>
                    <CodeBlock code={ex.starterCode} />
                    <button onClick={() => copyToEditor(ex.starterCode)}>
                      📋 Use Starter Code
                    </button>
                  </Collapsible>
                )}
                {ex.hints?.length > 0 && (
                  <Collapsible title="💡 Hints" defaultOpen={false}>
                    <ol>
                      {ex.hints.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ol>
                  </Collapsible>
                )}
                {ex.solutionCode && (
                  <Collapsible title="✅ Solution" defaultOpen={false}>
                    <CodeBlock code={ex.solutionCode} />
                    <button onClick={() => copyToEditor(ex.solutionCode)}>
                      📋 Copy Solution
                    </button>
                  </Collapsible>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'quiz' && hasQuiz && (
          <div className="quiz-section">
            <h3>📝 Lesson Assessment</h3>
            {!quizSubmitted ? (
              <>
                <p className="quiz-intro">
                  Questions are randomly selected from a larger pool. Each attempt may show different questions.
                  Pass threshold: {QUIZ_PASS_PERCENT}%.
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    let correct = 0;
                    quizItems.forEach((item, i) => {
                      if (Number(quizAnswers[i]) === item.correct) correct++;
                    });
                    reportQuizScore(correct);
                  }}
                >
                  {quizItems.map((item, i) => (
                    <div key={i} className="quiz-question">
                      <p className="quiz-q">{i + 1}. {item.q}</p>
                      <div className="quiz-options">
                        {item.options.map((opt, j) => (
                          <label key={j} className="quiz-option">
                            <input
                              type="radio"
                              name={`q${i}`}
                              value={j}
                              checked={quizAnswers[i] === String(j)}
                              onChange={() =>
                                setQuizAnswers((prev) => ({ ...prev, [i]: String(j) }))
                              }
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                  <button type="submit" className="quiz-submit">
                    Submit Quiz
                  </button>
                </form>
              </>
            ) : (
              <div className="quiz-result">
                <p className="quiz-score">
                  Score: {quizScoreLocal ?? '—'}/{quizItems.length}
                  {quizItems.length > 0 && (
                    <span className="quiz-percent">
                      {' '}({Math.round(((quizScoreLocal ?? 0) / quizItems.length) * 100)}%)
                    </span>
                  )}
                </p>
                <p className={((quizScoreLocal ?? 0) / Math.max(1, quizItems.length)) * 100 >= QUIZ_PASS_PERCENT ? 'quiz-passed' : 'quiz-failed'}>
                  {((quizScoreLocal ?? 0) / Math.max(1, quizItems.length)) * 100 >= QUIZ_PASS_PERCENT
                    ? '✓ Passed'
                    : `✗ Below ${QUIZ_PASS_PERCENT}% — study the material and retry.`}
                </p>
                <button
                  type="button"
                  className="quiz-retry-btn"
                  onClick={() => {
                    setDrawnQuizItems(null);
                    setQuizSubmitted(false);
                    setQuizScoreLocal(null);
                    setQuizAnswers({});
                    onClearQuizScore?.(currentDay, currentLesson);
                  }}
                >
                  Retry (new random questions)
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'resources' && (
          <div className="resources-section">
            <h3>📚 Further Reading</h3>
            {lessonData.resources?.length > 0 ? (
              <ul className="resources-list">
                {lessonData.resources.map((r, i) => (
                  <li key={i}>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {r.title}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="no-resources">No additional resources for this lesson.</p>
            )}
          </div>
        )}
      </div>
      </>
      )}

      <div id="practice-more" className="lesson-next-steps">
          <h3 className="lesson-next-steps-title">Practice more</h3>
          <div className="lesson-next-steps-grid">
            {hasQuiz && (
              <div className="lesson-next-step">
                <span className="lesson-next-step-icon">📝</span>
                <p>Test yourself with the lesson quiz.</p>
                <button type="button" onClick={() => setActiveTab('quiz')} className="lesson-next-step-btn">
                  Go to Quiz
                </button>
              </div>
            )}
            {relatedCheatsheet && (
              <div className="lesson-next-step">
                <span className="lesson-next-step-icon">📋</span>
                <p>Need a quick reference? Check the cheat sheet.</p>
                <Link to={`/cheatsheets/${relatedCheatsheet}`} className="lesson-next-step-btn">
                  View Cheat Sheet
                </Link>
              </div>
            )}
            {(hasExamples || hasExercise) && (
              <div className="lesson-next-step">
                <span className="lesson-next-step-icon">💻</span>
                <p>Try the code in the Labs playground.</p>
                <Link to="/labs" className="lesson-next-step-btn">
                  Open Labs
                </Link>
              </div>
            )}
            <div className="lesson-next-step">
              <span className="lesson-next-step-icon">📝</span>
              <p>More practice questions for this track.</p>
              <Link to={dayData?.skillPath ? `/practice/${encodeURIComponent(dayData.skillPath)}` : '/practice'} className="lesson-next-step-btn">
                Practice Exams
              </Link>
            </div>
          </div>
        </div>

      <div className="lesson-confidence">
        <ConfidenceRating day={currentDay} lesson={currentLesson} lessonTitle={lessonData?.title} />
      </div>

      <div className="lesson-feedback">
        <p className="feedback-prompt">Was this lesson helpful?</p>
        {!ratingSubmitted ? (
          <div className="feedback-rating">
            {[1, 2, 3, 4, 5].map((r) => (
              <button
                key={r}
                type="button"
                className={`rating-btn ${rating === r ? 'selected' : ''}`}
                onClick={() => setRating(r)}
                aria-label={`Rate ${r} stars`}
              >
                {r} ★
              </button>
            ))}
            <input
              type="text"
              placeholder="Optional feedback..."
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              className="feedback-text-input"
            />
            <button type="button" onClick={handleSubmitRating} disabled={!rating} className="feedback-submit">
              Submit
            </button>
          </div>
        ) : (
          <p className="feedback-thanks">Thanks for your feedback!</p>
        )}
      </div>

      <div className="lesson-actions">
        <button onClick={previous} disabled={isFirstLesson}>
          ← Previous Lesson
        </button>
        <button onClick={markComplete} className="complete-btn">
          ✓ Mark as Complete
        </button>
        <button onClick={next} disabled={isLastLesson}>
          Next Lesson →
        </button>
      </div>
    </div>
  );
}

export default LessonContent;
