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
  let nextCodeBlockIsTable = false;
  let nextCodeBlockIsStarterCode = false;
  let nextCodeBlockIsSolutionCode = false;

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
        if (les.whiteboardSections?.length) {
          les.whiteboardSections[les.whiteboardSections.length - 1].content = (
            les.whiteboardSections[les.whiteboardSections.length - 1].content + '\n' + code
          ).trim();
        } else {
          les.whiteboardDiagram = code;
        }
        nextCodeBlockIsWhiteboard = false;
      } else if ((nextCodeBlockIsTable || codeLang === 'table') && les) {
        if (!les.tableContent) les.tableContent = [];
        les.tableContent.push(code);
        nextCodeBlockIsTable = false;
      } else if (nextCodeBlockIsStarterCode && les) {
        if (!les.exerciseDetail) les.exerciseDetail = { difficulty: 'beginner', hints: [] };
        les.exerciseDetail.starterCode = code;
        nextCodeBlockIsStarterCode = false;
      } else if (nextCodeBlockIsSolutionCode && les) {
        if (!les.exerciseDetail) les.exerciseDetail = { difficulty: 'beginner', hints: [] };
        les.exerciseDetail.solutionCode = code;
        nextCodeBlockIsSolutionCode = false;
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
    const h3 = line.match(/^###\s+(.+)/);
    let boldLabel = line.match(/^\*\*(.+?):\*\*\s*(.*)/);
    if (!boldLabel) {
      const alt = line.match(/^\*\*([^*]+)\*\*\s*$/);
      if (alt) boldLabel = [null, alt[1], ''];
    }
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
        whiteboardDiagram: null,
        whiteboardSections: [],
        tableContent: [],
        contentBlocks: [],
        termDefinitions: [],
        estimatedMinutes: null,
        scenario: '',
        progressiveLevels: [],
        industryContext: '',
        canYouExplain: '',
        relatedLessons: [],
        extensionPath: '',
        peerTeachingPrompt: '',
        recallPrompt: '',
        reviewCheckpoint: ''
      });
      currentSection = null;
    } else if (h3) {
      const les = result.lessons.length ? result.lessons[result.lessons.length - 1] : null;
      if (les) {
        if (!les.contentBlocks) les.contentBlocks = [];
        les.contentBlocks.push({ type: 'heading', level: 3, text: h3[1].trim() });
      }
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
        } else if (low.startsWith('estimated') || (low.includes('time') && !low.includes('duration'))) {
          const mins = parseInt(value, 10);
          if (!isNaN(mins)) les.estimatedMinutes = mins;
          currentSection = null;
        } else if (low.startsWith('scenario')) {
          les.scenario = value;
          currentSection = value ? null : 'scenario';
        } else if (low.includes('progressive') || low.includes('level')) {
          currentSection = 'progressiveLevels';
          if (!les.progressiveLevels) les.progressiveLevels = [];
        } else if (low.includes('industry') || low.includes('context')) {
          les.industryContext = value;
          currentSection = value ? null : 'industryContext';
        } else if (low.includes('can you explain')) {
          les.canYouExplain = value;
          currentSection = null;
        } else if (low.includes('related') && low.includes('lesson')) {
          les.relatedLessons = value ? value.split(/[\s,;]+/).filter(Boolean) : [];
          currentSection = null;
        } else if (low.includes('want more') || low.includes('extension')) {
          les.extensionPath = value;
          currentSection = null;
        } else if (low.includes('peer') || low.includes('teaching')) {
          les.peerTeachingPrompt = value;
          currentSection = null;
        } else if (low.includes('recall') || low.includes('remember')) {
          les.recallPrompt = value;
          currentSection = value ? null : 'recallPrompt';
        } else if (low.includes('review') && low.includes('checkpoint')) {
          les.reviewCheckpoint = value;
          currentSection = null;
        } else if (low.startsWith('video')) {
          const url = value.trim();
          if (url && (url.startsWith('http') || url.startsWith('//'))) les.videoUrl = url;
          currentSection = null;
        } else if (low.includes('whiteboard')) {
          nextCodeBlockIsWhiteboard = true;
          const wbTitle = (value || label.replace(/^whiteboard\s*:\s*/i, '')).trim() || 'Whiteboard';
          if (!les.whiteboardSections) les.whiteboardSections = [];
          les.whiteboardSections.push({ title: wbTitle, content: '' });
          currentSection = 'whiteboard';
        } else if (low.startsWith('table')) {
          nextCodeBlockIsTable = true;
          currentSection = 'table';
        } else if (low.startsWith('quiz')) {
          currentSection = 'quiz';
        } else if (low.includes('starter') && low.includes('code')) {
          nextCodeBlockIsStarterCode = true;
          currentSection = null;
        } else if (low.startsWith('solution')) {
          nextCodeBlockIsSolutionCode = true;
          currentSection = null;
        } else if (low.startsWith('hint')) {
          currentSection = 'hints';
          if (!les.exerciseDetail) les.exerciseDetail = { difficulty: les.difficulty || 'beginner', hints: [] };
          les.exerciseDetail.hints = les.exerciseDetail.hints || [];
        } else {
          currentSection = low;
          if (label && (value || low.length > 2)) {
            if (!les.termDefinitions) les.termDefinitions = [];
            les.termDefinitions.push({ term: label, definition: value || '' });
            if (!les.contentBlocks) les.contentBlocks = [];
            les.contentBlocks.push({ type: 'termDefinition', term: label, definition: value || '' });
          }
        }
      }
    } else if (listItem) {
      const text = listItem[1].trim();
      const sec = (currentSection || '').toLowerCase();
      const les = result.lessons.length ? result.lessons[result.lessons.length - 1] : null;
      if (les) {
        if (sec.includes('key point')) les.keyPoints.push(text);
        else if (sec.includes('pitfall')) les.pitfalls.push(text);
        else if (sec.includes('progressive') || sec.includes('level')) {
          les.progressiveLevels = les.progressiveLevels || [];
          les.progressiveLevels.push(text);
        }
        else if (sec === 'hints') {
          if (!les.exerciseDetail) les.exerciseDetail = { difficulty: 'beginner', hints: [] };
          les.exerciseDetail.hints = les.exerciseDetail.hints || [];
          les.exerciseDetail.hints.push(text);
        }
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
    } else if (line.trim() === '' && currentSection) {
      const sec = (currentSection || '').toLowerCase();
      const les = result.lessons.length ? result.lessons[result.lessons.length - 1] : null;
      if (les && (sec === 'description' || sec === 'scenario' || sec === 'summary' || sec === 'industrycontext')) {
        const field = sec === 'description' ? 'description' : sec === 'scenario' ? 'scenario' : sec === 'summary' ? 'summary' : 'industryContext';
        les[field] = (les[field] || '') + '\n\n';
      }
    } else if (line.trim() && currentSection && !boldLabel) {
      const sec = (currentSection || '').toLowerCase();
      const les = result.lessons.length ? result.lessons[result.lessons.length - 1] : null;
      if (les) {
        if (sec === 'description' || sec.startsWith('description'))
          les.description = (les.description ? les.description + ' ' : '') + line.trim();
        else if (sec === 'scenario')
          les.scenario = (les.scenario ? les.scenario + ' ' : '') + line.trim();
        else if (sec === 'industrycontext')
          les.industryContext = (les.industryContext ? les.industryContext + ' ' : '') + line.trim();
        else if (sec === 'recallprompt')
          les.recallPrompt = (les.recallPrompt ? les.recallPrompt + ' ' : '') + line.trim();
        else if (sec === 'whiteboard')
          les.whiteboardDiagram = (les.whiteboardDiagram ? les.whiteboardDiagram + '\n' : '') + line;
        else if (sec === 'table' && line.trim().startsWith('|')) {
          if (!les.tableContent) les.tableContent = [];
          if (les.tableContent.length) {
            les.tableContent[les.tableContent.length - 1] += '\n' + line;
          } else {
            les.tableContent.push(line);
          }
        }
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

function htmlTableToMarkdown(html) {
  const rows = [];
  const trRegex = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
  let trMatch;
  while ((trMatch = trRegex.exec(html)) !== null) {
    const cells = [];
    const cellRegex = /<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi;
    let cellMatch;
    while ((cellMatch = cellRegex.exec(trMatch[1])) !== null) {
      const cellText = stripTags(cellMatch[1]).trim().replace(/\|/g, '\\|').replace(/\n/g, ' ');
      cells.push(cellText || ' ');
    }
    if (cells.length) rows.push(cells);
  }
  if (rows.length === 0) return '';
  const colCount = Math.max(...rows.map((r) => r.length));
  const pad = (arr, n) => [...arr, ...Array(Math.max(0, n - arr.length)).fill(' ')];
  const normalized = rows.map((r) => pad(r, colCount));
  const header = normalized[0].map((c) => c.trim()).join(' | ');
  const sep = normalized[0].map(() => '---').join(' | ');
  const rest = normalized.slice(1).map((r) => r.map((c) => c.trim()).join(' | '));
  const lines = [header, sep, ...rest].filter(Boolean);
  return lines.join('\n');
}

function htmlToMarkdown(html) {
  if (!html || typeof html !== 'string') return '';
  let out = html;
  // Convert tables BEFORE stripping tags - wrap as fenced code block so parser captures them
  const tableRegex = /<table[^>]*>([\s\S]*?)<\/table>/gi;
  out = out.replace(tableRegex, (_, inner) => {
    const md = htmlTableToMarkdown(inner);
    return md ? '\n```table\n' + md + '\n```\n' : '';
  });
  return out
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

function buildContentBlocks(les) {
  const blocks = [];
  if (les.description) blocks.push({ type: 'paragraph', text: les.description });
  if (les.scenario) {
    blocks.push({ type: 'heading', level: 3, text: '📖 Scenario' });
    blocks.push({ type: 'paragraph', text: les.scenario });
  }
  if (les.keyPoints?.length) {
    blocks.push({ type: 'heading', level: 3, text: '🎯 Learning Objectives' });
    blocks.push({ type: 'objectives', items: les.keyPoints });
  }
  (les.contentBlocks || []).forEach((b) => blocks.push(b));
  (les.whiteboardSections || []).forEach((wb) => {
    blocks.push({ type: 'whiteboardSection', title: wb.title, content: wb.content });
  });
  if (les.whiteboardDiagram && !les.whiteboardSections?.length) {
    blocks.push({ type: 'heading', level: 3, text: '📐 Whiteboard' });
    blocks.push({ type: 'diagram', ascii: les.whiteboardDiagram });
  }
  (les.tableContent || []).forEach((tc) => {
    const raw = (tc || '').trim();
    const wbMatch = raw.match(/^Whiteboard\s*:\s*(.+?)\n-{2,}\n([\s\S]*)/i);
    if (wbMatch) {
      blocks.push({ type: 'whiteboardSection', title: wbMatch[1].trim(), content: wbMatch[2].trim() });
    } else if (raw) blocks.push({ type: 'table', source: tc });
  });
  (les.codeExamples || []).forEach((ex) => {
    if (ex.lang !== 'table') blocks.push({ type: 'code', code: ex.code, lang: ex.lang, title: ex.title });
  });
  if (les.summary) {
    blocks.push({ type: 'heading', level: 3, text: '📝 Summary' });
    blocks.push({ type: 'paragraph', text: les.summary });
  }
  if (les.pitfalls?.length) {
    blocks.push({ type: 'heading', level: 3, text: '⚠️ Pitfalls' });
    blocks.push({ type: 'list', items: les.pitfalls });
  }
  return blocks;
}

function toCurriculumEntry(parsed, dayNum, weekNum) {
  const lessons = (parsed.lessons || []).map((les, idx) => {
    const codeEx = les.codeExamples || [];
    return {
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
      codeExample: codeEx[0]?.code || '',
      codeExamples: codeEx,
      estimatedMinutes: les.estimatedMinutes,
      scenario: les.scenario || '',
      progressiveLevels: les.progressiveLevels || [],
      industryContext: les.industryContext || '',
      canYouExplain: les.canYouExplain || '',
      relatedLessons: les.relatedLessons || [],
      extensionPath: les.extensionPath || '',
      peerTeachingPrompt: les.peerTeachingPrompt || '',
      recallPrompt: les.recallPrompt || '',
      reviewCheckpoint: les.reviewCheckpoint || '',
      exercise: les.exercise || '',
      exerciseDetail: {
        difficulty: les.difficulty || 'beginner',
        hints: les.exerciseDetail?.hints || [],
        starterCode: les.exerciseDetail?.starterCode || '',
        solutionCode: les.exerciseDetail?.solutionCode || ''
      },
      resources: les.resources || [],
      interviewQuestions: [],
      videoUrl: les.videoUrl || null,
      quiz: les.quiz || [],
      whiteboardDiagram: les.whiteboardDiagram || null,
      whiteboardSections: les.whiteboardSections || [],
      termDefinitions: les.termDefinitions || [],
      contentBlocks: buildContentBlocks(les),
      tableContent: les.tableContent || []
    };
  });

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
