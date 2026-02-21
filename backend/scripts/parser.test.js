/**
 * Unit tests for content parser (Markdown, HTML->Markdown, curriculum entry).
 * Run: node scripts/parser.test.js
 */

const { parseMarkdown, htmlToMarkdown, toCurriculumEntry } = require('./parser');

function assert(cond, msg) {
  if (!cond) throw new Error(msg || 'Assertion failed');
}
function assertEqual(actual, expected, msg) {
  if (actual !== expected) throw new Error(`${msg || 'Expected'}: actual="${actual}" expected="${expected}"`);
}
function assertDeepIncludes(obj, subset, msg) {
  for (const k of Object.keys(subset)) {
    const a = obj[k];
    const b = subset[k];
    if (Array.isArray(b)) {
      if (!Array.isArray(a) || a.length < b.length) throw new Error(`${msg}: key=${k} expected array of ${b.length}`);
      for (let i = 0; i < b.length; i++) {
        if (typeof b[i] === 'object' && b[i] !== null) assertDeepIncludes(a[i], b[i], msg);
        else assertEqual(a[i], b[i], `${msg} [${k}][${i}]`);
      }
    } else if (typeof b === 'object' && b !== null) assertDeepIncludes(a, b, msg);
    else assertEqual(a, b, `${msg} [${k}]`);
  }
}

// ---------------------------------------------------------------------------
// parseMarkdown
// ---------------------------------------------------------------------------
function testParseMarkdownEmpty() {
  const out = parseMarkdown('', 'empty.md');
  assert(Array.isArray(out) && out.length === 0, 'empty returns empty array');
}
testParseMarkdownEmpty();

function testParseMarkdownDayAndLesson() {
  const md = `# Day 1: Java Basics

## Lesson: Intro to Java

**Duration:** 30 min
**Difficulty:** intermediate
**Description:** Learn Java basics.
`;
  const out = parseMarkdown(md, 'test.md');
  assert(out.dayTitle === 'Day 1: Java Basics', 'day title');
  assert(out.lessons.length === 1, 'one lesson');
  assert(out.lessons[0].title === 'Intro to Java', 'lesson title');
  assert(out.lessons[0].duration === '30 min', 'duration');
  assert(out.lessons[0].difficulty === 'intermediate', 'difficulty');
  assert((out.lessons[0].description || '').trim().startsWith('Learn Java basics.'), 'description');
}
testParseMarkdownDayAndLesson();

function testParseMarkdownKeyPoints() {
  const md = `# Day 1: Python

## Lesson: Variables

**Key points:**
- Variables store data
- Use snake_case
`;
  const out = parseMarkdown(md, 'test.md');
  assert(out.lessons.length === 1, 'one lesson');
  assert(out.lessons[0].keyPoints.length === 2, 'two key points');
  assert(out.lessons[0].keyPoints[0] === 'Variables store data', 'key point 1');
  assert(out.lessons[0].keyPoints[1] === 'Use snake_case', 'key point 2');
}
testParseMarkdownKeyPoints();

function testParseMarkdownVideo() {
  const md = `# Day 1

## Lesson: Setup

**Video:** https://youtube.com/watch?v=abc
`;
  const out = parseMarkdown(md, 'test.md');
  assert(out.lessons[0].videoUrl === 'https://youtube.com/watch?v=abc', 'video URL');
}
testParseMarkdownVideo();

function testParseMarkdownQuiz() {
  const md = `# Day 1

## Lesson: Quiz

**Quiz:**
- Q: What is 2+2? | 3 | 4* | 5
`;
  const out = parseMarkdown(md, 'test.md');
  assert(out.lessons[0].quiz.length === 1, 'one quiz');
  assert(out.lessons[0].quiz[0].q === 'What is 2+2?', 'question');
  assert(out.lessons[0].quiz[0].options.includes('4'), 'options');
  assert(out.lessons[0].quiz[0].correct === 1, 'correct index');
}
testParseMarkdownQuiz();

function testParseMarkdownLessonPrefix() {
  const md = `# Day 1

## Lesson: Hello World
`;
  const out = parseMarkdown(md, 'test.md');
  assert(out.lessons[0].title === 'Hello World', 'Lesson: prefix stripped');
}
testParseMarkdownLessonPrefix();

function testParseMarkdownMultipleDays() {
  const md = `# Day 1: Java

## Lesson: Intro

---

# Day 2: Advanced Java

## Lesson: OOP
`;
  const out = parseMarkdown(md, 'test.md');
  assert(Array.isArray(out), 'returns array for multi-day');
  assert(out.length === 2, 'two days');
  assert(out[0].dayTitle === 'Day 1: Java', 'day 1 title');
  assert(out[1].dayTitle === 'Day 2: Advanced Java', 'day 2 title');
}
testParseMarkdownMultipleDays();

// ---------------------------------------------------------------------------
// htmlToMarkdown
// ---------------------------------------------------------------------------
function testHtmlToMarkdownHeadings() {
  const html = '<h1>Day 1</h1><h2>Lesson Title</h2>';
  const md = htmlToMarkdown(html);
  assert(md.includes('# Day 1'), 'h1');
  assert(md.includes('## Lesson Title'), 'h2');
}
testHtmlToMarkdownHeadings();

