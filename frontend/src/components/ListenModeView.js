/**
 * Listen mode: Audio-focused view. Shows lesson video when available, plus TTS read-aloud.
 */
import React, { useState } from 'react';
import speechService from '../services/speechService';
import { getVideoEmbed } from '../utils/videoUtils';
import './ListenModeView.css';

function ListenModeView({ lessonData }) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  if (!lessonData) return null;

  const videoEmbed = getVideoEmbed(lessonData.videoUrl, {
    startSeconds: lessonData?.videoStartSeconds,
    playlistIndex: lessonData?.videoPlaylistIndex
  });

  const parts = [
    lessonData.description || lessonData.descriptionLong,
    lessonData.summary,
    (lessonData.keyPoints || []).map((p) => `• ${p}`).join('\n')
  ].filter(Boolean);
  const textToRead = parts.join('\n\n');

  const toggleSpeech = () => {
    if (speechService.isSpeaking()) {
      speechService.stop();
      setIsSpeaking(false);
    } else if (textToRead.trim()) {
      setIsSpeaking(true);
      speechService.speak(textToRead, {
        onEnd: () => setIsSpeaking(false),
        onError: () => setIsSpeaking(false)
      });
    }
  };

  return (
    <div className="listen-mode-view">
      <div className="listen-mode-header">
        <h2>{lessonData.title}</h2>
        <button
          type="button"
          className={`listen-play-btn ${isSpeaking ? 'playing' : ''}`}
          onClick={toggleSpeech}
          disabled={!textToRead.trim()}
        >
          {isSpeaking ? '⏹ Stop' : '🔊 Read Aloud'}
        </button>
      </div>
      {videoEmbed && (
        <div className="listen-mode-video">
          {videoEmbed.type === 'iframe' ? (
            <iframe
              src={videoEmbed.src}
              title={lessonData.title || 'Lesson video'}
              className="listen-mode-video-embed"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video src={videoEmbed.src} controls className="listen-mode-video-embed" />
          )}
        </div>
      )}
      <div className="listen-mode-content">
        {lessonData.description && (
          <section>
            <h3>Description</h3>
            <p>{lessonData.description}</p>
          </section>
        )}
        {lessonData.keyPoints?.length > 0 && (
          <section>
            <h3>Key Points</h3>
            <ul>
              {lessonData.keyPoints.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </section>
        )}
        {lessonData.summary && (
          <section>
            <h3>Summary</h3>
            <p>{lessonData.summary}</p>
          </section>
        )}
        {!textToRead.trim() && (
          <p className="listen-mode-empty">No text available to read aloud for this lesson.</p>
        )}
      </div>
    </div>
  );
}

export default ListenModeView;
