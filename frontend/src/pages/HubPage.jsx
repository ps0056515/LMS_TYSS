/**
 * Exploration Hub — Simplilearn-style.
 * Today's Learning + course cards. Links to /app/learn/:trackId.
 */
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useAppTools } from '../context/AppToolsContext';
import AssessmentModal from '../components/AssessmentModal';
import OnboardingModal, { hasSeenOnboarding } from '../components/OnboardingModal';
import { fetchCategories, fetchSkillPaths, fetchTodaysLessons } from '../services/curriculumService';
import { fetchExternalResources } from '../services/resourcesService';
import { ExternalResourcesBlock, ResourceLibrary } from '../components/ExternalResourcesBlock';
import SyllabusPreviewModal from '../components/SyllabusPreviewModal';
import { GOAL_CHIPS } from '../data/roleTracks';
import HubTopicBrowse from '../components/HubTopicBrowse';
import * as progressService from '../services/progressService';
import * as practiceService from '../services/practiceService';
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

function getTimeGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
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
  const [goalFilter, setGoalFilter] = useState(null);
  const [resourcesMap, setResourcesMap] = useState({});
  const [expandedCategories, setExpandedCategories] = useState({});
  const [syllabusTrack, setSyllabusTrack] = useState(null);
  const [todaysLessons, setTodaysLessons] = useState([]);
  const [pinnedTracks, setPinnedTracks] = useState(loadPinnedTracks);
  const [bookmarks, setBookmarks] = useState([]);
  const [lastVisited, setLastVisited] = useState(null);
  const [weakAreas, setWeakAreas] = useState([]);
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
  const skillPaths = goalFilter
    ? allSkillPaths.filter((sp) => goalFilter.tracks.includes(sp.name))
    : allSkillPaths;

  useEffect(() => {
    progressService.getProgress().then((p) => setProgress(p || {})).catch(() => {});
    progressService.getLastVisited().then(setLastVisited).catch(() => {});
    practiceService.getAttemptHistory().then((h) => setWeakAreas(h?.weakAreas || [])).catch(() => setWeakAreas([]));
    progressService.getStreak().then((d) => setStreak(d?.streak || 0)).catch(() => {});
    progressService.getBookmarks().then((b) => setBookmarks(b || [])).catch(() => setBookmarks([]));
    assessmentService.getAssessmentResult().then((r) => {
      setShowAssessment(!r?.hasResult);
    }).catch(() => {});
    getRecommendations().then((r) => r && setRecommendations(r)).catch(() => {});
    setLoaded(true);
  }, [user]);

  useEffect(() => {
    fetchTodaysLessons().then(setTodaysLessons).catch(() => setTodaysLessons([]));
  }, []);

  const dismissAssessment = () => {
    setShowAssessment(false);
    if (!hasSeenOnboarding() && isNewUser) setShowOnboarding(true);
  };

  // Find "continue" — prefer last visited lesson, else first incomplete
  let continueTrack = null;
  let continueLesson = null;
  if (lastVisited) {
    const sp = allSkillPaths.find((p) => p.name === lastVisited.skillPath);
    if (sp) {
      const dayData = sp.days?.find((d) => d.day === lastVisited.day);
      const les = dayData?.lessons?.[lastVisited.lessonIndex];
      if (les) {
        continueTrack = sp;
        continueLesson = { day: lastVisited.day, lesson: lastVisited.lessonIndex, title: les.title, dayTitle: dayData?.title };
      }
    }
  }
  if (!continueTrack || !continueLesson) {
    for (const sp of allSkillPaths) {
      const next = getNextLesson(progress, sp.days);
      if (next) {
        continueTrack = sp;
        continueLesson = next;
        break;
      }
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

  const isNewUser = completedLessons === 0;
  const [expandPracticeTools, setExpandPracticeTools] = useState(false);
  const [expandResourceLibrary, setExpandResourceLibrary] = useState(false);
  const [searchParams] = useSearchParams();
  const [expandTopicBrowse, setExpandTopicBrowse] = useState(() => searchParams.get('expand') === 'topics');

  useEffect(() => {
    if (!isNewUser) {
      setExpandPracticeTools(true);
      setExpandResourceLibrary(true);
    }
  }, [isNewUser]);

  // Show onboarding for new users who have done assessment (or skipped) but never saw onboarding
  useEffect(() => {
    if (loaded && !showAssessment && !hasSeenOnboarding()) {
      const completed = Object.keys(progress).filter(
        (k) => progress[k] === true || (progress[k]?.completed === true)
      ).length;
      if (completed === 0) setShowOnboarding(true);
    }
  }, [loaded, showAssessment, progress]);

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
        {/* 1. Goal chips — top-level filters */}
        <section className="hub-goal-section hub-goal-section-top">
          <h2 className="hub-goal-heading">What&apos;s your goal?</h2>
          <div className="hub-role-chips hub-goal-chips">
            {GOAL_CHIPS.map((g) => (
              <button
                key={g.id}
                type="button"
                className={`hub-role-chip ${goalFilter?.id === g.id ? 'active' : ''}`}
                onClick={() => setGoalFilter(goalFilter?.id === g.id ? null : g)}
                title={g.description}
              >
                {g.icon} {g.label}
              </button>
            ))}
          </div>
        </section>

        {/* 2. Hero — greeting + streak + lessons */}
        <section className="hub-hero-compact">
          <h1 className="hub-hero-greeting">
            {getTimeGreeting()}, {user?.displayName?.split(' ')[0] || 'there'}!
          </h1>
          <p className="hub-hero-tagline">
            {isNewUser ? 'Pick a track and start building job-ready skills.' : 'Keep the momentum going.'}
          </p>
        </section>
        <div className="hub-streak-banner">
          <span className="hub-streak-banner-streak">
            {streak > 0 ? `🔥 ${streak} day streak` : '✨ Start a streak today'}
          </span>
          <span className="hub-streak-banner-divider">·</span>
          <span className="hub-streak-banner-lessons">{completedLessons} lessons completed</span>
        </div>

        {/* 3. Global search */}
        <section className="hub-search-section">
          <button
            type="button"
            className="hub-search-bar"
            onClick={() => tools?.openGlobalSearch?.()}
          >
            <span className="hub-search-icon">🔍</span>
            <span className="hub-search-placeholder">Search lessons (e.g. REST, Spring, JDBC)...</span>
          </button>
        </section>

        {/* 4. Continue block — Resume, Today's class, Quick win */}
        <section className="hub-continue-block hub-section-primary">
          <h2 className="hub-section-title">📚 My Learning</h2>
          <div className="hub-today-grid ux-stagger hub-my-learning-grid">
            {continueLesson && continueTrack && (
              <div className="hub-today-card continue hub-continue-primary hub-resume-prominent">
                <span className="hub-today-label">Up next</span>
                <p className="hub-today-title">{continueTrack.name}</p>
                <p className="hub-today-sub hub-resume-lesson">{continueLesson.dayTitle} → {continueLesson.title}</p>
                <Link
                  to={`/app/learn/${encodeTrackId(continueTrack.name)}?day=${continueLesson.day}&lesson=${continueLesson.lesson}`}
                  className="hub-today-btn hub-btn-primary hub-resume-cta"
                >
                  ▶ Resume
                </Link>
              </div>
            )}
            {todaysLessons.length > 0 && todaysLessons.filter((item) => {
              if (!continueTrack || !continueLesson) return true;
              return !(item.skillPath === continueTrack.name && item.day === continueLesson.day && item.lessonIndex === continueLesson.lesson);
            }).slice(0, 3).map((item) => (
              <div key={`${item.skillPath}-${item.day}-${item.lessonIndex}`} className="hub-today-card continue">
                <span className="hub-today-label">Today&apos;s class</span>
                <p className="hub-today-title">{item.lessonTitle}</p>
                <p className="hub-today-sub">{item.chapter || item.dayTitle} · {item.skillPath}</p>
                <Link
                  to={`/app/learn/${encodeTrackId(item.skillPath)}?day=${item.day}&lesson=${item.lessonIndex}`}
                  className="hub-today-btn"
                >
                  Open Lesson
                </Link>
              </div>
            ))}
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
            {!continueLesson && !quickWinLesson && skillPaths.length > 0 && (
              <div className="hub-today-card hub-today-empty">
                <span className="hub-today-label">Get started</span>
                <p className="hub-today-title">Pick a goal above</p>
                <p className="hub-today-sub">Choose a goal to see matching tracks.</p>
              </div>
            )}
          </div>
        </section>

        {/* Onboarding checklist — new users only */}
        {isNewUser && (
          <section className="hub-onboarding-checklist">
            <h2 className="hub-checklist-title">Get started</h2>
            <ul className="hub-checklist-list">
              <li className={pinnedTracks.length > 0 ? 'done' : ''}>
                <span className="hub-checklist-icon">{pinnedTracks.length > 0 ? '✓' : '1'}</span>
                Pick a track to pin (click 📌 on any track below)
              </li>
              <li className={completedLessons > 0 ? 'done' : ''}>
                <span className="hub-checklist-icon">{completedLessons > 0 ? '✓' : '2'}</span>
                Complete your first lesson
              </li>
              <li className={bookmarks.length > 0 ? 'done' : ''}>
                <span className="hub-checklist-icon">{bookmarks.length > 0 ? '✓' : '3'}</span>
                Add a bookmark in a lesson (click 📑)
              </li>
            </ul>
          </section>
        )}

        {/* 5. Pinned tracks — horizontal strip */}
        {pinnedTracks.length > 0 && (
          <section className="hub-pinned-tracks-section">
            <h2 className="hub-section-title">📌 Pinned tracks</h2>
            <div className="hub-pinned-tracks-strip">
              {pinnedTracks.map((name) => {
                const sp = allSkillPaths.find((p) => p.name === name);
                if (!sp) return null;
                const { percent } = getTrackProgress(progress, sp.days);
                const next = getNextLesson(progress, sp.days);
                return (
                  <Link
                    key={sp.name}
                    to={next ? `/app/learn/${encodeTrackId(sp.name)}?day=${next.day}&lesson=${next.lesson}` : `/app/learn/${encodeTrackId(sp.name)}`}
                    className="hub-pinned-track-card"
                  >
                    <span className="hub-pinned-track-name">{sp.name}</span>
                    <div className="hub-pinned-track-progress">
                      <div className="hub-pinned-track-bar" style={{ width: `${percent}%` }} />
                    </div>
                    <span className="hub-pinned-track-cta">{percent > 0 ? '▶' : 'Start'}</span>
                    <button
                      type="button"
                      className="hub-pinned-track-unpin"
                      onClick={(e) => { e.preventDefault(); togglePin(sp.name); }}
                      title="Unpin"
                      aria-label="Unpin track"
                    >×</button>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* 6. Explore — Career Paths, Opportunities, By Topic */}
        <section className="hub-explore-section">
          <h2 className="hub-section-title">🧭 Explore</h2>
          <div className="hub-explore-cards">
            <Link to="/paths" className="hub-explore-card">
              <span className="hub-explore-icon">🗺️</span>
              <span className="hub-explore-title">Career Paths</span>
              <span className="hub-explore-desc">Map your learning journey with structured career paths.</span>
            </Link>
            <Link to="/opportunities" className="hub-explore-card">
              <span className="hub-explore-icon">💼</span>
              <span className="hub-explore-title">Opportunities</span>
              <span className="hub-explore-desc">Browse job opportunities from employers.</span>
            </Link>
            <button type="button" className="hub-explore-card" onClick={() => setExpandTopicBrowse((v) => !v)}>
              <span className="hub-explore-icon">🎬</span>
              <span className="hub-explore-title">Browse by Topic</span>
              <span className="hub-explore-desc">React, JavaScript, CSS, AI—topic-based catalog.</span>
              <span className="hub-explore-chevron">{expandTopicBrowse ? '▲' : '▼'}</span>
            </button>
          </div>
          {expandTopicBrowse && (
            <div className="hub-topic-browse-inline">
              <HubTopicBrowse />
            </div>
          )}
        </section>

        {/* 7. Readiness — score + checklist */}
        {(recommendations?.readinessScore != null || recommendations?.recommendedSkillPath) && (
          <section className="hub-readiness-section">
            <h2 className="hub-section-title">🎯 Readiness</h2>
            <div className="hub-readiness-card">
              {recommendations?.readinessScore != null && (
                <p className="hub-readiness-score">Score: {recommendations.readinessScore}/100</p>
              )}
              {recommendations?.recommendedSkillPath && (
                <Link
                  to={`/app/learn/${encodeTrackId(recommendations.recommendedSkillPath)}`}
                  className="hub-today-btn"
                >
                  Explore {recommendations.recommendedSkillPath}
                </Link>
              )}
            </div>
          </section>
        )}

        {/* Stats card — compact */}
        <section className="hub-stats-inline">
          <div className="hub-today-card stats">
            <span className="hub-today-label">Your progress</span>
            <p className="hub-today-title">{completedLessons} lessons done</p>
            <p className="hub-today-sub">{streak > 0 ? `🔥 ${streak} day streak` : 'Start a streak today!'}</p>
          </div>
        </section>

        {/* 8. Practice & Tools */}
        <section className={`hub-practice-tools hub-practice-tools-prominent ${expandPracticeTools ? 'expanded' : 'collapsed'}`}>
          <button
            type="button"
            className="hub-section-toggle"
            onClick={() => setExpandPracticeTools((v) => !v)}
            aria-expanded={expandPracticeTools}
          >
            <h2>🛠️ Practice & Tools</h2>
            <span className="hub-section-chevron">{expandPracticeTools ? '▲' : '▼'}</span>
          </button>
          {expandPracticeTools && (
          <>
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
            <Link to="/coding" className="hub-practice-card">
              <span className="hub-practice-icon">🧩</span>
              <span className="hub-practice-title">Coding Problems</span>
              <span className="hub-practice-desc">LeetCode-style problems for interview prep. Arrays, strings, trees, graphs—practice and run in-browser.</span>
            </Link>
            <Link to="/system-design" className="hub-practice-card">
              <span className="hub-practice-icon">🏗️</span>
              <span className="hub-practice-title">System Design</span>
              <span className="hub-practice-desc">URL shortener, rate limiter, chat, news feed. Requirements, scale, components, trade-offs for senior roles.</span>
            </Link>
            <Link to="/app/interviews" className="hub-practice-card">
              <span className="hub-practice-icon">🎤</span>
              <span className="hub-practice-title">AI Mock Interviews</span>
              <span className="hub-practice-desc">Role-based practice. Technical, Coding, System Design, Behavioral—AI interviewer for each.</span>
            </Link>
            <Link to="/behavioral" className="hub-practice-card">
              <span className="hub-practice-icon">💬</span>
              <span className="hub-practice-title">Behavioral / STAR</span>
              <span className="hub-practice-desc">Conflict, failure, leadership questions. STAR format guide + AI behavioral mock.</span>
            </Link>
            <Link to="/flashcards" className="hub-practice-card">
              <span className="hub-practice-icon">🃏</span>
              <span className="hub-practice-title">Flashcards</span>
              <span className="hub-practice-desc">Reinforce key points from the curriculum. Spaced repetition.</span>
            </Link>
          </div>
          </>
          )}
        </section>

        {/* Resource Library */}
        <section className={`hub-resource-library-wrap ${expandResourceLibrary ? 'expanded' : 'collapsed'}`}>
          <button
            type="button"
            className="hub-section-toggle"
            onClick={() => setExpandResourceLibrary((v) => !v)}
            aria-expanded={expandResourceLibrary}
          >
            <h2>📚 Resource Library</h2>
            <span className="hub-section-chevron">{expandResourceLibrary ? '▲' : '▼'}</span>
          </button>
          {expandResourceLibrary && (
            <ResourceLibrary
              currentTrack={continueTrack?.name}
              weakAreas={weakAreas}
            />
          )}
        </section>

        {/* Goal-filtered tracks (when goal selected) */}
        {goalFilter && (
          <section className="hub-start-by-role">
            <h2>📋 {goalFilter.label}</h2>
            <p className="hub-role-desc">{goalFilter.description}</p>
            <div className="hub-role-track-list">
              {skillPaths.filter((sp) => goalFilter.tracks.includes(sp.name)).map((sp) => {
                const { total, percent } = getTrackProgress(progress, sp.days);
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

        {/* 9. Browse by Track — accordion */}
        <section className="hub-tracks">
          <div className="hub-tracks-head">
            <div>
              <h2>📚 {goalFilter ? `${goalFilter.label} Tracks` : 'Start something new'}</h2>
              <p className="hub-tracks-intro">
                {goalFilter
                  ? `Tracks for ${goalFilter.label}. Click a category to expand.`
                  : 'Browse all learning tracks below. Pick a goal above to filter, or expand any category.'}
              </p>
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
            .filter((cat) => !goalFilter || (cat.tracks || []).some((sp) => goalFilter.tracks.includes(sp.name)))
            .map((cat, catIndex) => {
              const trackCount = (cat.tracks || []).filter((sp) => !goalFilter || goalFilter.tracks.includes(sp.name)).length;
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
                    .filter((sp) => !goalFilter || goalFilter.tracks.includes(sp.name))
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
