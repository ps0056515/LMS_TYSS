import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppToolsProvider } from './context/AppToolsContext';
import Layout from './components/Layout';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Help from './pages/Help';
import Terms from './pages/Terms';
import Admin from './pages/Admin';
import Trainer from './pages/Trainer';
import TrainerMyContent from './pages/TrainerMyContent';
import TrainerCreateLesson from './pages/TrainerCreateLesson';
import EmployerDashboard from './pages/EmployerDashboard';
import OpportunitiesPage from './pages/OpportunitiesPage';
import Presentation from './pages/Presentation';
import About from './pages/About';
import HubPage from './pages/HubPage';
import PathsPage from './pages/PathsPage';
import LearnPlatform from './pages/LearnPlatform';
import VideoLibrary from './pages/VideoLibrary';
import LabsPage from './pages/LabsPage';
import LabPlayground from './components/LabPlayground';
import CheatsheetsPage from './pages/CheatsheetsPage';
import PracticePage from './pages/PracticePage';
import CodingProblemsPage from './pages/CodingProblemsPage';
import SystemDesignPage from './pages/SystemDesignPage';
import BehavioralPrepPage from './pages/BehavioralPrepPage';
import FlashcardsPage from './pages/FlashcardsPage';
import ResourceDetailPage from './pages/ResourceDetailPage';
import CourseDetailPage from './pages/CourseDetailPage';
import InterviewPage from './pages/InterviewPage';
import InterviewExperiencePage from './pages/InterviewExperiencePage';
import InterviewSessionPage from './pages/InterviewSessionPage';
import './styles/theme.css';
import './styles/ux.css';
import './App.css';
import './components/Toast.css';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="training-platform" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}><p>Loading…</p></div>;
  if (!user) return <Navigate to="/" replace />;
  return children;
}

function AdminRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="training-platform" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}><p>Loading…</p></div>;
  if (!user) return <Navigate to="/" replace />;
  if (!user.isAdmin) return <Navigate to="/app" replace />;
  return children;
}

function TrainerRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="training-platform" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}><p>Loading…</p></div>;
  if (!user) return <Navigate to="/" replace />;
  if (!user.isTrainer && !user.isAdmin) return <Navigate to="/app" replace />;
  return children;
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <ToastProvider>
            <AppToolsProvider>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<LandingOrApp />} />
                <Route path="login" element={<Login />} />
                <Route path="register" element={<Register />} />
                <Route path="app" element={<ProtectedRoute><Navigate to="/app/hub" replace /></ProtectedRoute>} />
                <Route path="app/hub" element={<ProtectedRoute><HubPage /></ProtectedRoute>} />
                <Route path="paths" element={<ProtectedRoute><PathsPage /></ProtectedRoute>} />
                <Route path="app/videos" element={<ProtectedRoute><VideoLibrary /></ProtectedRoute>} />
                <Route path="app/learn/:trackId" element={<ProtectedRoute><LearnPlatform /></ProtectedRoute>} />
                <Route path="app/legacy" element={<Navigate to="/app/hub" replace />} />
                <Route path="profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                <Route path="admin" element={<AdminRoute><Admin /></AdminRoute>} />
                <Route path="trainer" element={<TrainerRoute><Trainer /></TrainerRoute>} />
                <Route path="trainer/content" element={<TrainerRoute><TrainerMyContent /></TrainerRoute>} />
                <Route path="trainer/create" element={<TrainerRoute><TrainerCreateLesson /></TrainerRoute>} />
                <Route path="trainer/edit/:id" element={<TrainerRoute><TrainerCreateLesson /></TrainerRoute>} />
                <Route path="employer" element={<ProtectedRoute><EmployerDashboard /></ProtectedRoute>} />
                <Route path="opportunities" element={<ProtectedRoute><OpportunitiesPage /></ProtectedRoute>} />
                <Route path="presentation" element={<Presentation />} />
                <Route path="about" element={<About />} />
                <Route path="labs" element={<LabsPage />} />
                <Route path="labs/:techId" element={<LabPlayground />} />
                <Route path="cheatsheets" element={<CheatsheetsPage />} />
                <Route path="cheatsheets/:sheetId" element={<CheatsheetsPage />} />
                <Route path="practice" element={<PracticePage />} />
                <Route path="practice/:trackId" element={<PracticePage />} />
                <Route path="coding" element={<CodingProblemsPage />} />
                <Route path="coding/:problemId" element={<CodingProblemsPage />} />
                <Route path="system-design" element={<SystemDesignPage />} />
                <Route path="system-design/:problemId" element={<SystemDesignPage />} />
                <Route path="behavioral" element={<BehavioralPrepPage />} />
                <Route path="flashcards" element={<FlashcardsPage />} />
                <Route path="flashcards/:trackId" element={<FlashcardsPage />} />
                <Route path="resources/:slug" element={<ResourceDetailPage />} />
                <Route path="courses" element={<Navigate to="/app/hub?expand=topics" replace />} />
                <Route path="courses/:courseSlug" element={<CourseDetailPage />} />
                <Route path="app/interviews" element={<ProtectedRoute><InterviewPage /></ProtectedRoute>} />
                <Route path="app/interviews/:roleId" element={<ProtectedRoute><InterviewExperiencePage /></ProtectedRoute>} />
                <Route path="app/interviews/:roleId/session" element={<ProtectedRoute><InterviewSessionPage /></ProtectedRoute>} />
                <Route path="help" element={<Help />} />
                <Route path="terms" element={<Terms />} />
                <Route path="privacy" element={<Terms />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
            </AppToolsProvider>
          </ToastProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);

function LandingOrApp() {
  const { user, loading } = useAuth();
  if (loading) return <div className="training-platform" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}><p>Loading…</p></div>;
  if (user) return <Navigate to="/app" replace />;
  return <Landing />;
}
