/**
 * Cheat sheets — merged from all topic modules.
 * Add new sheets in topic files to grow the library.
 */
import java from './java';
import python from './python';
import sql from './sql';
import javascript from './javascript';
import react from './react';
import typescript from './typescript';
import dsa from './dsa';
import aws from './aws';
import git from './git';
import linux from './linux';
import devops from './devops';
import security from './security';

const CHEATSHEETS = [
  ...java,
  ...python,
  ...sql,
  ...javascript,
  ...react,
  ...typescript,
  ...dsa,
  ...aws,
  ...git,
  ...linux,
  ...devops,
  ...security
];

export { CHEATSHEETS };

export function getCheatsheetById(id) {
  return CHEATSHEETS.find((c) => c.id === id) || null;
}

const TOPIC_ORDER = [
  'Java', 'Python', 'SQL', 'JavaScript', 'React', 'TypeScript',
  'DSA', 'AWS', 'Git', 'Linux', 'DevOps', 'Security'
];

export function getTopics() {
  const set = new Set(CHEATSHEETS.map((c) => c.topic));
  return [...set].sort((a, b) => {
    const ia = TOPIC_ORDER.indexOf(a);
    const ib = TOPIC_ORDER.indexOf(b);
    if (ia >= 0 && ib >= 0) return ia - ib;
    if (ia >= 0) return -1;
    if (ib >= 0) return 1;
    return a.localeCompare(b);
  });
}
