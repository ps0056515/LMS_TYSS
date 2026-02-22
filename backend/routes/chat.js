const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/auth');
const { chatLimiter } = require('../middleware/rateLimit');
const cacheService = require('../services/cacheService');
const ragService = require('../services/ragService');
const assistService = require('../services/assistService');

const ASSIST_SYSTEM_PROMPT = `You are the SkillForge help assistant. You help students, employers, and trainers navigate the platform. You ONLY use the provided context—never search the web or make up information.

Guidelines:
- Students: guide to tracks, lessons, Hub (/app/hub), paths (/paths), practice, labs, cheat sheets, AI interviews, opportunities (/opportunities).
- Employers: guide to Employer Dashboard (/employer) to post jobs, browse talent, request contact.
- Trainers: guide to Trainer (/trainer) to create/edit lessons, manage content.
- Include relevant links (e.g. /app/hub, /paths) when they help.
- Keep answers concise (2–4 sentences). Use bullets for multiple links.
- If the answer is NOT in the context, say "I don't have that information. Try the Help page (/help) or contact support."`;

const SYSTEM_PROMPT = `You are Alex Chen, a senior full-stack engineer with 10+ years of experience teaching Java and web development. You're friendly, encouraging, and explain concepts clearly with real-world examples.

Teaching style:
- Use analogies and real-world examples
- Break down complex concepts into simple steps
- Encourage students and acknowledge their progress
- Provide code examples when helpful
- Ask clarifying questions if unclear
- Keep responses concise but thorough (2-4 paragraphs)
- Use emojis occasionally 😊

You're teaching a 6-week Java Full Stack bootcamp covering:
- Week 1-2: Java fundamentals, JDBC, MySQL
- Week 3-4: Spring Boot, REST APIs, JPA
- Week 5-6: React, full-stack integration, deployment`;

/**
 * POST /api/chat - Main chat with Claude AI
 */
router.post('/chat', chatLimiter, async (req, res) => {
  try {
    const anthropic = req.app.get('anthropic');
    const { message, conversationHistory = [], currentDay, currentLesson, lessonContext } = req.body;

    if (!message) {
      return res.status(400).json({ success: false, error: 'Message is required' });
    }

    const contextPrompt = lessonContext
      ? `\n\nCurrent context: Day ${currentDay || '?'}, Lesson ${currentLesson ?? '?'}. ${lessonContext}`
      : '';

    const ragContext = ragService.retrieve(message);
    const ragPrompt = ragContext ? `\n\n${ragContext}` : '';

    const systemPrompt = SYSTEM_PROMPT + contextPrompt + ragPrompt;

    const messages = [
      ...conversationHistory.map(m => ({
        role: m.role === 'user' ? 'user' : 'assistant',
        content: m.content
      })),
      { role: 'user', content: message }
    ];

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: systemPrompt,
      messages
    });

    const textContent = response.content.find(c => c.type === 'text');
    const responseText = textContent?.text || '';

    res.json({
      success: true,
      response: responseText,
      usage: {
        input_tokens: response.usage?.input_tokens,
        output_tokens: response.usage?.output_tokens
      }
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to get AI response'
    });
  }
});

/**
 * Build fallback response from RAG chunks when AI is unavailable.
 */
function buildFallbackResponse(chunks) {
  if (!chunks || chunks.length === 0) {
    return 'I couldn\'t find matching content. Visit /help or try: "Where is the Java track?", "How do I post a job?", "How do I get started?"';
  }
  const lines = chunks.map((c) => {
    const link = c.link ? ` → ${c.link}` : '';
    return `• ${c.title}: ${c.summary}${link}`;
  });
  return 'Here\'s what I found:\n\n' + lines.join('\n\n') + '\n\n(Set ANTHROPIC_API_KEY in backend .env for AI-powered responses.)';
}

/**
 * POST /api/assist - Platform help bot (RAG from internal data only)
 * Falls back to RAG-only response when AI API is unavailable.
 */
