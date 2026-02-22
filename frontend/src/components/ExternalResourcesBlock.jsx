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

/** Render a topic card */
function TopicCard({ topicKey, topic, resourceIndex, badge }) {
  const resources = topic?.resources || [];
  if (resources.length === 0) return null;
  return (
    <div className="resource-library-card">
      {badge && <span className={`resource-library-badge resource-library-badge-${badge}`}>{badge === 'track' ? 'Your track' : 'Focus area'}</span>}
      <div className="resource-library-card-header">
        <span className="resource-library-card-icon" aria-hidden>{topic.icon || '📂'}</span>
        <h3 className="resource-library-card-title">{topic.label}</h3>
      </div>
      <ul className="resource-library-links">
        {resources.map((r, i) => {
          const slug = getSlugForResource(r, resourceIndex);
          return (
            <li key={i}>
              {slug ? (
                <Link to={`/resources/${slug}`} className="resource-library-link">
                  <span className="resource-library-link-text">{r.name}</span>
                  {r.type && <span className="resource-library-type">{r.type}</span>}
                </Link>
              ) : (
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="resource-library-link">
                  <span className="resource-library-link-text">{r.name}</span>
                  {r.type && <span className="resource-library-type">{r.type}</span>}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Full Resource Library — context-aware: current track + weak areas, then all topics. Single unified grid. */
export function ResourceLibrary({ currentTrack, weakAreas = [] }) {
  const [data, setData] = useState({ topics: {}, skillPathToTopics: {}, domainToTopics: {}, resourceIndex: {} });

  useEffect(() => {
    fetchExternalResources().then(setData);
  }, []);

  const topics = data.topics || {};
  const resourceIndex = data.resourceIndex || {};
  const skillPathToTopics = data.skillPathToTopics || {};
  const domainToTopics = data.domainToTopics || {};

  const allEntries = Object.entries(topics).filter(([, t]) => t?.resources?.length > 0);
  if (allEntries.length === 0) return null;

  const trackTopicKeys = new Set((currentTrack && skillPathToTopics[currentTrack]) || []);
  const weakTopicKeys = new Set(
    weakAreas
      .flatMap((w) => {
        const v = domainToTopics[w.domain] || domainToTopics[w.domain?.trim()];
        return v != null ? [].concat(v) : [];
      })
  );

  const trackFirst = allEntries.filter(([key]) => trackTopicKeys.has(key));
  const focusOnly = allEntries.filter(([key]) => weakTopicKeys.has(key) && !trackTopicKeys.has(key));
  const rest = allEntries.filter(([key]) => !trackTopicKeys.has(key) && !weakTopicKeys.has(key));
  const ordered = [
    ...trackFirst.map(([key, topic]) => ({ key, topic, badge: 'track' })),
    ...focusOnly.map(([key, topic]) => ({ key, topic, badge: 'focus' })),
    ...rest.map(([key, topic]) => ({ key, topic, badge: null })),
  ];

  return (
    <section className="resource-library">
      <p className="resource-library-intro">
        Curated resources for your track and focus areas. Links open in the portal or externally.
      </p>
      <div className="resource-library-grid">
        {ordered.map(({ key, topic, badge }) => (
          <TopicCard
            key={key}
            topicKey={key}
            topic={topic}
            resourceIndex={resourceIndex}
            badge={badge}
          />
        ))}
      </div>
    </section>
  );
}

export default ExternalResourcesBlock;
