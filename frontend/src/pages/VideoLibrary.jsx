/**
 * Video Library — browse all lessons that have videos.
 * Simplilearn-style video platform.
 */
import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { fetchCurriculum } from '../services/curriculumService';
import * as progressService from '../services/progressService';
import './VideoLibrary.css';

function encodeTrackId(name) {
  return encodeURIComponent(name || '');
}

function collectVideoLessons(curriculum) {
  const items = [];
  (curriculum || []).forEach((day) => {
    (day.lessons || []).forEach((lesson, j) => {
      if (lesson.videoUrl) {
        items.push({
          day: day.day,
          lesson: j,
          title: lesson.title,
          dayTitle: day.title,
          videoUrl: lesson.videoUrl,
          skillPath: day.skillPath || day.technology
        });
      }
    });
  });
  return items;
}

export default function VideoLibrary() {
  const [curriculum, setCurriculum] = useState([]);
  const [progress, setProgress] = useState({});
  const [searchParams] = useSearchParams();
  const trackFilter = searchParams.get('track');
  useAuth();

  useEffect(() => {
    fetchCurriculum().then(setCurriculum);
    progressService.getProgress().then((p) => setProgress(p || {}));
  }, []);

  let videoItems = collectVideoLessons(curriculum);
  if (trackFilter) {
    videoItems = videoItems.filter((item) => (item.skillPath || '').toLowerCase() === trackFilter.toLowerCase());
  }
  const isCompleted = (day, lesson) => {
    const key = `${day}-${lesson}`;
    return progress[key] === true || (progress[key]?.completed === true);
  };

  return (
    <div className="video-library">
      <header className="video-library-header">
        <Link to="/app/hub" className="video-library-back">← Back to Hub</Link>
        <h1>🎬 Video Library</h1>
        <p className="video-library-sub">
          {trackFilter ? `Videos for ${trackFilter}` : 'Watch lessons with video content'}
        </p>
      </header>

      <main className="video-library-main">
        {videoItems.length === 0 ? (
          <div className="video-library-empty">
            <p>
              {trackFilter ? `No video lessons for "${trackFilter}" yet.` : 'No video lessons yet. Videos are added by course authors.'}
            </p>
            <Link to={trackFilter ? '/app/videos' : '/app/hub'}>
              {trackFilter ? 'View all videos' : 'Browse courses'}
            </Link>
          </div>
        ) : (
          <div className="video-library-grid">
            {videoItems.map((item) => (
              <Link
                key={`${item.day}-${item.lesson}`}
                to={`/app/learn/${encodeTrackId(item.skillPath)}?day=${item.day}&lesson=${item.lesson}&mode=video`}
                className={`video-library-card ${isCompleted(item.day, item.lesson) ? 'completed' : ''}`}
              >
                <div className="video-library-thumb">
                  <span className="video-library-play">▶</span>
                  <span className="video-library-duration">Video</span>
                </div>
                <div className="video-library-info">
                  <span className="video-library-track">{item.skillPath}</span>
                  <h3>{item.title}</h3>
                  <p>{item.dayTitle}</p>
                  {isCompleted(item.day, item.lesson) && (
                    <span className="video-library-done">✓ Completed</span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