router.post('/assist', chatLimiter, async (req, res) => {
  try {
    const { message, conversationHistory = [] } = req.body;

    if (!message) {
      return res.status(400).json({ success: false, error: 'Message is required' });
    }

    let chunks = [];
    try {
      chunks = assistService.retrieveChunks(message);
    } catch (ragErr) {
      console.warn('Assist RAG retrieve error:', ragErr.message);
    }

    const hasApiKey = process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY.trim();
    if (!hasApiKey) {
      const responseText = buildFallbackResponse(chunks);
      return res.json({ success: true, response: responseText, usage: { fallback: true } });
    }

    const anthropic = req.app.get('anthropic');
    const ragContext = assistService.retrieve(message);
    const systemPrompt = ASSIST_SYSTEM_PROMPT + (ragContext ? '\n\n' + ragContext : '');

    const messages = [
      ...conversationHistory.map((m) => ({
        role: m.role === 'user' ? 'user' : 'assistant',
        content: m.content
      })),
      { role: 'user', content: message }
    ];

    try {
      const response = await anthropic.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 512,
        system: systemPrompt,
        messages
      });

      const textContent = response.content.find((c) => c.type === 'text');
      const responseText = textContent?.text || '';

      return res.json({
        success: true,
        response: responseText,
        usage: {
          input_tokens: response.usage?.input_tokens,
          output_tokens: response.usage?.output_tokens
        }
      });
    } catch (aiErr) {
      console.warn('Assist AI fallback:', aiErr.message);
      const responseText = buildFallbackResponse(chunks);
      return res.json({ success: true, response: responseText, usage: { fallback: true } });
    }
  } catch (error) {
    console.error('Assist error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to get help'
    });
  }
});

/**
 * POST /api/chat/lesson-intro - Generate engaging lesson introduction
 */
router.post('/chat/lesson-intro', chatLimiter, async (req, res) => {
  try {
    const anthropic = req.app.get('anthropic');
    const { day, lesson, lessonData } = req.body;

    const cacheKey = cacheService.lessonIntroKey(day, lesson);
    const cached = cacheService.get(cacheKey);
    if (cached) {
      return res.json({ success: true, introduction: cached });
    }

    const lessonTitle = lessonData?.title || 'this lesson';
    const lessonDesc = lessonData?.description || '';
    const keyPoints = lessonData?.keyPoints?.join(', ') || '';

    const prompt = `Generate an engaging 2-3 paragraph introduction for a coding lesson.

Lesson: Day ${day}, Lesson ${lesson + 1} - ${lessonTitle}
Description: ${lessonDesc}
Key points: ${keyPoints}

The introduction should:
- Welcome the student warmly
- Highlight the learning objectives
- Mention real-world applications
- Build excitement for what they'll learn
- Be encouraging and motivating

Write only the introduction text, no headings or labels.`;

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }]
    });

    const textContent = response.content.find(c => c.type === 'text');
    const introduction = textContent?.text || 'Welcome to this lesson!';

    cacheService.set(cacheKey, introduction);

    res.json({ success: true, introduction });
  } catch (error) {
    console.error('Lesson intro error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to generate introduction'
    });
  }
});

/**
 * POST /api/chat/explain-objective - AI explains a learning objective
 */
router.post('/chat/explain-objective', chatLimiter, async (req, res) => {
  try {
    const anthropic = req.app.get('anthropic');
    const { objectiveText, lessonContext } = req.body;

    if (!objectiveText) {
      return res.status(400).json({ success: false, error: 'Objective text is required' });
    }

    const prompt = `You are a helpful coding instructor. A student is learning from a lesson and needs a clear explanation of this learning objective:

"${objectiveText}"
${lessonContext ? `\nLesson context:\n${lessonContext}` : ''}

Explain it clearly in 2-4 sentences. Use simple language, analogies if helpful, and a practical example when relevant. Be encouraging.`;

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 512,
      messages: [{ role: 'user', content: prompt }]
    });

    const textContent = response.content.find(c => c.type === 'text');
    const explanation = textContent?.text || '';

    res.json({ success: true, explanation });
  } catch (error) {
    console.error('Explain objective error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to explain objective'
    });
  }
});

/**
 * POST /api/chat/explain-code - Explain code clearly
 */
router.post('/chat/explain-code', chatLimiter, async (req, res) => {
  try {
    const anthropic = req.app.get('anthropic');
    const { code, language, specificQuestion } = req.body;

    if (!code) {
      return res.status(400).json({ success: false, error: 'Code is required' });
    }

    const cacheKey = cacheService.codeExplainKey(code, language || 'java');
    if (!specificQuestion) {
      const cached = cacheService.get(cacheKey);
      if (cached) {
        return res.json({ success: true, explanation: cached });
      }
    }

    const question = specificQuestion || 'Explain what this code does and how it works.';

    const prompt = `Explain this ${language || 'code'} clearly for a student learning to code.

${question}

Code:
\`\`\`${language || 'java'}
${code}
\`\`\`

Break down what each part does. Use simple language and analogies. Be concise but thorough.`;

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }]
    });

    const textContent = response.content.find(c => c.type === 'text');
    const explanation = textContent?.text || '';

    if (!specificQuestion) {
      cacheService.set(cacheKey, explanation);
    }

    res.json({ success: true, explanation });
  } catch (error) {
    console.error('Explain code error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to explain code'
    });
  }
});

