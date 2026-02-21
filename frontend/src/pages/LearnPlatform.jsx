/**
 * Dedicated Learning Platform for a specific track.
 * Simplilearn-style: fixed path, video-first, curriculum sidebar.
 * Route: /app/learn/:trackId
 */
import React, { useState, useCallback, useEffect } from 'react';
import { Link, useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useAppTools } from '../context/AppToolsContext';
import CourseNavigator from '../components/CourseNavigator';
import AITrainer from '../components/AITrainer';
import LessonContent from '../components/LessonContent';
import CodeEditor from '../components/CodeEditor';
import SearchBar from '../components/SearchBar';
import ReviewModeView from '../components/ReviewModeView';
import OverviewStrip from '../components/OverviewStrip';
import SkillTreeView from '../components/SkillTreeView';
import VideoTheater from '../components/VideoTheater';
import { EditorProvider } from '../context/EditorContext';
import { fetchCurriculum, fetchSkillPaths } from '../services/curriculumService';
import * as progressService from '../services/progressService';
import { getRecommendations } from '../services/recommendationsService';
import './LearnPlatform.css';

const PROGRESS_KEY = 'skillforge-progress';

function decodeTrackId(trackId) {
  if (!trackId) return '';
  return decodeURIComponent(trackId);
}

function encodeTrackId(name) {
  return encodeURIComponent(name || '');
}

