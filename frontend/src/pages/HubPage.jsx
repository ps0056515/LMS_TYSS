/**
 * Exploration Hub — Simplilearn-style.
 * Today's Learning + course cards. Links to /app/learn/:trackId.
 */
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useAppTools } from '../context/AppToolsContext';
import AssessmentModal from '../components/AssessmentModal';
import OnboardingModal from '../components/OnboardingModal';
import { fetchCategories, fetchSkillPaths, fetchTodaysLessons } from '../services/curriculumService';
import { fetchExternalResources } from '../services/resourcesService';
import { ExternalResourcesBlock, ResourceLibrary } from '../components/ExternalResourcesBlock';
import SyllabusPreviewModal from '../components/SyllabusPreviewModal';
import { ROLE_TRACKS } from '../data/roleTracks';
import * as progressService from '../services/progressService';
import * as assessmentService from '../services/assessmentService';
import { getRecommendations } from '../services/recommendationsService';
import './HubPage.css';

function getTrackProgress(progress, trackDays) {
  if (!trackDays?.length) return { completed: 0, total: 0, percent: 0 };
  let total = 0;
  let completed = 0;
  trackDays.forEach((d) => {
    (d.lessons || []).forEach((_, j) => {
      total++;
      const key = `${d.day}-${j}`;
      if (progress[key] === true || (progress[key]?.completed === true)) completed++;
    });
  });
  return { completed, total, percent: total > 0 ? Math.round((completed / total) * 100) : 0 };
}

function getNextLesson(progress, trackDays) {
  if (!trackDays?.length) return null;
  for (let i = 0; i < trackDays.length; i++) {
    const d = trackDays[i];
    for (let j = 0; j < (d.lessons?.length || 0); j++) {
      const key = `${d.day}-${j}`;
      if (!(progress[key] === true || (progress[key]?.completed === true))) {
        return { day: d.day, lesson: j, title: d.lessons[j]?.title, dayTitle: d.title };
      }
    }
  }
  return null;
}

function encodeTrackId(name) {
  return encodeURIComponent(name || '');
}

const PINNED_KEY = 'skillforge-pinned-tracks';
const MAX_PINNED = 9;

function loadPinnedTracks() {
  try {
    const raw = localStorage.getItem(PINNED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, MAX_PINNED) : [];
  } catch {
    return [];
  }
}

function savePinnedTracks(list) {
  try {
    localStorage.setItem(PINNED_KEY, JSON.stringify(list.slice(0, MAX_PINNED)));
  } catch (e) {
    console.warn('Could not save pinned tracks', e);
  }
}

function parseDurationMinutes(dur) {
  if (!dur || typeof dur !== 'string') return 0;
  const m = dur.match(/(\d+)\s*(min|m|hour|hr|h)/i);
  if (!m) return 0;
  const num = parseInt(m[1], 10);
  if (/hour|hr|h/i.test(m[2])) return num * 60;
  return num;
}

function getTrackTotalHours(days) {
  if (!days?.length) return 0;
  let totalMin = 0;
  days.forEach((d) => {
    (d.lessons || []).forEach((l) => {
      totalMin += parseDurationMinutes(l?.duration);
    });
  });
  return Math.round(totalMin / 60);
}

