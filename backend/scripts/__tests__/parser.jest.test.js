/**
 * Jest tests for parser (extends parser.test.js coverage).
 */
const { parseMarkdown, htmlToMarkdown, toCurriculumEntry } = require('../parser');

describe('parser', () => {
  describe('htmlToMarkdown - tables', () => {
    test('converts HTML table to fenced markdown', () => {
      const html = '<table><tr><th>A</th><th>B</th></tr><tr><td>1</td><td>2</td></tr></table>';
      const md = htmlToMarkdown(html);
      expect(md).toContain('```table');
      expect(md).toContain('A | B');
      expect(md).toContain('1 | 2');
    });
  });
  describe('parseMarkdown - new curriculum fields', () => {
    test('parses Scenario', () => {
      const md = `# Day 1: Java
## Lesson: Intro
**Scenario:** Sarah needs to build a REST API for her team.
**Description:** Learn REST.`;
      const out = parseMarkdown(md, 'test.md');
      expect(out.lessons[0].scenario).toContain('Sarah needs');
    });

    test('parses Estimated time', () => {
      const md = `# Day 1
## Lesson: Setup
**Estimated time:** 20
**Description:** x`;
      const out = parseMarkdown(md, 'test.md');
      expect(out.lessons[0].estimatedMinutes).toBe(20);
    });

    test('parses Progressive levels', () => {
      const md = `# Day 1
## Lesson: API
**Progressive levels:**
- Level 1: Basic
- Level 2: Real-world
- Level 3: Edge cases
**Description:** x`;
      const out = parseMarkdown(md, 'test.md');
      expect(out.lessons[0].progressiveLevels).toHaveLength(3);
      expect(out.lessons[0].progressiveLevels[0]).toContain('Basic');
    });

    test('parses Industry context', () => {
      const md = `# Day 1
## Lesson: Spring
**Industry context:** Spring is used at Netflix, Amazon.
**Description:** x`;
      const out = parseMarkdown(md, 'test.md');
      expect(out.lessons[0].industryContext).toContain('Netflix');
    });

    test('parses Can you explain', () => {
      const md = `# Day 1
## Lesson: JWT
**Can you explain:** Can you explain JWT auth in 2 minutes?
**Description:** x`;
      const out = parseMarkdown(md, 'test.md');
      expect(out.lessons[0].canYouExplain).toContain('2 minutes');
    });

    test('parses Related lessons', () => {
      const md = `# Day 1
## Lesson: Security
**Related lessons:** 4-2, 5-1
**Description:** x`;
      const out = parseMarkdown(md, 'test.md');
      expect(out.lessons[0].relatedLessons).toEqual(['4-2', '5-1']);
    });

    test('parses Starter code and Solution', () => {
      const md = `# Day 1
## Lesson: Ex
**Starter code:**
\`\`\`java
// TODO
\`\`\`
**Solution:**
\`\`\`java
// done
\`\`\`
**Description:** x`;
      const out = parseMarkdown(md, 'test.md');
      expect(out.lessons[0].exerciseDetail.starterCode).toContain('TODO');
      expect(out.lessons[0].exerciseDetail.solutionCode).toContain('done');
    });

    test('parses Whiteboard and Table from fenced blocks', () => {
      const md = `# Day 1
## Lesson: Java Flow
**Whiteboard diagram:**
\`\`\`
  Source → javac → bytecode → JVM
\`\`\`
**Table:**
\`\`\`table
| Key   | Value |
| ---   | ---   |
| Type  | Reference |
\`\`\`
**Description:** x`;
      const out = parseMarkdown(md, 'test.md');
      expect(out.lessons[0].whiteboardDiagram).toContain('javac');
      expect(out.lessons[0].tableContent).toHaveLength(1);
      expect(out.lessons[0].tableContent[0]).toContain('| Key   | Value |');
    });

    test('parses Pitfalls', () => {
      const md = `# Day 1
## Lesson: X
**Pitfalls to avoid:**
- Forgetting CORS
- Hardcoding URLs
**Description:** x`;
      const out = parseMarkdown(md, 'test.md');
      expect(out.lessons[0].pitfalls).toHaveLength(2);
      expect(out.lessons[0].pitfalls[0]).toContain('CORS');
    });
  });

  describe('toCurriculumEntry', () => {
    test('includes new fields in output', () => {
      const parsed = {
        dayTitle: 'Day 1',
        technology: 'Java',
        lessons: [{
          title: 'Intro',
          scenario: 'Sarah builds API',
          estimatedMinutes: 25,
          progressiveLevels: ['L1', 'L2'],
          industryContext: 'Netflix uses Spring',
          canYouExplain: 'Explain in 2 min',
          relatedLessons: ['4-2'],
          extensionPath: 'OAuth2',
          peerTeachingPrompt: 'Teach someone'
        }]
      };
      const entry = toCurriculumEntry(parsed, 100, 1);
      expect(entry.lessons[0].scenario).toBe('Sarah builds API');
      expect(entry.lessons[0].estimatedMinutes).toBe(25);
      expect(entry.lessons[0].progressiveLevels).toEqual(['L1', 'L2']);
      expect(entry.lessons[0].industryContext).toBe('Netflix uses Spring');
      expect(entry.lessons[0].canYouExplain).toBe('Explain in 2 min');
      expect(entry.lessons[0].relatedLessons).toEqual(['4-2']);
      expect(entry.lessons[0].extensionPath).toBe('OAuth2');
      expect(entry.lessons[0].peerTeachingPrompt).toBe('Teach someone');
    });
  });
});
