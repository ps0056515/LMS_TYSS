/**
 * Content parser for .md and .docx (via mammoth -> HTML -> markdown).
 * Exported for unit testing.
 */

function parseMarkdown(content, sourceFile) {
  const lines = content.split(/\r?\n/);
  const allDays = [];
  let result = {
    sourceFile: sourceFile || '',
    dayTitle: '',
    technology: '',
    lessons: [],
    _raw: { codeExamples: [] }
  };

  let currentSection = null;
  let currentCode = [];
  let inCodeBlock = false;
  let codeLang = '';
  let lastDayTitle = '';
  let nextCodeBlockIsWhiteboard = false;

  const finalizeDay = () => {
    if (result.lessons.length || result.dayTitle) {
      if (result._raw.codeExamples?.length && result.lessons.length) {
        result.lessons[result.lessons.length - 1].codeExamples = result._raw.codeExamples.map((ce) => ({
          title: `Code (${ce.lang})`,
          code: ce.code,
          expectedOutput: null
        }));
      }
      result._raw = undefined;
      allDays.push({ ...result, lessons: [...result.lessons] });
    }
    result = {
      sourceFile: sourceFile || '',
      dayTitle: '',
      technology: lastDayTitle ? result.technology : '',
      lessons: [],
      _raw: { codeExamples: [] }
    };
  };

  const flushCode = () => {
    if (currentCode.length) {
      const code = currentCode.join('\n').trim();
      const les = result.lessons.length ? result.lessons[result.lessons.length - 1] : null;
      if (nextCodeBlockIsWhiteboard && les) {
        les.whiteboardDiagram = code;
        nextCodeBlockIsWhiteboard = false;
      } else {
        result._raw.codeExamples.push({ lang: codeLang || 'text', code });
      }
      currentCode = [];
      codeLang = '';
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (inCodeBlock) {
      if (line.startsWith('```')) {
        flushCode();
        inCodeBlock = false;
      } else {
        currentCode.push(line);
      }
      continue;
    }

    if (line.startsWith('```')) {
      const match = line.match(/^```(\w*)/);
      codeLang = match && match[1] ? match[1] : 'text';
      inCodeBlock = true;
      continue;
    }

    const h1 = line.match(/^#\s+(.+)/);
    const h2 = line.match(/^##\s+(.+)/);
    const boldLabel = line.match(/^\*\*(.+?):\*\*\s*(.*)/);
    const listItem = line.match(/^-\s+(.+)/);
    const hr = /^---+$/.test(line.trim());

    if (h1) {
      flushCode();
      const title = h1[1].trim();
      if (result.lessons.length || result.dayTitle) {
        finalizeDay();
      }
      result.dayTitle = title;
      lastDayTitle = title;
      const techMatch = title.match(/Day\s*\d*:?\s*\[?([^\-\]]+)/i);
      result.technology = techMatch && techMatch[1] ? techMatch[1].trim() : '';
      currentSection = null;
    } else if (h2) {
      flushCode();
      const title = h2[1].replace(/^Lesson:\s*/i, '').trim();
      if (result._raw.codeExamples.length && result.lessons.length) {
        result.lessons[result.lessons.length - 1].codeExamples = result._raw.codeExamples.map((ce) => ({
          title: `Code (${ce.lang})`,
          code: ce.code,
          expectedOutput: null
        }));
        result._raw.codeExamples = [];
      }
      result.lessons.push({
        title,
        description: '',
        duration: '15 min',
        difficulty: 'beginner',
        keyPoints: [],
        summary: '',
        pitfalls: [],
        codeExamples: [],
        exercise: '',
        resources: [],
        videoUrl: null,
        quiz: [],
        whiteboardDiagram: null
      });
      currentSection = null;
    } else if (boldLabel) {
      const label = boldLabel[1].trim();
      const value = boldLabel[2].trim();
      const low = label.toLowerCase();
      const les = result.lessons.length ? result.lessons[result.lessons.length - 1] : null;
      if (les) {
        if (low.startsWith('duration')) les.duration = value || '15 min';
        else if (low.startsWith('difficulty')) les.difficulty = value || 'beginner';
        else if (low.startsWith('description')) {
          les.description = value;
          currentSection = 'description';
        } else if (low.startsWith('summary')) {
          les.summary = value;
          currentSection = value ? null : 'summary';
        } else if (low.startsWith('exercise')) {
          les.exercise = value;
          currentSection = value ? null : 'exercise';
        } else if (low.startsWith('video')) {
          const url = value.trim();
          if (url && (url.startsWith('http') || url.startsWith('//'))) les.videoUrl = url;
          currentSection = null;
        } else if (low.includes('whiteboard')) {
          nextCodeBlockIsWhiteboard = true;
          if (value) {
            les.whiteboardDiagram = les.whiteboardDiagram ? les.whiteboardDiagram + '\n' + value : value;
          }
          currentSection = 'whiteboard';
        } else if (low.startsWith('quiz')) {
          currentSection = 'quiz';
        } else currentSection = low;
      }
    } else if (listItem) {
      const text = listItem[1].trim();
      const sec = (currentSection || '').toLowerCase();
      const les = result.lessons.length ? result.lessons[result.lessons.length - 1] : null;
      if (les) {
        if (sec.includes('key point')) les.keyPoints.push(text);
        else if (sec.includes('pitfall')) les.pitfalls.push(text);
        else if (sec.includes('resource')) les.resources.push({ title: text, url: text.startsWith('http') ? text : '' });
        else if (sec === 'quiz') {
          const match = text.match(/^Q:\s*(.+?)\s*\|\s*(.+)/i);
          if (match) {
            const question = match[1].trim();
            const parts = match[2].trim().split(/\s*\|\s*/);
            const options = parts.map((o) => o.replace(/\*$/, '').trim());
            const correctIdx = parts.findIndex((p) => p.trim().endsWith('*'));
            les.quiz = les.quiz || [];
            les.quiz.push({ q: question, options, correct: correctIdx >= 0 ? correctIdx : 0 });
          }
        }
      }
    } else if (hr) {
      currentSection = null;
    } else if (line.trim() && currentSection && !boldLabel) {
      const sec = (currentSection || '').toLowerCase();
      const les = result.lessons.length ? result.lessons[result.lessons.length - 1] : null;
      if (les) {
        if (sec === 'description' || sec.startsWith('description'))
          les.description = (les.description ? les.description + ' ' : '') + line.trim();
        else if (sec === 'whiteboard')
          les.whiteboardDiagram = (les.whiteboardDiagram ? les.whiteboardDiagram + '\n' : '') + line;
        else if (sec === 'summary') {
          les.summary = (les.summary ? les.summary + ' ' : '') + line.trim();
          currentSection = null;
        } else if (sec === 'exercise') {
          les.exercise = (les.exercise ? les.exercise + ' ' : '') + line.trim();
          currentSection = null;
        }
      }
    }
  }

  flushCode();
  finalizeDay();

  return allDays.length === 1 ? allDays[0] : allDays;
}

function htmlToMarkdown(html) {
  if (!html || typeof html !== 'string') return '';
  return html
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, (_, c) => '# ' + stripTags(c).trim() + '\n')
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, (_, c) => '## ' + stripTags(c).trim() + '\n')
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, (_, c) => '### ' + stripTags(c).trim() + '\n')
    .replace(/<strong[^>]*>([\s\S]*?)<\/strong>/gi, '**$1**')
    .replace(/<b[^>]*>([\s\S]*?)<\/b>/gi, '**$1**')
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, c) => '- ' + stripTags(c).trim() + '\n')
    .replace(/<ul[^>]*>/gi, '\n')
    .replace(/<\/ul>/gi, '\n')
    .replace(/<ol[^>]*>/gi, '\n')
    .replace(/<\/ol>/gi, '\n')
    .replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, (_, c) => stripTags(c).trim() + '\n')
    .replace(/<pre[^>]*><code[^>]*>([\s\S]*?)<\/code><\/pre>/gi, '```\n$1\n```\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function stripTags(s) {
  return String(s || '').replace(/<[^>]+>/g, '');
}

function toCurriculumEntry(parsed, dayNum, weekNum) {
  const lessons = (parsed.lessons || []).map((les, idx) => ({
    id: `${dayNum}-${idx + 1}`,
    title: les.title,
    duration: les.duration || '15 min',
    type: 'tutorial',
    difficulty: (les.difficulty || 'beginner').toLowerCase(),
    description: les.description || les.title,
    descriptionLong: les.description || les.title,
    prerequisites: [],
    keyPoints: les.keyPoints || [],
    summary: les.summary || '',
    pitfalls: les.pitfalls || [],
    codeExamples: les.codeExamples || [],
    exercise: les.exercise || '',
    exerciseDetail: { difficulty: les.difficulty || 'beginner', hints: [] },
    resources: les.resources || [],
    interviewQuestions: [],
    videoUrl: les.videoUrl || null,
    quiz: les.quiz || [],
    whiteboardDiagram: les.whiteboardDiagram || null
  }));

  return {
    day: dayNum,
    week: weekNum,
    title: parsed.dayTitle || `Day ${dayNum}`,
    technology: parsed.technology,
    sourceFile: parsed.sourceFile,
    lessons
  };
}

module.exports = { parseMarkdown, htmlToMarkdown, toCurriculumEntry };