export default function LearnPlatform() {
  const { trackId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const trackName = decodeTrackId(trackId);

  const initDay = searchParams.get('day') ? parseInt(searchParams.get('day'), 10) : null;
  const initLesson = searchParams.get('lesson') ? parseInt(searchParams.get('lesson'), 10) : null;
  const videoMode = searchParams.get('mode') === 'video';

  const [courseCurriculum, setCourseCurriculum] = useState([]);
  const [skillPaths, setSkillPaths] = useState([]);
  const [curriculumLoaded, setCurriculumLoaded] = useState(false);
  const [currentDay, setCurrentDay] = useState(1);
  const [currentLesson, setCurrentLesson] = useState(0);
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [streak, setStreak] = useState(0);
  const [recommendations, setRecommendations] = useState(null);
  const [learningMode, setLearningMode] = useState('learn');
  const [rightSidebarView, setRightSidebarView] = useState('curriculum');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { user, logout } = useAuth();
  const tools = useAppTools();

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch (e) {
      console.warn('Could not save progress:', e);
    }
  }, [progress]);

  useEffect(() => {
    progressService.getProgress().then((apiProgress) => {
      if (apiProgress && Object.keys(apiProgress).length > 0) {
        setProgress((p) => {
          const merged = { ...p };
          Object.entries(apiProgress).forEach(([key, val]) => {
            merged[key] = merged[key] || val;
            if (val && typeof val === 'object' && val.completed) merged[key] = { ...merged[key], completed: true };
          });
          return merged;
        });
      }
    });
    progressService.getStreak().then((d) => setStreak(d?.streak || 0)).catch(() => {});
    getRecommendations().then((rec) => rec && setRecommendations(rec)).catch(() => {});
  }, [user]);

  useEffect(() => {
    fetchCurriculum(trackName || undefined).then((curriculum) => {
      setCourseCurriculum(curriculum || []);
      if (curriculum?.length) {
        if (initDay != null && initLesson != null) {
          const hasDay = curriculum.some((d) => d.day === initDay);
          if (hasDay) {
            setCurrentDay(initDay);
            setCurrentLesson(initLesson);
          } else {
            setCurrentDay(curriculum[0].day);
            setCurrentLesson(0);
          }
        } else {
          const exists = curriculum.some((d) => d.day === currentDay);
          if (!exists) {
            setCurrentDay(curriculum[0].day);
            setCurrentLesson(0);
          }
        }
      }
      setCurriculumLoaded(true);
    });
    fetchSkillPaths().then((paths) => setSkillPaths(paths || []));
  }, [trackName]);

  const totalLessons = courseCurriculum.reduce((acc, d) => acc + d.lessons.length, 0);
  const completedLessons = Object.keys(progress).filter(
    (k) => progress[k] === true || (progress[k] && progress[k].completed === true)
  ).length;
  const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  const lessonData = courseCurriculum.find((d) => d.day === currentDay)?.lessons[currentLesson] || courseCurriculum[0]?.lessons?.[0];

  const navigateToLesson = useCallback((day, lesson) => {
    setCurrentDay(day);
    setCurrentLesson(lesson);
  }, []);

  useEffect(() => {
    if (tools) {
      tools.setCurriculumForNotes(courseCurriculum);
      tools.setNavigateToLesson(() => navigateToLesson);
      tools.setCompletedTracksForBadges(progressPercent >= 100 ? [trackName] : []);
      tools.setStreak(streak);
    }
  }, [tools, courseCurriculum, navigateToLesson, progressPercent, trackName, streak]);

  const markComplete = useCallback((day, lesson, options) => {
    const key = `${day}-${lesson}`;
    setProgress((p) => {
      const current = p[key];
      const base = typeof current === 'object' ? current : { completed: !!current };
      const updated = { ...base, completed: true, ...(options?.quizScore != null && { quizScore: options.quizScore }) };
      return { ...p, [key]: updated };
    });
    progressService.saveProgress(day, lesson, { quizScore: options?.quizScore }).catch(() => {});
    progressService.getStreak().then((d) => setStreak(d?.streak || 0)).catch(() => {});
  }, [courseCurriculum]);

  const clearQuizScore = useCallback((day, lesson) => {
    const key = `${day}-${lesson}`;
    setProgress((p) => {
      const current = p[key];
      if (!current) return p;
      if (typeof current === 'object') {
        const { quizScore, ...rest } = current;
        return { ...p, [key]: Object.keys(rest).length ? rest : true };
      }
      return p;
    });
  }, []);

  if (!curriculumLoaded) {
    return (
      <div className="learn-platform" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <p>Loading {trackName || 'course'}…</p>
      </div>
    );
  }

  if (!courseCurriculum?.length) {
    return (
      <div className="learn-platform">
        <header className="learn-header">
          <Link to="/app/hub" className="learn-change-course">← Change Course</Link>
          <h1>⚒️ SkillForge</h1>
        </header>
        <main className="learn-main" style={{ padding: '2rem', textAlign: 'center' }}>
          <p>No curriculum found for &quot;{trackName}&quot;.</p>
          <Link to="/app/hub">Back to hub</Link>
        </main>
      </div>
    );
  }

  return (
    <div className="learn-platform">
      {showSearch && <SearchBar onNavigate={navigateToLesson} onClose={() => setShowSearch(false)} />}
      <header className="learn-header">
        <div className="learn-header-left">
          <nav className="learn-breadcrumb" aria-label="Breadcrumb">
            <Link to="/app/hub">Hub</Link>
            <span className="learn-breadcrumb-sep">›</span>
            <Link to={`/app/learn/${encodeTrackId(trackName)}`} className="learn-breadcrumb-track">{trackName || 'Learning'}</Link>
            {(() => {
              const dayData = courseCurriculum.find((d) => d.day === currentDay);
              const chapter = dayData?.chapter || dayData?.title;
              if (chapter) {
                return (
                  <>
                    <span className="learn-breadcrumb-sep">›</span>
                    <span className="learn-breadcrumb-chapter">{chapter}</span>
                  </>
                );
              }
              return null;
            })()}
            {lessonData && (
              <>
                <span className="learn-breadcrumb-sep">›</span>
                <span className="learn-breadcrumb-lesson">{lessonData.title}</span>
              </>
            )}
          </nav>
          <h1 className="learn-title">{trackName || 'Learning'} · {progressPercent}%</h1>
          {lessonData?.duration && (
            <span className="learn-lesson-duration" title="Estimated time">⏱ {lessonData.duration}</span>
          )}
        </div>
        <div className="learn-header-actions">
          <div className="learn-mode-switch">
            <span className="learn-mode-label">Read → Code → Review</span>
            {[
              { id: 'learn', label: 'Read', title: 'Read the lesson' },
              { id: 'code', label: 'Code', title: 'Practice in the editor' },
              { id: 'review', label: 'Review', title: 'Spaced repetition' }
            ].map(({ id, label, title }) => (
              <button
                key={id}
                type="button"
                className={`learn-mode-btn ${learningMode === id ? 'active' : ''}`}
                onClick={() => setLearningMode(id)}
                title={title}
              >
                {label}
              </button>
            ))}
          </div>
          {streak > 0 && <span className="learn-streak">🔥 {streak}</span>}
          <button onClick={() => setShowSearch(true)} className="learn-btn" title="Search">🔍</button>
          {tools?.openNotes && <button onClick={tools.openNotes} className="learn-btn" title="Notes">📝</button>}
          <Link to="/app/interviews" className="learn-btn" title="AI Mock Interviews">🎤</Link>
          {tools?.openProjects && <button onClick={tools.openProjects} className="learn-btn" title="Projects">📂</button>}
          {tools?.openLeaderboard && <button onClick={tools.openLeaderboard} className="learn-btn" title="Leaderboard">🏅</button>}
          {tools?.openBadges && <button onClick={tools.openBadges} className="learn-btn" title="Badges">🏆</button>}
          {tools?.openSprint && <button onClick={tools.openSprint} className="learn-btn" title="Study Sprint">🍅</button>}
          {user?.isAdmin && <Link to="/admin" className="learn-btn" title="Admin">📊 Admin</Link>}
          <span className="learn-user">{user?.displayName || user?.email}</span>
          <button onClick={logout} className="learn-btn" title="Logout">🚪</button>
          <button
            onClick={() => setShowAIAssistant((v) => !v)}
            className={`learn-ai-btn ${showAIAssistant ? 'on' : ''}`}
            title={showAIAssistant ? 'Hide AI' : 'Show AI'}
          >
            {showAIAssistant ? '🙈 Hide AI' : '🤖 Show AI'}
          </button>
        </div>
      </header>

      <EditorProvider lessonData={lessonData} currentDay={currentDay} currentLesson={currentLesson}>
        <div className={`learn-content learn-mode-${learningMode} ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
          <aside className="learn-sidebar-left">
            <div className="learn-track-info">
              <strong>{trackName}</strong>
              <span className="learn-track-progress">{progressPercent}%</span>
            </div>
            <div className="learn-sidebar-tabs">
              <button type="button" className={rightSidebarView === 'curriculum' ? 'active' : ''} onClick={() => setRightSidebarView('curriculum')}>List</button>
              <button type="button" className={rightSidebarView === 'tree' ? 'active' : ''} onClick={() => setRightSidebarView('tree')}>Tree</button>
            </div>
            {rightSidebarView === 'curriculum' ? (
              <CourseNavigator
                curriculum={courseCurriculum}
                skillPaths={skillPaths.filter((sp) => sp.name === trackName)}
                selectedSkillPath={trackName}
                currentDay={currentDay}
                currentLesson={currentLesson}
                progress={progress}
                onNavigate={navigateToLesson}
                completedLessons={completedLessons}
                totalLessons={totalLessons}
              />
            ) : (
              <SkillTreeView
                curriculum={courseCurriculum}
                progress={progress}
                currentDay={currentDay}
                currentLesson={currentLesson}
                onSelect={(day) => navigateToLesson(day, 0)}
              />
            )}
          </aside>
          <button
            type="button"
            className={`learn-sidebar-toggle ${sidebarCollapsed ? 'collapsed' : ''}`}
            onClick={() => setSidebarCollapsed((v) => !v)}
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {sidebarCollapsed ? '▶' : '◀'}
          </button>

          <main className="learn-main">
            {(videoMode || (lessonData?.videoUrl && learningMode === 'learn')) && (
              <VideoTheater
                lessonData={lessonData}
                onExitTheater={videoMode ? () => navigate(`/app/learn/${trackId}`, { replace: true }) : null}
              />
            )}
            {learningMode === 'learn' && (
              <>
                <OverviewStrip
                  curriculum={courseCurriculum}
                  progress={progress}
                  streak={streak}
                  completedLessons={completedLessons}
                  totalLessons={totalLessons}
                  recommendations={recommendations}
                  skillPaths={skillPaths.filter((sp) => sp.name === trackName)}
                  selectedSkillPath={trackName}
                  onSelectTech={() => {}}
                  onContinue={navigateToLesson}
                  onOpenProjects={tools?.openProjects || (() => {})}
                />
                {showAIAssistant ? (
                  <AITrainer currentDay={currentDay} currentLesson={currentLesson} lessonData={lessonData} />
                ) : (
                  <div className="learn-ai-bar" onClick={() => setShowAIAssistant(true)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && setShowAIAssistant(true)}>
                    🤖 Click to show AI assistant
                  </div>
                )}
                <LessonContent
                  currentDay={currentDay}
                  currentLesson={currentLesson}
                  lessonData={lessonData}
                  curriculum={courseCurriculum}
                  progress={progress}
                  onNavigate={navigateToLesson}
                  onMarkComplete={markComplete}
                  onClearQuizScore={clearQuizScore}
                  showReadAloud
                />
                <section className="learn-code-section">
                  <h3 className="learn-code-section-title">Practice now — code it</h3>
                  <CodeEditor lessonData={lessonData} currentDay={currentDay} currentLesson={currentLesson} curriculum={courseCurriculum} />
                </section>
              </>
            )}
            {learningMode === 'code' && (
              <>
                <div className="learn-mode-code-main">
                  <div className="learn-mode-code-editor">
                    <CodeEditor lessonData={lessonData} currentDay={currentDay} currentLesson={currentLesson} curriculum={courseCurriculum} />
                  </div>
                  <aside className="learn-mode-code-reference">
                    <h3>Reference</h3>
                    <LessonContent
                      currentDay={currentDay}
                      currentLesson={currentLesson}
                      lessonData={lessonData}
                      curriculum={courseCurriculum}
                      progress={progress}
                      onNavigate={navigateToLesson}
                      onMarkComplete={markComplete}
                      onClearQuizScore={clearQuizScore}
                      compact
                    />
                  </aside>
                </div>
              </>
            )}
            {learningMode === 'review' && (
              <ReviewModeView
                lessonData={lessonData}
                currentDay={currentDay}
                currentLesson={currentLesson}
                onMarkComplete={markComplete}
              />
            )}
          </main>

        </div>
      </EditorProvider>
    </div>
  );
}
