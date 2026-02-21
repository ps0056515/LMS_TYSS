import React, { useState, useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import CourseNavigator from './components/CourseNavigator';
import AITrainer from './components/AITrainer';
import LessonContent from './components/LessonContent';
import CodeEditor from './components/CodeEditor';
import SearchBar from './components/SearchBar';
import NotesBookmarksPanel from './components/NotesBookmarksPanel';
import AssessmentModal from './components/AssessmentModal';
import InterviewPrep from './components/InterviewPrep';
import ProjectsPanel from './components/ProjectsPanel';
import Leaderboard from './components/Leaderboard';
import OverviewStrip from './components/OverviewStrip';
import CelebrationModal from './components/CelebrationModal';
import { EditorProvider } from './context/EditorContext';
import { courseCurriculum as fallbackCurriculum } from './data/curriculum';
import { fetchCurriculum, fetchSkillPaths } from './services/curriculumService';
import * as progressService from './services/progressService';
import * as assessmentService from './services/assessmentService';
import { getRecommendations } from './services/recommendationsService';

function App() {
  const [courseCurriculum, setCourseCurriculum] = useState(fallbackCurriculum);
  const [skillPaths, setSkillPaths] = useState([]);
  const [selectedSkillPath, setSelectedSkillPath] = useState('');
  const [curriculumLoaded, setCurriculumLoaded] = useState(false);
  const [currentDay, setCurrentDay] = useState(1);
  const [currentLesson, setCurrentLesson] = useState(0);
  const PROGRESS_KEY = 'skillforge-progress';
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
  const [showAssessment, setShowAssessment] = useState(true);
  const [showInterview, setShowInterview] = useState(false);
  const [showProjects, setShowProjects] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showNotesBookmarks, setShowNotesBookmarks] = useState(false);
  const [streak, setStreak] = useState(0);
  const [celebration, setCelebration] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const { user, logout } = useAuth();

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
            merged[key] = { completed: true, quizScore: val.quizScore };
          });
          return merged;
        });
      }
    });
    progressService.getStreak().then((d) => setStreak(d?.streak || 0)).catch(() => {});
    assessmentService.getAssessmentResult().then((r) => {
      if (r?.hasResult) {
        setShowAssessment(false);
        if (r.recommendedSkillPath) setSelectedSkillPath(r.recommendedSkillPath);
      }
    });
    getRecommendations().then((rec) => rec && setRecommendations(rec)).catch(() => {});
  }, [user]);

  useEffect(() => {
    Promise.all([fetchCurriculum(), fetchSkillPaths()]).then(([curriculum, paths]) => {
      setCourseCurriculum(curriculum);
      setSkillPaths(paths);
      setCurriculumLoaded(true);
    });
  }, []);

  useEffect(() => {
    fetchCurriculum(selectedSkillPath || undefined).then((curriculum) => {
      setCourseCurriculum(curriculum);
      const exists = curriculum.some((d) => d.day === currentDay);
      if (!exists && curriculum.length) {
        setCurrentDay(curriculum[0].day);
        setCurrentLesson(0);
      }
    });
  }, [selectedSkillPath, currentDay]);

  const totalLessons = courseCurriculum.reduce((acc, d) => acc + d.lessons.length, 0);
  const completedLessons = Object.keys(progress).filter(
    (k) => progress[k] === true || (progress[k] && progress[k].completed === true)
  ).length;

  const lessonData = courseCurriculum.find((d) => d.day === currentDay)?.lessons[currentLesson] || courseCurriculum[0].lessons[0];

  const navigateToLesson = useCallback((day, lesson) => {
    setCurrentDay(day);
    setCurrentLesson(lesson);
  }, []);

  const markComplete = useCallback((day, lesson, options) => {
    const key = `${day}-${lesson}`;
    setProgress((p) => {
      const current = p[key];
      const base = typeof current === 'object' ? current : { completed: !!current };
      const updated = {
        ...base,
        completed: true,
        ...(options?.quizScore != null && { quizScore: options.quizScore })
      };
      return { ...p, [key]: updated };
    });
    progressService.saveProgress(day, lesson, { quizScore: options?.quizScore }).catch(() => {});
    progressService.getStreak().then((d) => setStreak(d?.streak || 0)).catch(() => {});
    const lessonTitle = courseCurriculum.find((d) => d.day === day)?.lessons[lesson]?.title;
    setCelebration({
      title: 'Lesson complete!',
      subtext: lessonTitle ? `You finished "${lessonTitle}"` : 'Keep up the great work!'
    });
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

  const toggleAI = () => setShowAIAssistant((v) => !v);

  if (!curriculumLoaded) {
    return (
      <div className="training-platform" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <p>Loading curriculum…</p>
      </div>
    );
  }

  return (
    <div className="training-platform">
        {showSearch && <SearchBar onNavigate={navigateToLesson} onClose={() => setShowSearch(false)} />}
        {showNotesBookmarks && (
          <NotesBookmarksPanel
            curriculum={courseCurriculum}
            onNavigate={navigateToLesson}
            onClose={() => setShowNotesBookmarks(false)}
          />
        )}
        {showAssessment && (
          <AssessmentModal
            onComplete={(day, skillPath) => {
              setShowAssessment(false);
              if (skillPath) setSelectedSkillPath(skillPath);
              if (day > 1) { setCurrentDay(day); setCurrentLesson(0); }
            }}
            onSkip={() => setShowAssessment(false)}
          />
        )}
        {showInterview && <InterviewPrep onClose={() => setShowInterview(false)} />}
        {showProjects && <ProjectsPanel onClose={() => setShowProjects(false)} />}
        {showLeaderboard && <Leaderboard onClose={() => setShowLeaderboard(false)} />}
        {celebration && (
          <CelebrationModal
            title={celebration.title}
            subtext={celebration.subtext}
            onClose={() => setCelebration(null)}
          />
        )}
        <header className="platform-header">
          <h1>⚒️ SkillForge</h1>
          <div className="header-actions">
            {skillPaths.length > 0 && (
              <>
                <select
                  value={selectedSkillPath}
                  onChange={(e) => setSelectedSkillPath(e.target.value)}
                  className="skill-path-select"
                  aria-label="Filter by skill path"
                >
                  <option value="">All content</option>
                  {skillPaths.map((sp) => (
                    <option key={sp.name} value={sp.name}>
                      {sp.name} ({sp.days?.length || 0})
                      {sp.targetLevel ? ` · ${sp.targetLevel}` : ''}
                    </option>
                  ))}
                </select>
                {selectedSkillPath && (() => {
                  const sp = skillPaths.find((p) => p.name === selectedSkillPath);
                  if (!sp?.targetLevel && !sp?.prerequisites?.length) return null;
                  return (
                    <span className="skill-path-meta" title={sp.prerequisites?.join(', ')}>
                      {sp.targetLevel && (
                        <span className="target-level">{sp.targetLevel}</span>
                      )}
                      {sp.prerequisites?.length > 0 && (
                        <span className="prereqs">
                          Prereqs: {sp.prerequisites.join(', ')}
                        </span>
                      )}
                    </span>
                  );
                })()}
              </>
            )}
            {streak > 0 && (
              <span className="streak-badge" title={`${streak} day streak!`}>🔥 {streak}</span>
            )}
            <button onClick={() => setShowSearch(true)} className="header-btn" title="Search">🔍</button>
            <button onClick={() => setShowNotesBookmarks(true)} className="header-btn" title="Notes & Bookmarks">📝</button>
            <button onClick={() => setShowInterview(true)} className="header-btn" title="Interview Prep">🎤</button>
            <button onClick={() => setShowProjects(true)} className="header-btn" title="Guided Projects">📂</button>
            <button onClick={() => setShowLeaderboard(true)} className="header-btn" title="Leaderboard">🏆</button>
            <div className="progress-badge">
              {(() => {
                const idx = courseCurriculum.findIndex((d) => d.day === currentDay);
                const position = idx >= 0 ? idx + 1 : currentDay;
                return <>Module {position} of {courseCurriculum.length}</>;
              })()}
            </div>
            {(user?.isTrainer || user?.isAdmin) && (
              <Link to="/trainer" className="header-btn" title="Trainer Portal">📚 Trainer</Link>
            )}
            {user?.isAdmin && (
              <Link to="/admin" className="header-btn admin-link" title="Admin Dashboard">📊 Admin</Link>
            )}
            {user && (
              <span className="user-badge">{user.displayName || user.email}</span>
            )}
            <button onClick={logout} className="header-btn" title="Logout">🚪</button>
            <button onClick={toggleAI} className="toggle-ai-btn" title={showAIAssistant ? 'Hide AI assistant' : 'Show AI assistant'} aria-label={showAIAssistant ? 'Hide AI' : 'Show AI'}>
              {showAIAssistant ? '🙈 Hide AI' : '🤖 Show AI'}
            </button>
          </div>
        </header>

        <EditorProvider lessonData={lessonData} currentDay={currentDay} currentLesson={currentLesson}>
        <div className="platform-content">
          <aside className="sidebar">
            <CourseNavigator
              curriculum={courseCurriculum}
              skillPaths={skillPaths}
              selectedSkillPath={selectedSkillPath}
              currentDay={currentDay}
              currentLesson={currentLesson}
              progress={progress}
              onNavigate={navigateToLesson}
              completedLessons={completedLessons}
              totalLessons={totalLessons}
            />
          </aside>

          <main className="main-content">
            <OverviewStrip
              curriculum={courseCurriculum}
              progress={progress}
              streak={streak}
              completedLessons={completedLessons}
              totalLessons={totalLessons}
              recommendations={recommendations}
              skillPaths={skillPaths}
              selectedSkillPath={selectedSkillPath}
              onSelectTech={setSelectedSkillPath}
              onContinue={navigateToLesson}
              onOpenProjects={() => setShowProjects(true)}
            />
            {showAIAssistant ? (
              <AITrainer
                currentDay={currentDay}
                currentLesson={currentLesson}
                lessonData={lessonData}
              />
            ) : (
              <div className="ai-trainer-bar" onClick={() => setShowAIAssistant(true)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && setShowAIAssistant(true)}>
                <span>🤖 Click to show AI assistant</span>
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
            />
          </main>

          <aside className="code-panel">
            <CodeEditor
              lessonData={lessonData}
              currentDay={currentDay}
              currentLesson={currentLesson}
              curriculum={courseCurriculum}
            />
          </aside>
        </div>
        </EditorProvider>
      </div>
  );
}

export default App;
