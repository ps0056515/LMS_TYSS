/**
 * Labs / Playgrounds configuration — categories and techs.
 * Cloud: links/guides. Tech Basics: SQL, git. Dev/Code: in-browser editors.
 */
export const LABS_CATEGORIES = [
  {
    id: 'cloud',
    label: 'Cloud',
    icon: '☁️',
    techs: [
      { id: 'aws', name: 'AWS', logo: '☁️', type: 'link', url: 'https://aws.amazon.com/console/', description: 'AWS Console — hands-on' },
      { id: 'azure', name: 'Azure', logo: '🔷', type: 'link', url: 'https://portal.azure.com/', description: 'Azure Portal' },
      { id: 'gcp', name: 'Google Cloud', logo: '🔶', type: 'link', url: 'https://console.cloud.google.com/', description: 'GCP Console' }
    ]
  },
  {
    id: 'tech-basics',
    label: 'Tech Basics',
    icon: '🛠️',
    techs: [
      { id: 'sql', name: 'SQL', logo: '🗄️', type: 'playground', lang: 'sql', description: 'Run SQL in browser' },
      { id: 'git', name: 'Git', logo: '📂', type: 'link', url: 'https://learngitbranching.js.org/', description: 'Learn Git Branching (external)' },
      { id: 'linux', name: 'Linux', logo: '🐧', type: 'link', url: 'https://www.katacoda.com/courses/linux', description: 'Linux basics (Katacoda)' },
      { id: 'vscode', name: 'VS Code', logo: '📝', type: 'link', url: 'https://code.visualstudio.com/docs', description: 'VS Code docs' }
    ]
  },
  {
    id: 'dev-labs',
    label: 'Dev Labs',
    icon: '🌐',
    techs: [
      { id: 'javascript', name: 'JavaScript', logo: '🟨', type: 'playground', lang: 'javascript', description: 'JS in browser' },
      { id: 'react', name: 'React', logo: '⚛️', type: 'link', url: 'https://codesandbox.io/s/react-new', description: 'React Sandbox (CodeSandbox)' },
      { id: 'vue', name: 'Vue.js', logo: '💚', type: 'link', url: 'https://play.vuejs.org/', description: 'Vue Playground' },
      { id: 'node', name: 'Node.js', logo: '🟩', type: 'playground', lang: 'javascript', description: 'Node-style JS' }
    ]
  },
  {
    id: 'code-labs',
    label: 'Code Labs',
    icon: '💻',
    techs: [
      { id: 'java', name: 'Java', logo: '☕', type: 'playground', lang: 'java', description: 'Java in browser' },
      { id: 'python', name: 'Python', logo: '🐍', type: 'playground', lang: 'python', description: 'Python in browser' },
      { id: 'bash', name: 'Bash', logo: '⌨️', type: 'link', url: 'https://www.jdoodle.com/execute-bash-online', description: 'Bash online (external)' }
    ]
  }
];

export function getLabByTech(techId) {
  for (const cat of LABS_CATEGORIES) {
    const t = cat.techs.find((x) => x.id === techId);
    if (t) return { ...t, category: cat.label };
  }
  return null;
}
