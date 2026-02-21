/**
 * Maps curriculum technology / topic to relevant cheat sheet IDs.
 * Used in lesson sidebar and practice.
 * Add new mappings as cheat sheets grow.
 */
const TECH_TO_CHEATSHEETS = {
  'Java': ['java-basics', 'java-oop', 'java-collections', 'java-streams', 'java-exceptions', 'java-generics'],
  'Java - JDBC': ['java-jdbc-spring'],
  'Java - Spring': ['java-spring-ioc', 'java-jpa-hibernate', 'java-spring-boot', 'java-rest-api'],
  'Java Full Stack': ['java-basics', 'java-spring-ioc', 'java-rest-api', 'java-jpa-hibernate', 'java-spring-boot'],
  'Python': ['python-basics', 'python-collections', 'python-oop', 'python-decorators'],
  'Python Full Stack': ['python-basics', 'python-flask', 'python-django', 'python-fastapi', 'python-sqlalchemy'],
  'SQL': ['sql-basics', 'sql-advanced', 'sql-transactions', 'sql-views-triggers'],
  'JavaScript': ['javascript-basics', 'javascript-async', 'javascript-es6', 'javascript-dom', 'javascript-closures'],
  'React': ['react-basics', 'react-hooks', 'react-props-state', 'react-context', 'react-router'],
  'TypeScript': ['typescript-basics', 'typescript-advanced'],
  'Frontend': ['javascript-basics', 'react-basics', 'typescript-basics'],
  'Frontend Technologies': ['javascript-basics', 'react-basics', 'typescript-basics'],
  'DSA': ['dsa-complexity', 'dsa-arrays-lists', 'dsa-stack-queue', 'dsa-trees', 'dsa-graphs', 'dsa-sorting', 'dsa-dp'],
  'AWS': ['aws-core', 'aws-compute', 'aws-networking', 'aws-iam-regions', 'aws-serverless'],
  'AWS Cloud Practitioner': ['aws-core', 'aws-iam-regions', 'aws-compute'],
  'Cloud': ['aws-core', 'aws-iam-regions', 'aws-networking'],
  'Git': ['git-commands', 'git-workflows'],
  'Linux': ['linux-basics', 'linux-networking', 'linux-system'],
  'DevOps': ['docker-basics', 'kubernetes-basics', 'cicd-github-actions'],
  'Security': ['security-cia-owasp', 'security-injection-xss', 'security-auth'],
  'Cybersecurity': ['security-cia-owasp', 'security-injection-xss', 'security-auth', 'security-https-crypto']
};

export function getCheatsheetsForLesson(technology, lessonTitle = '') {
  const tech = (technology || '').trim();
  const titles = lessonTitle.toLowerCase();
  const ids = new Set();

  for (const [key, sheets] of Object.entries(TECH_TO_CHEATSHEETS)) {
    if (tech.includes(key) || tech === key) {
      sheets.forEach((s) => ids.add(s));
    }
  }

  if (titles.includes('spring') || titles.includes('ioc') || titles.includes('di')) {
    ids.add('java-spring-ioc');
  }
  if (titles.includes('jpa') || titles.includes('hibernate')) {
    ids.add('java-jpa-hibernate');
  }
  if (titles.includes('rest') || titles.includes('api')) {
    ids.add('java-rest-api');
  }
  if (titles.includes('stream') || titles.includes('lambda')) {
    ids.add('java-streams');
  }
  if (titles.includes('flask')) ids.add('python-flask');
  if (titles.includes('django')) ids.add('python-django');
  if (titles.includes('fastapi')) ids.add('python-fastapi');
  if (titles.includes('react')) ids.add('react-basics');
  if (titles.includes('hook')) ids.add('react-hooks');
  if (titles.includes('docker')) ids.add('docker-basics');
  if (titles.includes('kubernetes') || titles.includes('k8s')) ids.add('kubernetes-basics');
  if (titles.includes('typescript')) ids.add('typescript-basics');

  return [...ids];
}
