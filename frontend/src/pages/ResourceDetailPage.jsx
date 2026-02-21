/**
 * Resource detail page — Degreed-style internal wrapper for external resources.
 * Shows metadata and "Open [Provider]" button to launch external site.
 */
import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchResourceBySlug } from '../services/resourcesService';
import './ResourceDetailPage.css';

const TYPE_LABELS = {
  interactive: 'Interactive',
  articles: 'Articles',
  tutorial: 'Tutorial',
  reference: 'Reference',
  courses: 'Courses',
  video: 'Video'
};

export default function ResourceDetailPage() {
  const { slug } = useParams();
  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }
    setLoading(true);
    fetchResourceBySlug(slug).then((r) => {
      setResource(r);
      setLoading(false);
    });
  }, [slug]);

  const handleOpenExternal = () => {
    if (resource?.url) {
      window.open(resource.url, '_blank', 'noopener,noreferrer');
    }
  };

  if (loading) {
    return (
      <div className="resource-detail-page">
        <main className="resource-detail-main">
          <p className="resource-detail-loading">Loading resource…</p>
        </main>
      </div>
    );
  }

  if (!resource) {
    return (
      <div className="resource-detail-page">
        <main className="resource-detail-main">
          <div className="resource-detail-not-found">
            <h1>Resource not found</h1>
            <p>This learning resource could not be found.</p>
            <Link to="/app/hub">← Back to Hub</Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="resource-detail-page">
      <main className="resource-detail-main">
        <Link to="/app/hub" className="resource-detail-back">← Resource Library</Link>

        <article className="resource-detail-card">
          <div className="resource-detail-header">
            {resource.topicIcon && (
              <span className="resource-detail-icon">{resource.topicIcon}</span>
            )}
            <h1 className="resource-detail-title">{resource.name}</h1>
            <div className="resource-detail-meta">
              {resource.topicLabel && (
                <span className="resource-detail-topic">{resource.topicLabel}</span>
              )}
              {resource.type && (
                <span className="resource-detail-type">
                  {TYPE_LABELS[resource.type] || resource.type}
                </span>
              )}
            </div>
          </div>

          <p className="resource-detail-desc">
            Open this resource to deepen your learning. It will open in a new tab.
          </p>

          <div className="resource-detail-actions">
            <button
              type="button"
              className="resource-detail-open-btn"
              onClick={handleOpenExternal}
            >
              Open {resource.name} ↗
            </button>
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="resource-detail-link-alt"
            >
              Or copy link
            </a>
          </div>

          <div className="resource-detail-footer">
            <Link to="/app/hub">← Back to Hub</Link>
          </div>
        </article>
      </main>
    </div>
  );
}
