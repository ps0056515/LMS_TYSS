/**
 * Unit tests for LessonContent component.
 * Mocks Diagram, CodeBlock (mermaid), and async services.
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import LessonContent from '../LessonContent';

jest.mock('../Diagram', () => function MockDiagram() { return <div data-testid="diagram" />; });
jest.mock('../CodeBlock', () => function MockCodeBlock({ code }) { return <pre data-testid="codeblock">{code || ''}</pre>; });

const mockGetNotes = jest.fn().mockResolvedValue({});
const mockGetBookmarks = jest.fn().mockResolvedValue([]);
const mockLogEvent = jest.fn().mockResolvedValue(undefined);

jest.mock('../../services/progressService', () => ({
  getNotes: () => mockGetNotes(),
  getBookmarks: () => mockGetBookmarks(),
  saveNote: jest.fn().mockResolvedValue(),
  addBookmark: jest.fn().mockResolvedValue(),
  removeBookmark: jest.fn().mockResolvedValue()
}));

jest.mock('../../services/feedbackService', () => ({
  submitRating: jest.fn().mockResolvedValue(),
  logEvent: () => mockLogEvent()
}));

describe('LessonContent', () => {
  const defaultProps = {
    currentDay: 1,
    currentLesson: 0,
    lessonData: {
      id: '1-1',
      title: 'Test Lesson',
      description: 'Test description',
      keyPoints: ['Point 1', 'Point 2'],
      summary: 'Test summary',
      duration: '15 min',
      type: 'tutorial',
      exercise: 'Build something',
      quiz: [{ q: 'Q1?', options: ['A', 'B'], correct: 0 }]
    },
    curriculum: [{ day: 1, title: 'Day 1', lessons: [{ id: '1-1', title: 'Test Lesson' }] }],
    progress: {},
    onNavigate: () => {},
    onMarkComplete: () => {},
    onClearQuizScore: () => {}
  };

  beforeEach(() => {
    mockGetNotes.mockResolvedValue({});
    mockGetBookmarks.mockResolvedValue([]);
    mockLogEvent.mockResolvedValue(undefined);
  });

  test('renders lesson title', async () => {
    render(<LessonContent {...defaultProps} />);
    await screen.findByRole('heading', { level: 1 });
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Test Lesson');
  });

  test('renders key points', async () => {
    render(<LessonContent {...defaultProps} />);
    await screen.findByText('Point 1');
    expect(screen.getByText('Point 2')).toBeInTheDocument();
  });

  test('renders feedback prompt', async () => {
    render(<LessonContent {...defaultProps} />);
    await screen.findByText('Was this lesson helpful?');
  });

  test('returns null when lessonData is null', () => {
    const { container } = render(
      <LessonContent {...defaultProps} lessonData={null} />
    );
    expect(container.firstChild).toBeNull();
  });
});
