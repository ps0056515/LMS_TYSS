/**
 * External learning resources — maps topics/skillPaths to recommended sites.
 * Supports resource detail pages via slug lookup.
 */
const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const MAPPING_PATH = path.join(__dirname, '..', 'data', 'externalResourceMapping.json');

function loadMapping() {
  try {
    const raw = fs.readFileSync(MAPPING_PATH, 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    return { topics: {}, skillPathToTopics: {} };
  }
}

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Build flat list of all resources with unique slugs for lookup */
function buildResourceIndex(mapping) {
  const topics = mapping.topics || {};
  const index = {};
  const slugCount = {};

  Object.entries(topics).forEach(([topicKey, topic]) => {
    (topic.resources || []).forEach((r) => {
      const baseSlug = slugify(r.name) || slugify(r.url);
      if (!baseSlug) return;
      const count = (slugCount[baseSlug] || 0) + 1;
      slugCount[baseSlug] = count;
      const slug = count > 1 ? `${slugify(topic.label)}-${baseSlug}` : baseSlug;
      index[slug] = {
        ...r,
        slug,
        topicKey,
        topicLabel: topic.label,
        topicIcon: topic.icon
      };
    });
  });
  return index;
}

/** GET /api/resources — all topics and resources */
router.get('/resources', (req, res) => {
  try {
    const mapping = loadMapping();
    const index = buildResourceIndex(mapping);
    res.json({
      success: true,
      topics: mapping.topics || {},
      skillPathToTopics: mapping.skillPathToTopics || {},
      resourceIndex: index
    });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

/** GET /api/resources/by-track — resources for a skill path */
router.get('/resources/by-track', (req, res) => {
  try {
    const skillPath = req.query.skillPath || req.query.track || '';
    const mapping = loadMapping();
    const topics = mapping.topics || {};
    const skillPathToTopics = mapping.skillPathToTopics || {};
    const index = buildResourceIndex(mapping);

    const topicKeys = skillPathToTopics[skillPath] || [];
    const resources = [];
    const seen = new Set();

    topicKeys.forEach((key) => {
      const topic = topics[key];
      if (topic?.resources) {
        topic.resources.forEach((r) => {
          if (!seen.has(r.url)) {
            seen.add(r.url);
            const found = Object.entries(index).find(([, v]) => v.url === r.url);
            resources.push({ ...r, topicLabel: topic.label, slug: found ? found[0] : slugify(r.name) });
          }
        });
      }
    });

    res.json({ success: true, skillPath, resources });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

/** GET /api/resources/slug/:slug — single resource by slug (for detail page) */
router.get('/resources/slug/:slug', (req, res) => {
  try {
    const slug = req.params.slug || '';
    const mapping = loadMapping();
    const index = buildResourceIndex(mapping);
    const resource = index[slug];
    if (!resource) {
      return res.status(404).json({ success: false, error: 'Resource not found' });
    }
    res.json({ success: true, resource });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

module.exports = router;