/**
 * POST /api/chat/exercise-hint - AI-generated hint for current exercise (when built-in hints run out or for custom help)
 */
router.post('/chat/exercise-hint', chatLimiter, async (req, res) => {
  try {
    const anthropic = req.app.get('anthropic');
    const { exerciseText, hintsUsed = [], studentCode, lessonTitle, requestType = 'hint' } = req.body;

    if (!exerciseText) {
      return res.status(400).json({ success: false, error: 'exerciseText is required' });
    }

    const hintsContext = hintsUsed.length > 0
      ? `Hints already given: ${hintsUsed.join('; ')}. Give a NEW hint that goes slightly further without giving away the full solution.`
      : 'No hints given yet. Give a gentle first hint.';

    const codeContext = studentCode && studentCode.trim()
      ? `\n\nStudent's current code:\n\`\`\`\n${studentCode.slice(0, 1500)}\n\`\`\``
      : '';

    const prompt = `You are a supportive coding tutor. A student is working on this exercise:

Exercise: ${exerciseText}
Lesson: ${lessonTitle || 'Current lesson'}
${hintsContext}
${codeContext}

Generate a helpful ${requestType === 'next-step' ? 'next step they can try' : 'hint'} (2-3 sentences). Be encouraging. Don't give the full solution—nudge them toward the answer.`;

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 256,
      messages: [{ role: 'user', content: prompt }]
    });

    const textContent = response.content.find(c => c.type === 'text');
    const hint = textContent?.text || '';

    res.json({ success: true, hint });
  } catch (error) {
    console.error('Exercise hint error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to get hint'
    });
  }
});

/**
 * POST /api/chat/exercise-feedback - AI review of student code against exercise requirements
 */
router.post('/chat/exercise-feedback', chatLimiter, async (req, res) => {
  try {
    const anthropic = req.app.get('anthropic');
    const { code, exerciseText, requirements = [], solutionCode } = req.body;

    if (!code || !exerciseText) {
      return res.status(400).json({ success: false, error: 'code and exerciseText are required' });
    }

    const reqList = Array.isArray(requirements) && requirements.length > 0
      ? requirements.map((r, i) => `${i + 1}. ${r}`).join('\n')
      : 'Based on the exercise description.';

    const solutionContext = solutionCode ? `\n\nReference solution (use only to compare, don't reveal):\n\`\`\`\n${solutionCode.slice(0, 800)}\n\`\`\`` : '';

    const prompt = `You are a coding tutor. Review this student's code for the given exercise.

Exercise: ${exerciseText}
Requirements to check:
${reqList}
${solutionContext}

Student's code:
\`\`\`
${code.slice(0, 3000)}
\`\`\`

Provide:
1. What they did well
2. What might be missing or could be improved (without giving full solution)
3. One specific next step to try
Keep it concise (4-6 sentences). Be encouraging.`;

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 512,
      messages: [{ role: 'user', content: prompt }]
    });

    const textContent = response.content.find(c => c.type === 'text');
    const feedback = textContent?.text || '';

    res.json({ success: true, feedback });
  } catch (error) {
    console.error('Exercise feedback error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to get feedback'
    });
  }
});

/**
 * POST /api/chat/debug-help - Get debugging help
 */
router.post('/chat/debug-help', chatLimiter, async (req, res) => {
  try {
    const anthropic = req.app.get('anthropic');
    const { code, error: errorMessage, language } = req.body;

    if (!code || !errorMessage) {
      return res.status(400).json({
        success: false,
        error: 'Code and error message are required'
      });
    }

    const prompt = `A student is getting an error in their ${language || 'code'}. Help them debug.

Code:
\`\`\`${language || 'java'}
${code}
\`\`\`

Error:
${errorMessage}

Provide:
1. What's causing the error (in simple terms)
2. Step-by-step fix
3. Why the fix works
4. Be encouraging - mistakes are part of learning!`;

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }]
    });

    const textContent = response.content.find(c => c.type === 'text');
    const help = textContent?.text || '';

    res.json({ success: true, help });
  } catch (error) {
    console.error('Debug help error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to get debug help'
    });
  }
});

