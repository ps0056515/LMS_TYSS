import React, { useState, useEffect } from 'react';
import { getNotes, getBookmarks } from '../services/progressService';
import './NotesBookmarksPanel.css';

function NotesBookmarksPanel({ curriculum, onNavigate, onClose }) {
  const [activeTab, setActiveTab] = useState('bookmarks');
  const [bookmarks, setBookmarks] = useState([]);
  const [notes, setNotes] = useState({});

  useEffect(() => {
    getBookmarks().then(setBookmarks).catch(() => setBookmarks([]));
    getNotes().then(setNotes).catch(() => setNotes({}));
  }, []);

  const getLessonTitle = (day, lessonIndex) => {
    const dayData = curriculum?.find((d) => d.day === day);
    const lesson = dayData?.lessons?.[lessonIndex];
    return lesson?.title || `Day ${day}, Lesson ${lessonIndex + 1}`;
  };

  const bookmarkItems = bookmarks.map((key) => {
    const [day, lessonIndex] = key.split('-').map(Number);
    return { day, lessonIndex: lessonIndex ?? 0, key, title: getLessonTitle(day, lessonIndex ?? 0) };
  });

  const noteItems = Object.entries(notes)
    .filter(([, content]) => content && String(content).trim())
    .map(([key, content]) => {
      const [day, lessonIndex] = key.split('-').map(Number);
      return {
        day,
        lessonIndex: lessonIndex ?? 0,
        key,
        title: getLessonTitle(day, lessonIndex ?? 0),
        preview: String(content).trim().slice(0, 80) + (String(content).trim().length > 80 ? '…' : '')
      };
    });

  const handleSelect = (day, lessonIndex) => {
    onNavigate?.(day, lessonIndex);
    onClose?.();
  };

  return (
    <div className="notes-bookmarks-overlay" onClick={onClose}>
      <div className="notes-bookmarks-modal" onClick={(e) => e.stopPropagation()}>
        <div className="notes-bookmarks-header">
          <h2>📝 Notes & Bookmarks</h2>
          <button type="button" onClick={onClose} className="notes-bookmarks-close">×</button>
        </div>
        <div className="notes-bookmarks-tabs">
          <button
            type="button"
            className={activeTab === 'bookmarks' ? 'active' : ''}
            onClick={() => setActiveTab('bookmarks')}
          >
            📑 Bookmarks ({bookmarkItems.length})
          </button>
          <button
            type="button"
            className={activeTab === 'notes' ? 'active' : ''}
            onClick={() => setActiveTab('notes')}
          >
            📝 Notes ({noteItems.length})
          </button>
        </div>
        <div className="notes-bookmarks-content">
          {activeTab === 'bookmarks' && (
            <div className="notes-bookmarks-list">
              {bookmarkItems.length === 0 ? (
                <p className="notes-bookmarks-empty">No bookmarks yet. Click the 📑 icon on a lesson to bookmark it.</p>
              ) : (
                bookmarkItems.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className="notes-bookmarks-item"
                    onClick={() => handleSelect(item.day, item.lessonIndex)}
                  >
                    <span className="notes-bookmarks-item-title">{item.title}</span>
                    <span className="notes-bookmarks-item-meta">Day {item.day}</span>
                  </button>
                ))
              )}
            </div>
          )}
          {activeTab === 'notes' && (
            <div className="notes-bookmarks-list">
              {noteItems.length === 0 ? (
                <p className="notes-bookmarks-empty">No notes yet. Add notes in the 📝 My Notes section on each lesson.</p>
              ) : (
                noteItems.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className="notes-bookmarks-item notes-item"
                    onClick={() => handleSelect(item.day, item.lessonIndex)}
                  >
                    <span className="notes-bookmarks-item-title">{item.title}</span>
                    <span className="notes-bookmarks-item-preview">{item.preview}</span>
                    <span className="notes-bookmarks-item-meta">Day {item.day}</span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default NotesBookmarksPanel;
