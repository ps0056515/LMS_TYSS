/**
 * App layout — GlobalNav + page content.
 * Wraps all routes so nav is always visible.
 * Renders tool modals (Notes, Interview, etc.) from AppToolsContext.
 */
import React from 'react';
import { Outlet } from 'react-router-dom';
import GlobalNav from './GlobalNav';
import SearchBar from './SearchBar';
import HelpBot, { HelpBotBubble } from './HelpBot';
import NotesBookmarksPanel from './NotesBookmarksPanel';
import InterviewPrep from './InterviewPrep';
import ProjectsPanel from './ProjectsPanel';
import Leaderboard from './Leaderboard';
import BadgesPanel from './BadgesPanel';
import StudySprintModal from './StudySprintModal';
import { useAppTools } from '../context/AppToolsContext';
import { useAuth } from '../context/AuthContext';
import './Layout.css';

function Layout() {
  const tools = useAppTools();
  const { user } = useAuth();
  const hasTools = tools != null;

  return (
    <div className="app-layout">
      <GlobalNav />
      <main className="app-layout-main">
        <Outlet />
      </main>
      {tools?.showGlobalSearch && (
        <SearchBar global onClose={() => tools.setShowGlobalSearch(false)} />
      )}
      {tools?.showHelpBot && (
        <HelpBot onClose={() => tools.setShowHelpBot(false)} />
      )}
      {user && tools?.openHelpBot && !tools?.showHelpBot && (
        <HelpBotBubble onClick={tools.openHelpBot} />
      )}
      {hasTools && (
        <>
          {tools.showNotes && (
            <NotesBookmarksPanel
              curriculum={tools.curriculumForNotes}
              onNavigate={tools.navigateToLesson}
              onClose={() => tools.setShowNotes(false)}
            />
          )}
          {tools.showInterview && <InterviewPrep onClose={() => tools.setShowInterview(false)} />}
          {tools.showProjects && <ProjectsPanel onClose={() => tools.setShowProjects(false)} />}
          {tools.showLeaderboard && <Leaderboard onClose={() => tools.setShowLeaderboard(false)} />}
          {tools.showBadges && <BadgesPanel completedTracks={tools.completedTracksForBadges || []} onClose={() => tools.setShowBadges(false)} />}
          {tools.showSprint && <StudySprintModal onClose={() => tools.setShowSprint(false)} />}
        </>
      )}
    </div>
  );
}

export default Layout;