export default function HubPage() {
  const [categories, setCategories] = useState([]);
  const [progress, setProgress] = useState({});
  const [streak, setStreak] = useState(0);
  const [recommendations, setRecommendations] = useState(null);
  const [showAssessment, setShowAssessment] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [roleFilter, setRoleFilter] = useState(null);
  const [resourcesMap, setResourcesMap] = useState({});
  const [expandedCategories, setExpandedCategories] = useState({});
  const [syllabusTrack, setSyllabusTrack] = useState(null);
  const [todaysLessons, setTodaysLessons] = useState([]);
  const [pinnedTracks, setPinnedTracks] = useState(loadPinnedTracks);
  const { user } = useAuth();
  const tools = useAppTools();
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const cats = await fetchCategories();
        if (cats?.length) {
          setCategories(cats);
        } else {
          const paths = await fetchSkillPaths();
          setCategories([{ id: 'all', label: 'All Tracks', icon: '📚', tracks: paths || [] }]);
        }
      } catch (e) {
        console.warn('Curriculum load failed:', e);
      }
    };
    load();
  }, []);

  useEffect(() => {
    fetchExternalResources().then((data) => {
      const map = {};
      const topics = data.topics || {};
      const skillPathToTopics = data.skillPathToTopics || {};
      Object.entries(skillPathToTopics).forEach(([skillPath, topicKeys]) => {
        const list = [];
        const seen = new Set();
        topicKeys.forEach((key) => {
          const topic = topics[key];
          if (topic?.resources) {
            topic.resources.forEach((r) => {
              if (!seen.has(r.url)) {
                seen.add(r.url);
                list.push({ ...r, topicLabel: topic.label });
              }
            });
          }
        });
        if (list.length) map[skillPath] = list;
      });
      setResourcesMap(map);
    });
  }, []);

  const allSkillPaths = categories.flatMap((c) => c.tracks || []);
  const skillPaths = roleFilter
    ? allSkillPaths.filter((sp) => roleFilter.tracks.includes(sp.name))
    : allSkillPaths;

  useEffect(() => {
    progressService.getProgress().then((p) => setProgress(p || {})).catch(() => {});
    progressService.getStreak().then((d) => setStreak(d?.streak || 0)).catch(() => {});
    assessmentService.getAssessmentResult().then((r) => {
      if (r?.hasResult) setShowAssessment(false);
    }).catch(() => {});
    getRecommendations().then((r) => r && setRecommendations(r)).catch(() => {});
    setLoaded(true);
  }, [user]);

  useEffect(() => {
    fetchTodaysLessons().then(setTodaysLessons).catch(() => setTodaysLessons([]));
  }, []);

  const dismissAssessment = () => setShowAssessment(false);

  // Find "continue" across all tracks (first incomplete)
  let continueTrack = null;
  let continueLesson = null;
  for (const sp of allSkillPaths) {
    const next = getNextLesson(progress, sp.days);
    if (next) {
      continueTrack = sp;
      continueLesson = next;
      break;
    }
  }

  // Quick win: shortest lesson from first incomplete in any track (simplified: use first track with next)
  const quickWinTrack = continueTrack || allSkillPaths[0];
  const quickWinLesson = continueLesson || (quickWinTrack?.days?.[0]?.lessons?.[0]
    ? { day: quickWinTrack.days[0].day, lesson: 0, title: quickWinTrack.days[0].lessons[0]?.title }
    : null);

  const completedTracks = allSkillPaths.filter((sp) => {
    const { percent } = getTrackProgress(progress, sp.days);
    return percent >= 80;
  }).map((sp) => sp.name);

  useEffect(() => {
    if (tools) {
      const flatDays = (continueTrack || allSkillPaths[0])?.days || [];
      tools.setCurriculumForNotes(flatDays);
      tools.setNavigateToLesson(() => (day, lesson) => {
        const track = continueTrack || allSkillPaths[0];
        if (track) navigate(`/app/learn/${encodeTrackId(track.name)}?day=${day}&lesson=${lesson}`);
      });
    }
  }, [tools, continueTrack, allSkillPaths, navigate]);

  useEffect(() => {
    if (tools) {
      tools.setCompletedTracksForBadges(completedTracks);
      tools.setStreak(streak);
    }
  }, [tools, completedTracks, streak]);

  const completedLessons = Object.keys(progress).filter(
    (k) => progress[k] === true || (progress[k]?.completed === true)
  ).length;

  const togglePin = (name) => {
    setPinnedTracks((prev) => {
      const next = prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name].slice(0, MAX_PINNED);
      savePinnedTracks(next);
      return next;
    });
  };

  const toggleCategory = (catId) => {
    setExpandedCategories((prev) => ({ ...prev, [catId]: !prev[catId] }));
  };

  return (
    <div className="hub-page">
      {syllabusTrack && (
        <SyllabusPreviewModal trackName={syllabusTrack} onClose={() => setSyllabusTrack(null)} />
      )}
      {showOnboarding && (
        <OnboardingModal onClose={() => setShowOnboarding(false)} />
      )}
      {showAssessment && (
        <AssessmentModal
          onComplete={dismissAssessment}
          onSkip={dismissAssessment}
        />
      )}
      <main className="hub-main">
        <section className="hub-hero">
          <h1>Your learning hub</h1>
          <p className="hub-hero-sub">Pick a track, complete lessons, and build job-ready skills. Read → Code → Review.</p>
          <div className="hub-role-chips">
            <span className="hub-role-label">Start by role:</span>
            {ROLE_TRACKS.map((r) => (
              <button
                key={r.id}
                type="button"
                className={`hub-role-chip ${roleFilter?.id === r.id ? 'active' : ''}`}
                onClick={() => setRoleFilter(roleFilter?.id === r.id ? null : r)}
                title={r.description}
              >
                {r.icon} {r.label}
              </button>
            ))}
          </div>
        </section>

        {/* Practice & Tools — prominent, right after hero */}
        <section className="hub-practice-tools hub-practice-tools-prominent">
          <h2>🛠️ Practice & Tools</h2>
          <p className="hub-practice-intro">Test yourself, get quick reference, and practice coding—tailored to your learning.</p>
          <div className="hub-practice-grid">
            <Link to={continueTrack ? `/practice/${encodeTrackId(continueTrack.name)}` : '/practice'} className="hub-practice-card">
              <span className="hub-practice-icon">📝</span>
              <span className="hub-practice-title">Practice Exams</span>
              <span className="hub-practice-desc">{continueTrack ? `Practice ${continueTrack.name} questions` : 'Quiz yourself on Java, Python, AWS, DSA.'} Review or timed mode with explanations.</span>
            </Link>
            <Link to="/cheatsheets" className="hub-practice-card">
              <span className="hub-practice-icon">📋</span>
              <span className="hub-practice-title">Cheat Sheets</span>
              <span className="hub-practice-desc">One-page references for Java, Spring, SQL, React, AWS. Find answers fast.</span>
            </Link>
            <Link to="/labs" className="hub-practice-card">
              <span className="hub-practice-icon">💻</span>
              <span className="hub-practice-title">Labs</span>
              <span className="hub-practice-desc">Code in-browser. Java, Python, SQL, JavaScript playgrounds—no setup.</span>
            </Link>
            <Link to="/app/interviews" className="hub-practice-card">
              <span className="hub-practice-icon">🎤</span>
              <span className="hub-practice-title">AI Mock Interviews</span>
              <span className="hub-practice-desc">Role-based practice. Backend, Frontend, Full Stack, Data—AI interviewer for each.</span>
            </Link>
            <Link to="/flashcards" className="hub-practice-card">
              <span className="hub-practice-icon">🃏</span>
              <span className="hub-practice-title">Flashcards</span>
              <span className="hub-practice-desc">Reinforce key points from the curriculum. Spaced repetition.</span>
            </Link>
            <Link to="/courses" className="hub-practice-card">
              <span className="hub-practice-icon">🎬</span>
              <span className="hub-practice-title">External Courses</span>
              <span className="hub-practice-desc">Scrimba-style catalog. React, JavaScript, CSS—many free. Browse and link out.</span>
            </Link>
          </div>
        </section>

        {roleFilter && (
          <section className="hub-start-by-role">
            <h2>📋 {roleFilter.label}</h2>
            <p className="hub-role-desc">{roleFilter.description}</p>
            <div className="hub-role-track-list">
              {skillPaths.filter((sp) => roleFilter.tracks.includes(sp.name)).map((sp) => {
                const { completed, total, percent } = getTrackProgress(progress, sp.days);
                const hours = getTrackTotalHours(sp.days);
                return (
                  <Link
                    key={sp.name}
                    to={`/app/learn/${encodeTrackId(sp.name)}`}
                    className="hub-role-track-card"
                  >
                    <span className="hub-role-track-name">{sp.name}</span>
                    <span className="hub-role-track-meta">
                      {total} lessons{hours > 0 ? ` · ~${hours}h` : ''}
                    </span>
                    <div className="hub-role-track-progress">
                      <div className="hub-role-track-bar" style={{ width: `${percent}%` }} />
                    </div>
                    <span className="hub-role-track-cta">{percent > 0 ? '▶ Continue' : 'Start'}</span>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Today's Class (scheduled lessons) */}
        {todaysLessons.length > 0 && (
          <section className="hub-today hub-todays-class">
            <h2>📅 Today&apos;s Class</h2>
            <div className="hub-today-grid ux-stagger">
              {todaysLessons.map((item) => (
                <div key={`${item.skillPath}-${item.day}-${item.lessonIndex}`} className="hub-today-card continue">
                  <span className="hub-today-label">{item.chapter || item.dayTitle}</span>
                  <p className="hub-today-title">{item.lessonTitle}</p>
                  <p className="hub-today-sub">{item.skillPath}</p>
                  <Link
                    to={`/app/learn/${encodeTrackId(item.skillPath)}?day=${item.day}&lesson=${item.lessonIndex}`}
                    className="hub-today-btn"
                  >
                    Open Lesson
                  </Link>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Today's Learning */}
        <section className="hub-today">
          <h2>📅 Today&apos;s Learning</h2>
          <div className="hub-today-grid ux-stagger">
            {!continueLesson && !quickWinLesson && skillPaths.length > 0 && (
              <div className="hub-today-card hub-today-empty">
                <span className="hub-today-label">Get started</span>
                <p className="hub-today-title">Pick a track below</p>
                <p className="hub-today-sub">Choose a learning path and start your first lesson.</p>
              </div>
            )}
            {continueLesson && continueTrack && (
              <div className="hub-today-card continue">
                <span className="hub-today-label">Continue where you left off</span>
                <p className="hub-today-title">{continueTrack.name}</p>
                <p className="hub-today-sub">{continueLesson.dayTitle} → {continueLesson.title}</p>
                <Link
                  to={`/app/learn/${encodeTrackId(continueTrack.name)}?day=${continueLesson.day}&lesson=${continueLesson.lesson}`}
                  className="hub-today-btn"
                >
                  ▶ Continue
                </Link>
              </div>
            )}
            {quickWinLesson && quickWinTrack && (!continueLesson || quickWinTrack !== continueTrack) && (
              <div className="hub-today-card quick-win">
                <span className="hub-today-label">Quick win (~5 min)</span>
                <p className="hub-today-title">{quickWinLesson.title}</p>
                <p className="hub-today-sub">{quickWinTrack.name}</p>
                <Link
                  to={`/app/learn/${encodeTrackId(quickWinTrack.name)}?day=${quickWinLesson.day}&lesson=${quickWinLesson.lesson}`}
                  className="hub-today-btn"
                >
                  Start
                </Link>
              </div>
            )}
            <div className="hub-today-card stats">
              <span className="hub-today-label">Your progress</span>
              <p className="hub-today-title">{completedLessons} lessons done</p>
              <p className="hub-today-sub">{streak > 0 ? `🔥 ${streak} day streak` : 'Start a streak today!'}</p>
            </div>
            {(recommendations?.recommendedSkillPath || recommendations?.readinessScore != null) && (
              <div className="hub-today-card recommended">
                <span className="hub-today-label">Recommended for you</span>
                {recommendations?.readinessScore != null && (
                  <p className="hub-today-sub">🎯 Readiness: {recommendations.readinessScore}/100 ({recommendations.readinessLevel || ''})</p>
                )}
                {recommendations?.recommendedSkillPath && (
                  <>
                    <p className="hub-today-title">{recommendations.recommendedSkillPath}</p>
                    <Link
                      to={`/app/learn/${encodeTrackId(recommendations.recommendedSkillPath)}`}
                      className="hub-today-btn"
                    >
                      Explore
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Resource Library */}
        <ResourceLibrary />

        {/* Learning Tracks - Collapsible accordion by category */}
        <section className="hub-tracks">
          <div className="hub-tracks-head">
            <div>
              <h2>📚 Learning Tracks</h2>
              <p className="hub-tracks-intro">Click a category to expand. No need to scroll through everything.</p>
            </div>
            <div className="hub-tracks-actions">
              <button
                type="button"
                className="hub-tracks-expand-btn"
                onClick={() => {
                  const ids = {};
                  categories.forEach((c) => { ids[c.id] = true; });
                  setExpandedCategories(ids);
                }}
              >
                Expand all
              </button>
              <button
                type="button"
                className="hub-tracks-expand-btn"
                onClick={() => setExpandedCategories({})}
              >
                Collapse all
              </button>
            </div>
          </div>
          {loaded && categories.length === 0 ? (
            <div className="hub-empty-state">
              <span className="hub-empty-icon">📚</span>
              <h3>No tracks available yet</h3>
              <p>Learning tracks are being set up. Check back soon or contact your administrator.</p>
            </div>
          ) : (
          <div className="hub-tracks-accordion">
            {categories
            .filter((cat) => !roleFilter || (cat.tracks || []).some((sp) => roleFilter.tracks.includes(sp.name)))
            .map((cat, catIndex) => {
              const trackCount = (cat.tracks || []).filter((sp) => !roleFilter || roleFilter.tracks.includes(sp.name)).length;
              const categoryProgress = (cat.tracks || []).reduce((acc, sp) => {
                const { percent } = getTrackProgress(progress, sp.days);
                return acc + percent;
              }, 0) / Math.max(trackCount, 1);
              const hasProgress = (cat.tracks || []).some((sp) => {
                const { completed } = getTrackProgress(progress, sp.days);
                return completed > 0;
              });
              const isExpanded = expandedCategories.hasOwnProperty(cat.id)
                ? expandedCategories[cat.id]
                : hasProgress || catIndex === 0;
              return (
            <div key={cat.id} className={`hub-tech-category hub-tech-category-accordion ${isExpanded ? 'expanded' : ''}`}>
              <button
                type="button"
                className="hub-tech-category-header"
                onClick={() => toggleCategory(cat.id)}
                aria-expanded={isExpanded}
              >
                <span className="hub-tech-category-left">
                  <span className="hub-tech-icon">{cat.icon}</span>
                  <span className="hub-tech-category-label">{cat.label}</span>
                  <span className="hub-tech-category-badge">{trackCount} track{trackCount !== 1 ? 's' : ''}</span>
                  {hasProgress && (
                    <span className="hub-tech-category-progress-badge">{Math.round(categoryProgress)}%</span>
                  )}
                </span>
                <span className="hub-tech-category-chevron">{isExpanded ? '▲' : '▼'}</span>
              </button>
              <div className="hub-tech-category-body">
                <div className="hub-track-grid ux-stagger">
                  {(cat.tracks || [])
                    .filter((sp) => !roleFilter || roleFilter.tracks.includes(sp.name))
                    .sort((a, b) => {
                      const aPin = pinnedTracks.includes(a.name);
                      const bPin = pinnedTracks.includes(b.name);
                      if (aPin && !bPin) return -1;
                      if (!aPin && bPin) return 1;
                      return 0;
                    })
                    .map((sp) => {
                    const { completed, total, percent } = getTrackProgress(progress, sp.days);
                    const isStarted = completed > 0;
                    const isPinned = pinnedTracks.includes(sp.name);
                    return (
                      <div key={sp.name} className={`hub-track-card ${isPinned ? 'pinned' : ''}`}>
                        <div className="hub-track-header">
                          <h3>{sp.name}</h3>
                          <button
                            type="button"
                            className={`hub-track-pin-btn ${isPinned ? 'pinned' : ''}`}
                            onClick={(e) => { e.preventDefault(); togglePin(sp.name); }}
                            title={isPinned ? 'Unpin' : `Pin (max ${MAX_PINNED})`}
                            aria-label={isPinned ? 'Unpin track' : 'Pin track'}
                          >
                            {isPinned ? '📌' : '📍'}
                          </button>
                          {sp.targetLevel && (
                            <span className={`hub-track-level level-${(sp.targetLevel || '').toLowerCase()}`}>
                              {sp.targetLevel}
                            </span>
                          )}
                        </div>
                        <p className="hub-track-meta">
                          {(sp.days?.length || 0)} modules · {total} lessons
                          {getTrackTotalHours(sp.days) > 0 && ` · ~${getTrackTotalHours(sp.days)}h`}
                          {sp.prerequisites?.length > 0 && ` · Prereqs: ${sp.prerequisites.slice(0, 2).join(', ')}`}
                        </p>
                        <div className="hub-track-progress">
                          <div className="hub-track-progress-bar">
                            <div className="hub-track-progress-fill" style={{ width: `${percent}%` }} />
                          </div>
                          <span>{percent}% completed</span>
                        </div>
                        <div className="hub-track-actions">
                          <Link
                            to={`/app/learn/${encodeTrackId(sp.name)}`}
                            className={`hub-track-cta ${isStarted ? 'continue' : 'start'}`}
                          >
                            {isStarted ? '▶ Continue' : 'Start'}
                          </Link>
                          <button
                            type="button"
                            className="hub-track-syllabus-btn"
                            onClick={() => setSyllabusTrack(sp.name)}
                          >
                            View Syllabus
                          </button>
                        </div>
                        <ExternalResourcesBlock skillPath={sp.name} resourcesMap={resourcesMap} />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            );
            })}
            {loaded && skillPaths.length === 0 && categories.length > 0 && (
              <div className="hub-empty-state">
                <span className="hub-empty-icon">📂</span>
                <h3>No tracks in these categories</h3>
                <p>Tracks will appear when they&apos;re added. Contact your administrator.</p>
              </div>
            )}
          </div>
          )}
        </section>

        {!loaded && (
          <div className="hub-loading">
            <p>Loading…</p>
          </div>
        )}
      </main>
    </div>
  );
}
