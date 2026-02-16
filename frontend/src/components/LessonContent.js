import React, { useState, useEffect, useMemo } from 'react';
import { getNotes, saveNote, addBookmark, removeBookmark, getBookmarks } from '../services/progressService';
import Diagram from './Diagram';
import CodeBlock from './CodeBlock';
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

function getVideoEmbed(url) {
  if (!url) return null;
  const u = url.trim();
  const ytMatch = u.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/);
  if (ytMatch) {
    return { type: 'youtube', src: `https://www.youtube.com/embed/${ytMatch[1]}` };
  }
  const vimeoMatch = u.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return { type: 'vimeo', src: `https://player.vimeo.com/video/${vimeoMatch[1]}` };
  }
  return { type: 'direct', src: u };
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
  onClearQuizScore
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [objectiveChecks, setObjectiveChecks] = useState({});
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScoreLocal, setQuizScoreLocal] = useState(null);
  const [drawnQuizItems, setDrawnQuizItems] = useState(null);
  const [notes, setNotes] = useState('');
  const [bookmarks, setBookmarks] = useState([]);
  const key = `${currentDay}-${currentLesson}`;
  const isBookmarked = bookmarks.includes(key);

  useEffect(() => {
    getNotes().then((n) => setNotes(n[key] || ''));
    getBookmarks().then(setBookmarks);
  }, [key]);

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

  if (!lessonData) return null;

  const dayIndex = curriculum?.findIndex((d) => d.day === currentDay) ?? 0;
  const dayData = curriculum?.[dayIndex];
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

  const toggleObjective = (i) => {
    setObjectiveChecks((prev) => ({ ...prev, [i]: !prev[i] }));
  };

  const quizItems = drawnQuizItems || [];
  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📖' },
    { id: 'examples', label: 'Examples', icon: '💡' },
    { id: 'exercise', label: 'Exercise', icon: '✏️' },
    ...(hasQuiz ? [{ id: 'quiz', label: 'Quiz', icon: '📝' }] : []),
    { id: 'resources', label: 'Resources', icon: '📚' }
  ];

  const ex = lessonData.exerciseDetail;
  const hasExerciseDetail = ex && (ex.hints?.length || ex.starterCode || ex.solutionCode);

  const atAGlance = lessonData.atAGlance;
  const fullDescription = lessonData.descriptionLong || lessonData.description;
  const descriptionParagraphs = fullDescription
    ? fullDescription.split(/\n\n+/).filter(Boolean)
    : [];

  const isDenseLesson =
    (lessonData.whiteboardDiagram ? 1 : 0) +
    (lessonData.keyPoints?.length > 0 ? 1 : 0) +
    (lessonData.summary ? 1 : 0) +
    (lessonData.pitfalls?.length > 0 ? 1 : 0) +
    (lessonData.prerequisites?.length > 0 ? 1 : 0) >=
    3;
  const collapseSecondary = isDenseLesson;

  return (
    <div className="lesson-content">
      <div className="lesson-hero">
        <h1>{lessonData.title}</h1>
        {atAGlance && atAGlance.length > 0 ? (
          <div className="at-a-glance">
            <h3 className="at-a-glance-title">At a glance</h3>
            <ul className="at-a-glance-list">
              {atAGlance.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null}
        <div className="lesson-description">
          {descriptionParagraphs.length > 0 ? (
            descriptionParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))
          ) : (
            <p>{fullDescription}</p>
          )}
        </div>
        <div className="lesson-meta">
          <span>⏱️ {lessonData.duration}</span>
          <span>📊 {lessonData.type}</span>
          {lessonData.difficulty && (
            <span className={`difficulty-badge difficulty-${lessonData.difficulty}`}>
              {lessonData.difficulty}
            </span>
          )}
          <span>Day {currentDay}</span>
          {dayData?.week && <span>Week {dayData.week}</span>}
          {dayData?.technology && <span>🔧 {dayData.technology}</span>}
          <button type="button" onClick={toggleBookmark} className={`bookmark-btn ${isBookmarked ? 'bookmarked' : ''}`} title={isBookmarked ? 'Remove bookmark' : 'Bookmark'}>
            {isBookmarked ? '🔖' : '📑'}
          </button>
        </div>
      </div>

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

      {dayData?.moduleOverview && (
        <Collapsible title="📋 Module Overview" defaultOpen={true}>
          <p className="module-overview-text">{dayData.moduleOverview}</p>
        </Collapsible>
      )}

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
        {activeTab === 'overview' && (
          <>
            {lessonData.whiteboardDiagram && (
              <Collapsible title="📐 Whiteboard Diagram" defaultOpen={true}>
                <p className="whiteboard-caption">Build intuition visually—trace through this diagram as you read:</p>
                <Diagram
                  diagram={
                    typeof lessonData.whiteboardDiagram === 'object'
                      ? lessonData.whiteboardDiagram
                      : { ascii: lessonData.whiteboardDiagram }
                  }
                  caption={lessonData.whiteboardDiagram?.caption}
                />
              </Collapsible>
            )}
            <Collapsible title="🎬 Video" defaultOpen={!!lessonData.videoUrl && !collapseSecondary}>
              {lessonData.videoUrl ? (() => {
                const embed = getVideoEmbed(lessonData.videoUrl);
                return (
                  <div className="lesson-video-embed">
                    {embed.type === 'direct' ? (
                      <video
                        src={embed.src}
                        controls
                        className="lesson-video-player"
                      />
                    ) : (
                      <iframe
                        src={embed.src}
                        title="Lesson video"
                        className="lesson-video-player lesson-video-iframe"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    )}
                    <a
                      href={lessonData.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="video-link-external"
                    >
                      Open video in new tab ↗
                    </a>
                  </div>
                );
              })() : (
                <p className="video-placeholder">
                  No video link for this lesson. Add one in the lesson content using:{' '}
                  <code>**Video:** https://your-video-url</code>
                </p>
              )}
            </Collapsible>
            {lessonData.prerequisites?.length > 0 && (
              <Collapsible title="📌 Prerequisites" defaultOpen={!collapseSecondary}>
                <p>Complete these lessons first:</p>
                <ul>
                  {lessonData.prerequisites.map((pid) => (
                    <li key={pid}>Lesson {pid}</li>
                  ))}
                </ul>
              </Collapsible>
            )}

            {lessonData.keyPoints && lessonData.keyPoints.length > 0 && (
              <div className="key-points sticky-objectives">
                <h3>🎯 Learning Objectives</h3>
                <p className="key-points-intro">
                  By the end of this lesson, you will be able to:
                </p>
                <ul>
                  {lessonData.keyPoints.map((point, i) => (
                    <li key={i}>
                      <button
                        type="button"
                        className="objective-check"
                        onClick={() => toggleObjective(i)}
                        aria-label={`Mark objective ${i + 1} complete`}
                      >
                        {objectiveChecks[i] ? '☑' : '☐'}
                      </button>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {lessonData.summary && (
              <Collapsible title="📝 Summary" defaultOpen={!collapseSecondary}>
                <p>{lessonData.summary}</p>
              </Collapsible>
            )}

            {lessonData.pitfalls?.length > 0 && (
              <Collapsible title="⚠️ Common Pitfalls" defaultOpen={!collapseSecondary}>
                <ul>
                  {lessonData.pitfalls.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </Collapsible>
            )}
          </>
        )}

        {activeTab === 'examples' && (
          <div className="code-examples-section">
            <h3>💡 Code Examples</h3>
            {lessonData.codeExamples?.length > 0
              ? lessonData.codeExamples.map((exItem, i) => (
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
              : lessonData.codeExample && (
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
