/**
 * Assist RAG — platform help bot. Retrieves from internal data only.
 * Index: curriculum, paths, employer, trainer, help FAQ.
 * No web search.
 */
const fs = require('fs');
const path = require('path');
const { getMergedCurriculum } = require('./curriculumService');

let chunksCache = null;

function loadJson(name, defaultVal = {}) {
  try {
    const p = path.resolve(__dirname, '..', 'data', name);
    if (fs.existsSync(p)) return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch (e) {
    console.warn('assistService: could not load', name, e.message);
  }
  return defaultVal;
}

/**
 * Build platform help chunks. Each chunk has: type, title, searchText, link?, summary.
 */
function buildChunks() {
  const chunks = [];

  const curriculum = getMergedCurriculum();
  const skillPathMapping = loadJson('skillPathMapping.json');
  const jobSkillsMapping = loadJson('jobSkillsMapping.json');

  // --- Curriculum: tracks and lessons ---
  const tracks = {};
  for (const day of curriculum) {
    const sp = day.skillPath || day.technology || 'Core Curriculum';
    if (!tracks[sp]) tracks[sp] = { days: [], meta: skillPathMapping._meta?.[sp] };
    tracks[sp].days.push(day);
  }
  for (const [trackName, data] of Object.entries(tracks)) {
    const meta = data.meta || {};
    const parts = [
      trackName,
      meta.targetLevel || '',
      (meta.prerequisites || []).join(' '),
      data.days.map((d) => d.title).join(' ')
    ];
    chunks.push({
      type: 'track',
      title: trackName,
      searchText: parts.join(' ').toLowerCase(),
      link: `/app/learn/${encodeURIComponent(trackName)}`,
      summary: `Learning track: ${trackName}. ${(meta.prerequisites || []).length ? 'Prerequisites: ' + meta.prerequisites.join(', ') : ''}`
    });
  }
  for (const day of curriculum) {
    const sp = day.skillPath || day.technology;
    (day.lessons || []).forEach((les, idx) => {
      const parts = [day.title, les.title, les.description, (les.keyPoints || []).join(' ')];
      chunks.push({
        type: 'lesson',
        title: les.title,
        searchText: parts.join(' ').toLowerCase(),
        link: `/app/learn/${encodeURIComponent(sp)}?day=${day.day}&lesson=${idx}`,
        summary: `${day.title} · ${les.title}`,
        skillPath: sp
      });
    });
  }

  // --- Career paths (jobSkillsMapping) ---
  for (const [role, modIds] of Object.entries(jobSkillsMapping)) {
    if (role.startsWith('_') || !Array.isArray(modIds)) continue;
    chunks.push({
      type: 'path',
      title: role,
      searchText: [role, 'career', 'job', 'path'].join(' ').toLowerCase(),
      link: '/paths',
      summary: `Career path: ${role}. View paths at /paths`
    });
  }

  // --- Platform help content ---
  const helpChunks = [
    { type: 'help', title: 'Getting started', searchText: 'create account sign up register get started placement quiz', link: '/register', summary: 'Create a free account. Take the placement quiz or start from Day 1.' },
    { type: 'help', title: 'Code editor', searchText: 'code editor run submit grade ctrl enter test cases', link: null, summary: 'Use Ctrl+Enter to run code. Click Submit & Grade on lessons with exercises.' },
    { type: 'help', title: 'Progress and streaks', searchText: 'progress streak lessons complete day save', link: null, summary: 'Complete at least one lesson per day to build your streak. Progress saves automatically.' },
    { type: 'help', title: 'Notes and bookmarks', searchText: 'notes bookmarks save lesson', link: null, summary: 'Add notes and bookmarks in lessons from the Notes panel.' },
    { type: 'help', title: 'Practice exams', searchText: 'practice exam quiz questions', link: '/practice', summary: 'Practice exams at /practice. Quiz yourself with review or timed mode.' },
    { type: 'help', title: 'Cheat sheets', searchText: 'cheat sheet reference', link: '/cheatsheets', summary: 'Cheat sheets at /cheatsheets. Quick reference for Java, Spring, SQL, React, AWS.' },
    { type: 'help', title: 'Labs', searchText: 'lab coding playground java python sql', link: '/labs', summary: 'Code in-browser at /labs. Java, Python, SQL, JavaScript playgrounds.' },
    { type: 'help', title: 'AI interviews', searchText: 'interview mock ai practice technical behavioral', link: '/app/interviews', summary: 'AI mock interviews at /app/interviews. Technical, coding, system design, behavioral.' },
    { type: 'help', title: 'Employer dashboard', searchText: 'employer post job opportunities browse talent hire', link: '/employer', summary: 'Employers: go to /employer to post jobs, browse talent, request contact with learners.' },
    { type: 'help', title: 'Opportunities', searchText: 'opportunities jobs employers browse apply', link: '/opportunities', summary: 'Learners: browse job opportunities at /opportunities. Turn on "open to opportunities" in Profile.' },
    { type: 'help', title: 'Trainer portal', searchText: 'trainer create lesson content manage', link: '/trainer', summary: 'Trainers: create and edit lessons at /trainer. Manage content at /trainer/content.' },
    { type: 'help', title: 'Career paths', searchText: 'paths career journey roadmap', link: '/paths', summary: 'Career paths at /paths. Map your learning to job roles.' },
    { type: 'help', title: 'Hub and Learn', searchText: 'hub learn dashboard tracks resume continue', link: '/app/hub', summary: 'Hub at /app/hub: resume lessons, today\'s class, pinned tracks, practice tools.' }
  ];
  chunks.push(...helpChunks);

  return chunks;
}

function getChunks() {
  if (!chunksCache) chunksCache = buildChunks();
  return chunksCache;
}

function tokenize(text) {
  const stop = new Set(['the', 'a', 'an', 'is', 'are', 'what', 'how', 'do', 'does', 'can', 'i', 'me', 'my', 'to', 'in', 'on', 'at', 'for', 'of', 'and', 'or', 'it', 'its']);
  return (text || '')
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !stop.has(w));
}

/**
 * Retrieve top-k chunks for the help bot. Returns formatted context for Claude.
 */
function retrieve(query, k = 6) {
  const chunks = getChunks();
  const tokens = tokenize(query);
  if (tokens.length === 0) return null;

  const scored = chunks.map((c) => {
    const text = (c.searchText || '').toLowerCase();
    let matches = 0;
    for (const t of tokens) {
      if (text.includes(t)) matches++;
    }
    return { chunk: c, score: matches };
  });

  const top = scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .map((s) => s.chunk);

  if (top.length === 0) return null;

  const lines = top.map((c) => {
    const link = c.link ? ` [Link: ${c.link}]` : '';
    return `[${c.type}] ${c.title}: ${c.summary}${link}`;
  });
  return `Relevant platform information (use ONLY this—never search the web):\n${lines.join('\n\n')}\n\nAnswer based only on this context. If not found, say "I don't have that information" and suggest /help or support.`;
}

/**
 * Retrieve raw chunks for fallback responses (when AI is unavailable).
 */
function retrieveChunks(query, k = 6) {
  const chunks = getChunks();
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];
  const scored = chunks.map((c) => {
    const text = (c.searchText || '').toLowerCase();
    let matches = 0;
    for (const t of tokens) matches += text.includes(t) ? 1 : 0;
    return { chunk: c, score: matches };
  });
  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .map((s) => s.chunk);
}

function clearCache() {
  chunksCache = null;
}

module.exports = {
  retrieve,
  retrieveChunks,
  getChunks,
  clearCache
};