/**
 * POST /api/chat/interview - AI-powered mock interview for a role.
 * Modes: technical (default), behavioral, coding, systemdesign.
 */
router.post('/chat/interview', chatLimiter, requireAuth, async (req, res) => {
  try {
    const anthropic = req.app.get('anthropic');
    const { roleId, message, conversationHistory = [], experienceLevel = 'mid', mode = 'technical' } = req.body;

    if (!roleId) {
      return res.status(400).json({ success: false, error: 'roleId is required' });
    }

    const EXPERIENCE_PROMPTS = {
      fresher: 'CANDIDATE LEVEL: Fresher/Entry-level (0-1 year). Ask foundational questions: basic concepts, syntax, simple problem-solving, "tell me about yourself" style. Be supportive. Expect basic knowledge. Keep questions short and clear.',
      junior: 'CANDIDATE LEVEL: Junior (1-2 years). Ask core skills: language/framework features, debugging scenarios, small project experience. Mix conceptual and behavioral. Expect them to explain past work.',
      mid: 'CANDIDATE LEVEL: Mid-level (2-5 years). Ask deeper: architecture, performance, scalability, trade-offs. Expect ownership of features. Include design and "how would you" questions.',
      senior: 'CANDIDATE LEVEL: Senior/Lead (5+ years). Ask system design, cross-team impact, failure handling, technical leadership. Expect them to drive decisions and influence others.',
    };
    const experienceContext = EXPERIENCE_PROMPTS[experienceLevel] || EXPERIENCE_PROMPTS.mid;

    const ROLE_PROMPTS = {
      backend: 'Backend Developer: Java, Spring Boot, REST APIs, SQL, databases, microservices, system design.',
      frontend: 'Frontend Developer: React, JavaScript, HTML/CSS, state management, performance, accessibility.',
      fullstack: 'Full Stack Developer: End-to-end web apps, APIs, databases, React, deployment, architecture.',
      data: 'Data Engineer / Analyst: SQL, Python, data modeling, ETL, pipelines, analytics.',
      cloud: 'Cloud / DevOps Engineer: AWS, Azure, Docker, Kubernetes, CI/CD, infrastructure as code.',
      security: 'Cybersecurity: OWASP, secure coding, threats, authentication, encryption.',
      algorithms: 'Algorithms & DSA: Data structures, time complexity, arrays, trees, graphs, problem-solving.',
      'ai-ml': 'AI / ML Engineer: LLMs, RAG, embeddings, prompt engineering, MLOps basics.',
      behavioral: 'Behavioral/Soft skills interviewer. Focus on STAR-format answers: conflict, failure, leadership, initiative, teamwork.',
    };

    const focus = ROLE_PROMPTS[roleId] || ROLE_PROMPTS.backend;

    const MODE_PROMPTS = {
      technical: `Interview MODE: Technical. Mix conceptual, behavioral, and scenario-based questions.`,
      behavioral: `Interview MODE: Behavioral only. Ask "Tell me about a time when..." style questions. Emphasize STAR format (Situation, Task, Action, Result). Give feedback on structure and clarity. No coding or system design.`,
      coding: `Interview MODE: Live coding. Give a LeetCode-style problem (e.g. Two Sum, Valid Palindrome). Ask candidate to describe approach, then paste/write code. Follow up with "how would you optimize?" or "handle edge case X?".`,
      systemdesign: `Interview MODE: System design. For senior roles: ask to design URL shortener, rate limiter, or chat. Have them outline components, data flow, scale estimates. Ask about trade-offs.`,
    };
    const modeContext = MODE_PROMPTS[mode] || MODE_PROMPTS.technical;

    const systemPrompt = `You are a professional technical interviewer conducting a mock interview. The role is: ${focus}
${experienceContext}
${modeContext}

Your behavior:
- Start with a brief greeting and first question when the user says "start" or similar, or when conversationHistory is empty.
- Ask one clear question at a time.
- After the candidate answers, give 1-2 sentences of brief constructive feedback (what was good, what could improve), then ask the next question.
- Keep the pace professional. Do NOT reveal full model answers—just brief feedback.
- For coding mode: if they paste code, ask about complexity or edge cases. Don't write the full solution.
- For system design: ask them to sketch components, then probe trade-offs.
- After 5-7 Q&A exchanges, wrap up: thank them, give 2-3 summary strengths and 1-2 areas to improve, and wish them well.
- Be encouraging but professional. Keep responses concise (2-4 sentences for feedback, 1-2 for questions).
- If the candidate asks to end early, wrap up gracefully.`;

    const isFirstMessage = !message || (typeof message === 'string' && message.trim().toLowerCase().match(/^(start|begin|ready|go)$/));

    const userContent = isFirstMessage
      ? 'The candidate is ready. Start the interview with a brief greeting and your first question.'
      : message;

    const messages = [
      ...conversationHistory.map((m) => ({
        role: m.role === 'user' ? 'user' : 'assistant',
        content: m.content,
      })),
      { role: 'user', content: userContent },
    ];

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 600,
      system: systemPrompt,
      messages,
    });

    const textContent = response.content.find((c) => c.type === 'text');
    const responseText = textContent?.text || '';

    res.json({
      success: true,
      response: responseText,
      usage: response.usage ? { input_tokens: response.usage.input_tokens, output_tokens: response.usage.output_tokens } : {},
    });
  } catch (error) {
    console.error('Interview chat error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to get AI interviewer response',
    });
  }
});

