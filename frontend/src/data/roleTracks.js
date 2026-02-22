/**
 * Goal-oriented chips for "What's your goal?" — Physics Wallah–style.
 * Used as top-level filters on Hub. Maps goals to tracks.
 */
export const GOAL_CHIPS = [
  { id: 'job-java', label: 'Job-ready Java', icon: '☕', tracks: ['Java Full Stack', 'Java Fundamentals - Amigoscode'], description: 'Backend/Full Stack with Java' },
  { id: 'aws', label: 'AWS Certified', icon: '☁️', tracks: ['AWS Cloud Practitioner'], description: 'Cloud Practitioner certification' },
  { id: 'interview', label: 'Interview Prep', icon: '🧩', tracks: ['DSA - Data Structures & Algorithms'], description: 'DSA, algorithms, problem-solving' },
  { id: 'fullstack', label: 'Full Stack Developer', icon: '🔄', tracks: ['Java Full Stack', 'Python Full Stack', 'Frontend Technologies'], description: 'End-to-end web apps' },
  { id: 'backend', label: 'Backend Developer', icon: '⚙️', tracks: ['Java Full Stack', 'Python Full Stack'], description: 'APIs, databases, server-side' },
  { id: 'frontend', label: 'Frontend Developer', icon: '🌐', tracks: ['Frontend Technologies', 'Deep Dive into Modern Web Development'], description: 'React, HTML/CSS, UI' },
  { id: 'data', label: 'Data Engineer', icon: '📊', tracks: ['AI - Data', 'Python Full Stack'], description: 'Data pipelines, analytics' },
  { id: 'cloud', label: 'Cloud / DevOps', icon: '🔧', tracks: ['Cloud', 'DevOps', 'AWS Cloud Practitioner'], description: 'AWS, containers, CI/CD' },
  { id: 'security', label: 'Cybersecurity', icon: '🔐', tracks: ['Cybersecurity Fundamentals'], description: 'Threats, OWASP, secure coding' },
];

/**
 * Role-based track mapping — AWS/Microsoft-style.
 * Used for "Start by role" section and role filter chips on Hub.
 */
export const ROLE_TRACKS = [
  {
    id: 'backend',
    label: 'Backend Developer',
    icon: '⚙️',
    tracks: ['Java Full Stack', 'Python Full Stack'],
    description: 'APIs, databases, server-side logic',
  },
  {
    id: 'frontend',
    label: 'Frontend Developer',
    icon: '🌐',
    tracks: ['Frontend Technologies', 'Deep Dive into Modern Web Development'],
    description: 'React, HTML/CSS, UI',
  },
  {
    id: 'fullstack',
    label: 'Full Stack Developer',
    icon: '🔄',
    tracks: ['Java Full Stack', 'Python Full Stack', 'Frontend Technologies'],
    description: 'End-to-end web apps',
  },
  {
    id: 'data',
    label: 'Data Engineer / Analyst',
    icon: '📊',
    tracks: ['AI - Data', 'Python Full Stack'],
    description: 'Data pipelines, analytics, ML',
  },
  {
    id: 'cloud',
    label: 'Cloud / DevOps',
    icon: '☁️',
    tracks: ['Cloud', 'DevOps', 'AWS Cloud Practitioner'],
    description: 'AWS, Azure, containers, CI/CD',
  },
  {
    id: 'security',
    label: 'Cybersecurity',
    icon: '🔐',
    tracks: ['Cybersecurity Fundamentals'],
    description: 'Threats, OWASP, secure coding',
  },
  {
    id: 'algorithms',
    label: 'Algorithms & Interview Prep',
    icon: '🧩',
    tracks: ['DSA - Data Structures & Algorithms'],
    description: 'Data structures, problem-solving',
  },
];
