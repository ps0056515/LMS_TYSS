/**
 * Shows external learning resources for a track (VisuAlgo, GeeksforGeeks, etc.)
 * Links to internal resource detail page.
 */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchExternalResources, fetchResourcesForTrack } from '../services/resourcesService';
import './ExternalResourcesBlock.css';

/** Compact block for track cards — shows 1–2 links. Uses resourcesMap when provided to avoid N+1 fetches. */
export function ExternalResourcesBlock({ skillPath, compact = true, resourcesMap }) {
  const [resources, setResources] = useState([]);

  useEffect(() => {
    if (!skillPath) return;
    if (resourcesMap && resourcesMap[skillPath]) {
      setResources(resourcesMap[skillPath]);
      return;
    }
    fetchResourcesForTrack(skillPath).then(setResources);
  }, [skillPath, resourcesMap]);

  if (!resources?.length) return null;

  return (
    <div className={`external-resources-block ${compact ? 'compact' : ''}`}>
      <span className="external-resources-label">Learn more:</span>
      <div className="external-resources-links">
        {resources.slice(0, compact ? 2 : 4).map((r, i) =>
          r.slug ? (
            <Link key={i} to={`/resources/${r.slug}`} className="external-resources-link" title={r.name}>
              {r.name}
            </Link>
          ) : (
            <a
              key={i}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="external-resources-link"
              title={r.name}
            >
              {r.name}
            </a>
          )
        )}
      </div>
    </div>
  );
}

/** Get slug for a resource from index (url match) */
function getSlugForResource(resource, resourceIndex) {
  if (!resourceIndex) return null;
  const found = Object.entries(resourceIndex).find(([, v]) => v.url === resource.url);
  return found ? found[0] : null;
}

/** Full Resource Library — all topics with links to internal detail pages */
export function ResourceLibrary() {
  const [data, setData] = useState({ topics: {}, resourceIndex: {} });

  useEffect(() => {
    fetchExternalResources().then(setData);
  }, []);

  const topics = data.topics || {};
  const resourceIndex = data.resourceIndex || {};
  const entries = Object.entries(topics).filter(([, t]) => t?.resources?.length > 0);

  if (entries.length === 0) return null;

  return (
    <section className="resource-library">
      <h2 className="resource-library-title">📚 Resource Library</h2>
      <p className="resource-library-intro">Curated external sites to deepen your learning. Click to view in portal.</p>
      <div className="resource-library-grid">
        {entries.map(([key, topic]) => (
          <div key={key} className="resource-library-card">
            <h3 className="resource-library-card-title">
              <span className="resource-library-card-icon">{topic.icon || '📂'}</span>
              {topic.label}
            </h3>
            <ul className="resource-library-links">
              {(topic.resources || []).map((r, i) => {
                const slug = getSlugForResource(r, resourceIndex);
                return (
                  <li key={i}>
                    {slug ? (
                      <Link to={`/resources/${slug}`} className="resource-library-link">
                        {r.name}
                        {r.type && <span className="resource-library-type">({r.type})</span>}
                      </Link>
                    ) : (
                      <a href={r.url} target="_blank" rel="noopener noreferrer" className="resource-library-link">
                        {r.name}
                        {r.type && <span className="resource-library-type">({r.type})</span>}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ExternalResourcesBlock;
