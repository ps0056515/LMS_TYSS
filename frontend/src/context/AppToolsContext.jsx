/**
 * AppToolsContext — shared state for Notes, Interview, Projects, etc.
 * Enables GlobalNav to open these modals from any page.
 */
import React, { createContext, useContext, useState, useCallback } from 'react';

const AppToolsContext = createContext(null);

export function AppToolsProvider({ children }) {
  const [showNotes, setShowNotes] = useState(false);
  const [showGlobalSearch, setShowGlobalSearch] = useState(false);
  const [showHelpBot, setShowHelpBot] = useState(false);
  const [showInterview, setShowInterview] = useState(false);
  const [showProjects, setShowProjects] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showBadges, setShowBadges] = useState(false);
  const [showSprint, setShowSprint] = useState(false);
  const [curriculumForNotes, setCurriculumForNotes] = useState([]);
  const [navigateToLesson, setNavigateToLesson] = useState(() => () => {});
  const [completedTracksForBadges, setCompletedTracksForBadges] = useState([]);
  const [streak, setStreak] = useState(0);

  const openNotes = useCallback(() => setShowNotes(true), []);
  const openGlobalSearch = useCallback(() => setShowGlobalSearch(true), []);
  const openHelpBot = useCallback(() => setShowHelpBot(true), []);
  const openInterview = useCallback(() => setShowInterview(true), []);
  const openProjects = useCallback(() => setShowProjects(true), []);
  const openLeaderboard = useCallback(() => setShowLeaderboard(true), []);
  const openBadges = useCallback(() => setShowBadges(true), []);
  const openSprint = useCallback(() => setShowSprint(true), []);

  const value = {
    showNotes, setShowNotes, openNotes,
    showGlobalSearch, setShowGlobalSearch, openGlobalSearch,
    showHelpBot, setShowHelpBot, openHelpBot,
    showInterview, setShowInterview, openInterview,
    showProjects, setShowProjects, openProjects,
    showLeaderboard, setShowLeaderboard, openLeaderboard,
    showBadges, setShowBadges, openBadges,
    showSprint, setShowSprint, openSprint,
    curriculumForNotes, setCurriculumForNotes,
    navigateToLesson, setNavigateToLesson,
    completedTracksForBadges, setCompletedTracksForBadges,
    streak, setStreak
  };

  return (
    <AppToolsContext.Provider value={value}>
      {children}
    </AppToolsContext.Provider>
  );
}

export function useAppTools() {
  const ctx = useContext(AppToolsContext);
  return ctx;
}
