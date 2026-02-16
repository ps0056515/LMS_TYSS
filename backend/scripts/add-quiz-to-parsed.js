#!/usr/bin/env node
/**
 * Add quiz questions to all lessons in parsed-curriculum.json that don't have quiz.
 */
const fs = require('fs');
const path = require('path');
const jsonPath = path.join(__dirname, '..', '..', 'content-inbox', 'output', 'parsed-curriculum.json');

function getDefaultQuiz(title, tech) {
  const generic = [
    { q: 'What is the main benefit of this approach?', options: ['Simplicity', 'Performance', 'Scalability', 'Security'], correct: 0 },
    { q: 'Which best practice applies here?', options: ['Keep it simple', 'Optimize early', 'Document later', 'Skip testing'], correct: 0 },
    { q: 'What should you avoid?', options: ['Over-engineering', 'Clear naming', 'Modular design', 'Error handling'], correct: 0 },
    { q: 'When would you use this?', options: ['Production workloads', 'Never', 'Only for demos', 'Legacy systems'], correct: 0 },
    { q: 'How do you verify it works?', options: ['Test it', 'Hope', 'Ship and see', 'Ask someone'], correct: 0 },
    { q: 'What is a common pitfall?', options: ['Ignoring edge cases', 'Using best practices', 'Reading docs', 'Writing tests'], correct: 0 }
  ];
  const byTech = {
    'AI': [
      { q: 'What does RAG stand for?', options: ['Retrieval Augmented Generation', 'Random Answer Generator', 'Response Aggregation Gateway', 'Real-time AI Gateway'], correct: 0 },
      { q: 'LLM stands for?', options: ['Large Language Model', 'Low Latency Module', 'Local Logic Manager', 'Linear Learning Method'], correct: 0 },
      { q: 'What improves prompt quality?', options: ['Few-shot examples', 'Longer prompts only', 'Fewer instructions', 'Random text'], correct: 0 },
      { q: 'Vector databases are used for?', options: ['Semantic search', 'Transactions', 'Caching', 'File storage'], correct: 0 },
      { q: 'Temperature in LLMs controls?', options: ['Output randomness', 'Speed', 'Memory', 'Cost'], correct: 0 }
    ],
    'Cloud': [
      { q: 'What is an Availability Zone?', options: ['Isolated datacenter in a region', 'A cloud provider', 'A network', 'A service'], correct: 0 },
      { q: 'Lambda is?', options: ['Serverless compute', 'A database', 'A CDN', 'A VPN'], correct: 0 },
      { q: 'EC2 provides?', options: ['Virtual servers', 'Object storage', 'DNS', 'Email'], correct: 0 },
      { q: 'S3 is used for?', options: ['Object storage', 'Compute', 'Databases', 'Networking'], correct: 0 },
      { q: 'IAM manages?', options: ['Access control', 'Billing', 'Regions', 'Support'], correct: 0 }
    ],
    'DevOps': [
      { q: 'Docker containers share?', options: ['Host kernel', 'Disk space only', 'Nothing', 'Memory only'], correct: 0 },
      { q: 'Kubernetes smallest deployable unit is?', options: ['Pod', 'Container', 'Node', 'Cluster'], correct: 0 },
      { q: 'CI/CD stands for?', options: ['Continuous Integration/Deployment', 'Cloud Infrastructure/Data', 'Code Integration/Design', 'Central Index/Config'], correct: 0 },
      { q: 'Terraform is used for?', options: ['Infrastructure as Code', 'Container orchestration', 'CI pipelines', 'Monitoring'], correct: 0 },
      { q: 'A Deployment in K8s manages?', options: ['Pod replicas', 'Nodes', 'Clusters', 'Volumes'], correct: 0 }
    ],
    'Frontend': [
      { q: 'React uses?', options: ['Components', 'Templates only', 'jQuery', 'Vanilla JS only'], correct: 0 },
      { q: 'Props in React flow?', options: ['Parent to child', 'Child to parent', 'Both ways', 'Nowhere'], correct: 0 },
      { q: 'The DOM is?', options: ['Tree structure of HTML', 'A database', 'A server', 'A language'], correct: 0 },
      { q: 'useState returns?', options: ['[value, setter]', 'Just value', 'Just setter', 'Component'], correct: 0 },
      { q: 'TypeScript adds?', options: ['Static types', 'Speed only', 'Smaller bundles', 'No benefits'], correct: 0 }
    ],
    'Python': [
      { q: 'FastAPI is?', options: ['Async web framework', 'A database', 'A frontend lib', 'A CMS'], correct: 0 },
      { q: 'Django follows?', options: ['MVC/MTV pattern', 'No pattern', 'Microservices', 'Monolith only'], correct: 0 },
      { q: 'Pydantic is for?', options: ['Data validation', 'Database ORM', 'Testing', 'Deployment'], correct: 0 },
      { q: 'In Python, a = b for a list means?', options: ['Both reference same object', 'Copy is made', 'Error', 'Nothing'], correct: 0 },
      { q: 'async def is used for?', options: ['I/O-bound operations', 'CPU-bound only', 'Nothing', 'Sync code'], correct: 0 }
    ],
    'UX': [
      { q: 'Design tokens define?', options: ['Colors, spacing, typography', 'Components only', 'Pages', 'Nothing'], correct: 0 },
      { q: 'WCAG addresses?', options: ['Accessibility', 'Performance', 'Security', 'SEO only'], correct: 0 },
      { q: 'A design system includes?', options: ['Tokens, components, patterns', 'Just colors', 'Just code', 'Nothing'], correct: 0 },
      { q: 'Semantic HTML helps?', options: ['Screen readers and SEO', 'Nothing', 'Speed only', 'Design only'], correct: 0 },
      { q: 'Wireframing establishes?', options: ['Structure before polish', 'Final design', 'Code', 'Brand'], correct: 0 }
    ],
    'Java': [
      { q: 'JPA maps?', options: ['Classes to tables', 'Tables to URLs', 'APIs to DB', 'Nothing'], correct: 0 },
      { q: 'REST is?', options: ['Architectural style for APIs', 'A protocol', 'A database', 'A language'], correct: 0 },
      { q: 'Microservices communicate via?', options: ['APIs/HTTP', 'Shared DB only', 'Files', 'Nothing'], correct: 0 },
      { q: 'JUnit is for?', options: ['Unit testing', 'Deployment', 'Security', 'ORM'], correct: 0 }
    ]
  };
  const techKey = (tech || '').toLowerCase();
  for (const [k, v] of Object.entries(byTech)) {
    if (techKey.includes(k.toLowerCase())) return v;
  }
  return generic;
}

const json = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
let added = 0;
json.forEach((day) => {
  const tech = day.technology || day.title || '';
  (day.lessons || []).forEach((les) => {
    if (les.quiz && les.quiz.length > 0) return;
    les.quiz = getDefaultQuiz(les.title, tech);
    added++;
  });
});
fs.writeFileSync(jsonPath, JSON.stringify(json, null, 2), 'utf8');
console.log('Added quiz to', added, 'lessons in parsed curriculum');
