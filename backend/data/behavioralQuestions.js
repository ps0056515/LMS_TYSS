/**
 * Behavioral interview questions + STAR format guidance.
 * Used for interview prep and optional AI behavioral mock.
 */
module.exports = {
  starGuide: {
    title: 'STAR Method',
    description: 'Structure your answers for behavioral questions: Situation, Task, Action, Result.',
    sections: [
      { name: 'Situation', tip: 'Set the context. When? Where? What was the project/team?' },
      { name: 'Task', tip: 'Your responsibility. What was your role? What needed to be done?' },
      { name: 'Action', tip: 'What YOU did. Be specific. Use "I" not "we". Steps you took.' },
      { name: 'Result', tip: 'Outcome. Metrics if possible. What did you learn?' },
    ],
  },
  questions: [
    {
      id: 'bq1',
      category: 'Conflict',
      question: 'Tell me about a time you had a conflict with a coworker. How did you resolve it?',
      hints: ['Focus on collaboration, not blame.', 'Show you sought to understand their perspective.', 'End with a positive outcome.'],
    },
    {
      id: 'bq2',
      category: 'Failure',
      question: 'Describe a project that failed or didn’t go as planned. What did you learn?',
      hints: ['Be honest; don\'t deflect.', 'Emphasize the learning and what you\'d do differently.', 'Show resilience.'],
    },
    {
      id: 'bq3',
      category: 'Leadership',
      question: 'Tell me about a time you took the lead on a project or initiative.',
      hints: ['Highlight decision-making and ownership.', 'Mention how you motivated or aligned others.', 'Quantify impact if possible.'],
    },
    {
      id: 'bq4',
      category: 'Challenge',
      question: 'What’s the most challenging technical problem you’ve solved?',
      hints: ['Walk through your problem-solving process.', 'Show persistence and creativity.', 'Mention collaboration if relevant.'],
    },
    {
      id: 'bq5',
      category: 'Deadline',
      question: 'Describe a time you had to meet a tight deadline. How did you handle it?',
      hints: ['Prioritization and trade-offs.', 'Communication with stakeholders.', 'What you\'d do differently.'],
    },
    {
      id: 'bq6',
      category: 'Feedback',
      question: 'Tell me about a time you received critical feedback. How did you respond?',
      hints: ['Show receptiveness.', 'Give a concrete example of improvement.', 'Avoid defensiveness.'],
    },
    {
      id: 'bq7',
      category: 'Initiative',
      question: 'Describe a time you went above and beyond your assigned responsibilities.',
      hints: ['Ownership and proactivity.', 'Impact on team or product.', 'Self-driven improvement.'],
    },
    {
      id: 'bq8',
      category: 'Teamwork',
      question: 'Tell me about a successful team project. What was your role?',
      hints: ['Be specific about your contribution.', 'Highlight collaboration and communication.', 'Mention conflict resolution if any.'],
    },
  ],
};
