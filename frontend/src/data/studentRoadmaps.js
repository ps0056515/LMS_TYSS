/**
 * Student Roadmaps - Learning path stages for each technology
 * Flowchart-style: Basics → Advanced (aligned with the Python roadmap format)
 */
export const STUDENT_ROADMAPS = {
  'Java Full Stack': {
    icon: '☕',
    color: '#ed8b00',
    stages: [
      { title: 'Basics', topics: ['JDK & IDE Setup', 'Variables & Types', 'Control Flow', 'Arrays & Strings'] },
      { title: 'Advanced', topics: ['Collections (List, Map, Set)', 'Exceptions', 'Generics', 'Streams & Lambdas'] },
      { title: 'OOPs', topics: ['Classes & Objects', 'Inheritance & Polymorphism', 'Interfaces', 'Encapsulation'] },
      { title: 'DSA', topics: ['Arrays & Linked Lists', 'Stacks, Queues', 'Hash Tables', 'Sorting & Searching'] },
      { title: 'Build Tools', topics: ['Maven', 'Gradle', 'Project Structure'] },
      { title: 'Web & Backend', topics: ['Spring Boot', 'REST APIs', 'JPA/Hibernate', 'MySQL'] },
      { title: 'Testing', topics: ['JUnit', 'Mockito', 'Integration Tests'] }
    ]
  },
  'Python Full Stack': {
    icon: '🐍',
    color: '#3776ab',
    stages: [
      { title: 'Basics', topics: ['Variables & Types', 'Strings, Lists, Dicts', 'Control Flow', 'Functions'] },
      { title: 'Advanced', topics: ['List Comprehensions', 'Regex', 'Decorators', 'Context Managers'] },
      { title: 'OOPs', topics: ['Classes', 'Inheritance', 'Dunder Methods'] },
      { title: 'DSA', topics: ['Arrays & Linked Lists', 'Stacks, Queues', 'Hash Tables', 'Recursion'] },
      { title: 'Package Managers', topics: ['PyPI', 'pip', 'conda', 'venv'] },
      { title: 'Web Frameworks', topics: ['Django', 'Flask', 'FastAPI'] },
      { title: 'Data Science & ML', topics: ['NumPy', 'pandas', 'matplotlib', 'Scikit-learn', 'TensorFlow', 'PyTorch'] },
      { title: 'Automation', topics: ['File Manipulation', 'Web Scraping', 'GUI Automation'] },
      { title: 'Testing', topics: ['unittest', 'pytest', 'TDD', 'Selenium'] }
    ]
  },
  'Frontend Technologies': {
    icon: '⚛️',
    color: '#61dafb',
    stages: [
      { title: 'Basics', topics: ['HTML5', 'CSS3', 'Responsive Design', 'Flexbox & Grid'] },
      { title: 'JavaScript', topics: ['Variables & Types', 'DOM Manipulation', 'Events', 'Async/Await'] },
      { title: 'Frameworks', topics: ['React', 'Vue', 'Angular'] },
      { title: 'State & Data', topics: ['State Management', 'Redux/Zustand', 'API Calls'] },
      { title: 'Build & Tooling', topics: ['npm/yarn', 'Vite', 'Webpack', 'TypeScript'] },
      { title: 'Testing', topics: ['Jest', 'React Testing Library', 'E2E (Cypress)'] }
    ]
  },
  'DevOps': {
    icon: '⚙️',
    color: '#0db7ed',
    stages: [
      { title: 'Foundations', topics: ['Linux Basics', 'Shell Scripting', 'Git', 'Networking'] },
      { title: 'Containers', topics: ['Docker', 'Images & Containers', 'Docker Compose'] },
      { title: 'Orchestration', topics: ['Kubernetes', 'Pods & Services', 'Helm'] },
      { title: 'CI/CD', topics: ['Jenkins', 'GitHub Actions', 'GitLab CI'] },
      { title: 'IaC', topics: ['Terraform', 'Ansible', 'CloudFormation'] },
      { title: 'Monitoring', topics: ['Prometheus', 'Grafana', 'Logging'] }
    ]
  },
  'Cloud': {
    icon: '☁️',
    color: '#ff9900',
    stages: [
      { title: 'Fundamentals', topics: ['Cloud Concepts', 'IaaS, PaaS, SaaS', 'Regions & AZs'] },
      { title: 'Compute', topics: ['EC2 / VMs', 'Lambda / Serverless', 'Containers'] },
      { title: 'Storage', topics: ['S3 / Blob', 'EBS / Disks', 'Databases'] },
      { title: 'Networking', topics: ['VPC', 'Load Balancers', 'CDN'] },
      { title: 'Providers', topics: ['AWS', 'Azure', 'GCP'] }
    ]
  },
  'AI - Data': {
    icon: '🧠',
    color: '#ff6f00',
    stages: [
      { title: 'Python & Math', topics: ['NumPy', 'pandas', 'Linear Algebra', 'Statistics'] },
      { title: 'Data Viz', topics: ['matplotlib', 'seaborn', 'Plotly'] },
      { title: 'ML Basics', topics: ['Scikit-learn', 'Supervised/Unsupervised', 'Model Evaluation'] },
      { title: 'Deep Learning', topics: ['TensorFlow', 'PyTorch', 'Neural Networks'] },
      { title: 'Production', topics: ['Model Deployment', 'MLOps', 'Feature Stores'] }
    ]
  },
  'AWS Cloud Practitioner': {
    icon: '☁️',
    color: '#ff9900',
    stages: [
      { title: 'Cloud Concepts', topics: ['What is Cloud', 'Deployment Models'] },
      { title: 'Infrastructure', topics: ['Regions & AZs', 'Edge Locations'] },
      { title: 'Core Services', topics: ['EC2', 'S3', 'RDS', 'Lambda'] },
      { title: 'Security & Billing', topics: ['IAM', 'Shared Responsibility', 'Cost Tools'] }
    ]
  },
  'Cybersecurity Fundamentals': {
    icon: '🔐',
    color: '#dc2626',
    stages: [
      { title: 'Basics', topics: ['CIA Triad', 'Threats & Attacks'] },
      { title: 'Cryptography', topics: ['Encryption', 'Hashing', 'TLS'] },
      { title: 'Secure Coding', topics: ['OWASP Top 10', 'Input Validation'] }
    ]
  },
  'UX Design': {
    icon: '🎨',
    color: '#7c4dff',
    stages: [
      { title: 'Research', topics: ['User Interviews', 'Surveys', 'Competitive Analysis'] },
      { title: 'Ideation', topics: ['Personas', 'User Stories', 'Journey Maps'] },
      { title: 'Wireframes', topics: ['Low-Fi Sketches', 'Information Architecture'] },
      { title: 'Prototyping', topics: ['Figma', 'Adobe XD', 'Interactive Prototypes'] },
      { title: 'Testing', topics: ['Usability Testing', 'A/B Testing', 'Accessibility'] },
      { title: 'Handoff', topics: ['Design Systems', 'Developer Handoff'] }
    ]
  },
  'Core Curriculum': {
    icon: '📚',
    color: '#4caf50',
    stages: [
      { title: 'Basics', topics: ['Programming Concepts', 'Variables', 'Control Flow'] },
      { title: 'Structures', topics: ['Data Structures', 'Algorithms', 'Problem Solving'] },
      { title: 'Tools', topics: ['Git', 'IDE', 'Debugging'] },
      { title: 'Best Practices', topics: ['Clean Code', 'Documentation', 'Version Control'] }
    ]
  }
};