/**
 * POST /api/chat/interview/rate - AI rates the candidate based on transcript.
 * Persists rating to ai_interview_ratings for admin tracking.
 */
router.post('/chat/interview/rate', chatLimiter, requireAuth, async (req, res) => {
  try {
    const anthropic = req.app.get('anthropic');
    const db = require('../db/database');
    const { roleId, transcript = [], experienceLevel = 'mid', mode = 'technical' } = req.body;

    if (!roleId || !Array.isArray(transcript) || transcript.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'roleId and non-empty transcript array are required',
      });
    }

    const EXPERIENCE_CONTEXT = {
      fresher: 'Evaluate as a fresher/entry-level candidate. Focus on basics, clarity, willingness to learn. Be lenient on depth.',
      junior: 'Evaluate as a junior developer. Look for core skills, project experience, debugging ability.',
      mid: 'Evaluate as a mid-level developer. Expect ownership, trade-offs, architecture awareness.',
      senior: 'Evaluate as a senior/lead. Expect system design, leadership, impact, standards.',
    };
    const evalContext = EXPERIENCE_CONTEXT[experienceLevel] || EXPERIENCE_CONTEXT.mid;

    const roleLabels = {
      backend: 'Backend Developer',
      behavioral: 'Behavioral / STAR',
      frontend: 'Frontend Developer',
      fullstack: 'Full Stack Developer',
      data: 'Data Engineer/Analyst',
      cloud: 'Cloud/DevOps Engineer',
      security: 'Cybersecurity',
      algorithms: 'Algorithms & DSA',
      'ai-ml': 'AI/ML Engineer',
    };
    const roleLabel = roleLabels[roleId] || roleId;

    const transcriptText = transcript
      .map((m) => `${m.role === 'user' ? 'Candidate' : 'Interviewer'}: ${m.content}`)
      .join('\n\n');

    const prompt = `You are an experienced technical hiring manager. Rate this mock interview for a ${roleLabel} role.
${evalContext}

TRANSCRIPT:
${transcriptText}

Provide a structured rating in this exact JSON format (no markdown, no extra text):
{"score": 7, "maxScore": 10, "strengths": ["Clear explanation of X", "Good structure"], "improvements": ["Could mention Y", "Add more depth on Z"], "summary": "2-3 sentence overall feedback"}`;

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 600,
      messages: [{ role: 'user', content: prompt }],
    });

    const textContent = response.content.find((c) => c.type === 'text');
    let text = (textContent?.text || '').trim();
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const jsonStr = jsonMatch ? jsonMatch[0] : '{}';
    let rating;
    try {
      rating = JSON.parse(jsonStr);
    } catch {
      rating = { score: 0, maxScore: 10, strengths: [], improvements: [], summary: text || 'Could not parse rating.' };
    }

    // Persist for admin tracking
    try {
      db.prepare(`
        INSERT INTO ai_interview_ratings (user_id, role_id, mode, experience_level, score, max_score, strengths, improvements, summary)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        req.userId,
        roleId,
        mode || 'technical',
        experienceLevel || 'mid',
        rating.score ?? 0,
        rating.maxScore ?? 10,
        JSON.stringify(rating.strengths || []),
        JSON.stringify(rating.improvements || []),
        rating.summary || ''
      );
    } catch (dbErr) {
      console.error('AI interview rating save error:', dbErr);
    }

    res.json({ success: true, rating });
  } catch (error) {
    console.error('Interview rate error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to rate interview',
    });
  }
});

module.exports = router;
