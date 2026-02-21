/**
 * Video theater — full-width video player with lesson context.
 * Used when lesson has video and user is in video-first mode.
 * Loads lesson-specific video (timestamp or playlist index), not generic content.
 */
import React from 'react';
import { getVideoEmbed } from '../utils/videoUtils';
import './VideoTheater.css';

export default function VideoTheater({ lessonData, onExitTheater }) {
  const url = lessonData?.videoUrl;
  const embed = getVideoEmbed(url, {
    startSeconds: lessonData?.videoStartSeconds,
    playlistIndex: lessonData?.videoPlaylistIndex
  });

  if (!embed) return null;

  return (
    <div className="video-theater">
      <div className="video-theater-header">
        <h2 className="video-theater-title">{lessonData?.title}</h2>
        {onExitTheater && (
          <button type="button" onClick={onExitTheater} className="video-theater-exit">
            ✕ Exit theater
          </button>
        )}
      </div>
      <div className="video-theater-player">
        {embed.type === 'iframe' ? (
          <iframe
            src={embed.src}
            title={lessonData?.title || 'Lesson video'}
            className="video-theater-iframe"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <video src={embed.src} controls autoPlay className="video-theater-iframe" />
        )}
      </div>
      <a href={url} target="_blank" rel="noopener noreferrer" className="video-theater-link">
        Open in new tab ↗
      </a>
    </div>
  );
}