function testHtmlToMarkdownBold() {
  const html = '<p><strong>Duration:</strong> 30 min</p>';
  const md = htmlToMarkdown(html);
  assert(md.includes('**Duration:**'), 'bold label');
}
testHtmlToMarkdownBold();

function testHtmlToMarkdownList() {
  const html = '<ul><li>Point one</li><li>Point two</li></ul>';
  const md = htmlToMarkdown(html);
  assert(md.includes('- Point one'), 'list item 1');
  assert(md.includes('- Point two'), 'list item 2');
}
testHtmlToMarkdownList();

function testHtmlToMarkdownNestedTags() {
  const html = '<h1><strong>Day 1</strong>: Java</h1>';
  const md = htmlToMarkdown(html);
  assert(md.includes('# '), 'h1 with nested strong stripped properly');
}
testHtmlToMarkdownNestedTags();

function testHtmlToMarkdownNullInput() {
  assertEqual(htmlToMarkdown(null), '', 'null returns empty');
  assertEqual(htmlToMarkdown(undefined), '', 'undefined returns empty');
}
testHtmlToMarkdownNullInput();

// ---------------------------------------------------------------------------
// toCurriculumEntry
// ---------------------------------------------------------------------------
function testToCurriculumEntry() {
  const parsed = {
    dayTitle: 'Day 1: Java',
    technology: 'Java',
    sourceFile: 'test.md',
    lessons: [
      { title: 'Intro', duration: '20 min', difficulty: 'beginner', keyPoints: ['a'] }
    ]
  };
  const entry = toCurriculumEntry(parsed, 1, 1);
  assert(entry.day === 1, 'day');
  assert(entry.week === 1, 'week');
  assert(entry.title === 'Day 1: Java', 'title');
  assert(entry.lessons.length === 1, 'lesson count');
  assert(entry.lessons[0].id === '1-1', 'lesson id');
}
testToCurriculumEntry();

function testRealWorldMultiLineDescription() {
  const md = `# Day 1: Java Full Stack - Microservices

## Lesson: Service Discovery

**Duration:** 60 min
**Difficulty:** advanced

**Description:**
Microservices require patterns for discovery and resilience.

**Key points:**
- Register services with Eureka
- Use API Gateway for routing

\`\`\`java
System.out.println("hello");
\`\`\`

**Exercise:**
Create two Spring Boot microservices.
`;
  const out = parseMarkdown(md, 'real.md');
  assert(out.lessons.length === 1, 'one lesson');
  assert(out.lessons[0].description.includes('Microservices require patterns'), 'multi-line description');
  assert(out.lessons[0].keyPoints.length === 2, 'key points');
  assert(out.lessons[0].codeExamples?.length === 1, 'code block');
  assert(out.lessons[0].exercise.includes('Create two'), 'exercise');
}
testRealWorldMultiLineDescription();

function testTrainerGuideFormat() {
  const md = `# Day 1: Java - REST Services

## Lesson: REST Basics

**Duration:** 45 min
**Description:** Learn REST fundamentals.
**Key points:**
- Stateless
- Resource-based

---

# Day 2: Java - SOAP

## Lesson: SOAP Basics

**Duration:** 40 min
**Description:** Learn SOAP.
`;
  const out = parseMarkdown(md, 'sample.md');
  assert(Array.isArray(out) && out.length === 2, 'two days from trainer guide format');
  assert(out[0].dayTitle === 'Day 1: Java - REST Services', 'day 1 title');
  assert(out[0].lessons[0].title === 'REST Basics', 'lesson title');
  assert(out[0].lessons[0].duration === '45 min', 'duration');
  assert(out[0].lessons[0].keyPoints.includes('Stateless'), 'key points');
  assert(out[1].dayTitle === 'Day 2: Java - SOAP', 'day 2 title');
}
testTrainerGuideFormat();

function testTermDefinitions() {
  const md = `# Day 1: React

## Lesson: Intro

**What is React:** A JavaScript library for UIs.
**Props:** Read-only data from parent.
`;
  const out = parseMarkdown(md, 'test.md');
  assert(out.lessons[0].termDefinitions?.length === 2, 'two term definitions');
  assert(out.lessons[0].termDefinitions[0].term === 'What is React', 'term 1');
  assert(out.lessons[0].termDefinitions[0].definition === 'A JavaScript library for UIs.', 'def 1');
}
testTermDefinitions();

function testMultipleWhiteboards() {
  const md = [
    '# Day 1',
    '',
    '## Lesson: Code',
    '',
    '**Whiteboard: Composition**',
    '```',
    'const App = () => <div>Hello</div>',
    '```',
    '',
    '**Whiteboard: Methods**',
    '```',
    'map, filter',
    '```'
  ].join('\n');
  const out = parseMarkdown(md, 'test.md');
  assert(out.lessons[0].whiteboardSections?.length === 2, 'two whiteboard sections');
  assert(out.lessons[0].whiteboardSections[0].title === 'Composition', 'wb1 title');
  assert(out.lessons[0].whiteboardSections[0].content.includes('App'), 'wb1 content');
  assert(out.lessons[0].whiteboardSections[1].title === 'Methods', 'wb2 title');
}
testMultipleWhiteboards();

console.log('All parser tests passed ✓');
