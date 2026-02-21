/**
 * Engagement-enhanced lesson view: A (Journey), D (Scenario), I (Video-first), J (Reading polish).
 */
import React, { useState, useEffect, useRef } from 'react';
import DocumentContentView from './DocumentContentView';
import { lessonToContentBlocks } from './DocumentContentView';
import './EngagementLessonView.css';

const PROGRESS_KEY = 'skillforge-section-progress';

function getSectionProgressKey(day, lesson) {
  return `${PROGRESS_KEY}-${day}-${lesson}`;
}

function estimateReadingMinutes(blocks) {
  let words = 0;
  blocks.forEach((b) => {
    if (b.type === 'paragraph' && b.text) words += b.text.split(/\s+/).length;
    if (b.type === 'list' && b.items) b.items.forEach((i) => { words += String(i).split(/\s+/).length; });
  });
  return Math.max(1, Math.ceil(words / 200));
}

function extractSections(blocks) {
  const sections = [];
  blocks.forEach((b, i) => {
    if (b.type === 'heading' && b.text) {
      const id = `section-${sections.length}`;
      sections.push({ id, label: b.text.replace(/^[^\s]+\s+/, ''), index: i });
    }
  });
  sections.forEach((s, i) => {
    s.endIndex = i < sections.length - 1 ? sections[i + 1].index - 1 : blocks.length - 1;
  });
  return sections;
}

export default function EngagementLessonView({
  lessonData,
  currentDay,
  currentLesson,
  dayData,
  copyToEditor
}) {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [checkedSections, setCheckedSections] = useState({});

  const hasVideo = !!lessonData?.videoUrl;
  const hasScenario = !!lessonData?.scenario;
  const blocks = lessonToContentBlocks(lessonData, { hideScenario: hasScenario });
  const sections = extractSections(blocks);
  const readMins = estimateReadingMinutes(blocks);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(getSectionProgressKey(currentDay, currentLesson));
      if (raw) setCheckedSections(JSON.parse(raw));
    } catch {
      setCheckedSections({});
    }
  }, [currentDay, currentLesson]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = el;
      const max = scrollHeight - clientHeight;
      setScrollProgress(max > 0 ? (scrollTop / max) * 100 : 100);
    };
    el.addEventListener('scroll', onScroll);
    onScroll();
    return () => el.removeEventListener('scroll', onScroll);
  }, [lessonData]);

  const toggleCheckpoint = (id) => {
    setCheckedSections((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(getSectionProgressKey(currentDay, currentLesson), JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const completed = sections.filter((s) => checkedSections[s.id]).length;
  const journeyPercent = sections.length ? (completed / sections.length) * 100 : 0;

  return (
    <div className="engagement-lesson-view">
      <div className="engagement-scroll-progress" style={{ width: `${scrollProgress}%` }} />
      <div className="engagement-top-bar">
        <span className="engagement-read-time">~{readMins} min read</span>
        {sections.length > 0 && (
          <span className="engagement-journey-pill">
            {completed}/{sections.length} sections
          </span>
        )}
      </div>

      {hasScenario && (
        <div className="engagement-scenario-banner">
          <span className="engagement-scenario-icon">📖</span>
          <div>
            <strong>Scenario</strong>
            <p>{lessonData.scenario}</p>
            <span className="engagement-scenario-hint">Follow the steps below to work through this.</span>
          </div>
        </div>
      )}

      <div className="engagement-layout">
        {sections.length > 0 && (
          <aside className="engagement-sidebar">
            <nav className="engagement-toc">
              <strong>In this lesson</strong>
              <ul>
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' })}
                      className={checkedSections[s.id] ? 'checked' : ''}
                    >
                      <span className="toc-num">{i + 1}</span>
                      {s.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
            {sections.length > 0 && (
              <div className="engagement-journey-bar">
                <div className="journey-fill" style={{ width: `${journeyPercent}%` }} />
                <span className="journey-label">Progress</span>
              </div>
            )}
          </aside>
        )}

        <div className="engagement-main" ref={containerRef}>
          {hasVideo && (
            <div className="engagement-video-first">
              <p className="engagement-watch-hint">Watch first, then read through the lesson.</p>
            </div>
          )}
          <DocumentContentView
            lessonData={lessonData}
            copyToEditor={copyToEditor}
            sections={sections}
            onCheckpoint={toggleCheckpoint}
            checkedSections={checkedSections}
            hideScenario={hasScenario}
          />
        </div>
      </div>
    </div>
  );
}
