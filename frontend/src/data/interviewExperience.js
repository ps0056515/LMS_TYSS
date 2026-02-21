/**
 * Experience levels for AI mock interviews.
 * Shapes question difficulty, depth, and expectations.
 */
export const INTERVIEW_EXPERIENCE_LEVELS = [
  {
    id: 'fresher',
    label: 'Fresher / Entry-level',
    subtitle: '0–1 year',
    icon: '🌱',
    description: 'Foundational concepts, basic syntax, and entry-level expectations.',
    questionFocus: 'Basic concepts, syntax, simple problem-solving, "tell me about" questions.',
    expectations: 'Clear communication, willingness to learn, basic technical knowledge.',
    duration: '~15 min',
  },
  {
    id: 'junior',
    label: 'Junior Developer',
    subtitle: '1–2 years',
    icon: '📗',
    description: 'Core skills, small project experience, code quality basics.',
    questionFocus: 'Core language/framework features, debugging, basic system design, behavioral.',
    expectations: 'Can explain past projects, debug with guidance, understand best practices.',
    duration: '~18 min',
  },
  {
    id: 'mid',
    label: 'Mid-level',
    subtitle: '2–5 years',
    icon: '📘',
    description: 'Independent ownership, deeper technical depth, design decisions.',
    questionFocus: 'Architecture, performance, scalability, trade-offs, leadership in projects.',
    expectations: 'Own features end-to-end, make informed trade-offs, mentor juniors.',
    duration: '~22 min',
  },
  {
    id: 'senior',
    label: 'Senior / Lead',
    subtitle: '5+ years',
    icon: '📕',
    description: 'System design, technical leadership, cross-team impact.',
    questionFocus: 'Complex system design, scalability, failure handling, team & process.',
    expectations: 'Drive architecture, influence org, handle ambiguity, set standards.',
    duration: '~25 min',
  },
];
