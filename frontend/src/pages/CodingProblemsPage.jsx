/**
 * LeetCode-style coding problems for interview prep.
 * List problems by track/topic, solve with code editor, run & submit.
 */
import React, { useState, useEffect, useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import Editor from 'react-simple-code-editor';
import Prism from 'prismjs';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-javascript';
import 'prismjs/themes/prism-tomorrow.css';
import { getCodingProblems, getCodingProblem } from '../services/codingService';
import codeExecutionService from '../services/codeExecutionService';
import PageLayout from '../components/PageLayout';
import PageHero from '../components/PageHero';
import './CodingProblemsPage.css';

function highlight(code, lang) {
  const g = lang === 'java' ? Prism.languages.java : Prism.languages.javascript;
  return Prism.highlight(code || '', g || Prism.languages.java, lang);
}

function CodingProblemDetail({ problemId, onBack }) {
  const [problem, setProblem] = useState(null);
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('java');
  const [output, setOutput] = useState('');
  const [error, setError] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [hintIndex, setHintIndex] = useState(-1);

  useEffect(() => {
    getCodingProblem(problemId).then((p) => {
      setProblem(p);
      const starter = p.starterCode?.[language] || p.starterCode?.java || '// Write your solution';
      setCode(starter);
    });
  }, [problemId]);

  useEffect(() => {
    if (!problem) return;
    const starter = problem.starterCode?.[language] || problem.starterCode?.java || '// Write your solution';
    setCode(starter);
    setHintIndex(-1);
  }, [problem, language]);

  const runCode = useCallback(async () => {
    if (!code.trim() || isRunning) return;
    setIsRunning(true);
    setOutput('');
    setError(null);

    try {
      let result;
      if (language === 'java') {
        result = await codeExecutionService.executeJava(code);
      } else {
        result = await codeExecutionService.executeJavaScript(code);
      }
      if (result.success) {
        setOutput(result.output || '(no output)');
      } else {
        setError(result.error || result.output || 'Execution failed');
      }
    } catch (e) {
      setError(e.message || 'Failed to run');
    } finally {
      setIsRunning(false);
    }
  }, [code, language, isRunning]);

  if (!problem) return <div className="coding-loading">Loading problem…</div>;

  const hints = problem.hints || [];
  const showHint = hintIndex >= 0 && hints[hintIndex];

  return (
    <div className="coding-problem-detail">
      <header className="coding-header">
        <div className="coding-title-row">
          <h1>{problem.title}</h1>
          <span className={`coding-difficulty ${problem.difficulty}`}>{problem.difficulty}</span>
          <span className="coding-topic">{problem.topic}</span>
        </div>
      </header>

      <div className="coding-layout">
        <div className="coding-description">
          <p>{problem.description}</p>
          {problem.example && (
            <pre className="coding-example">{problem.example}</pre>
          )}
          {hints.length > 0 && (
            <div className="coding-hints">
              <h4>Hints</h4>
              {hintIndex < 0 ? (
                <button type="button" onClick={() => setHintIndex(0)} className="coding-hint-btn">
                  Show first hint
                </button>
              ) : (
                <>
                  <p className="coding-hint-text">{hints[hintIndex]}</p>
                  {hintIndex < hints.length - 1 && (
                    <button type="button" onClick={() => setHintIndex((i) => i + 1)} className="coding-hint-btn">
                      Next hint
                    </button>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        <div className="coding-editor-panel">
          <div className="coding-editor-toolbar">
            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="java">Java</option>
              <option value="javascript">JavaScript</option>
            </select>
            <button type="button" onClick={runCode} disabled={isRunning} className="coding-run-btn">
              {isRunning ? 'Running…' : '▶ Run'}
            </button>
          </div>

          <div className="coding-editor-wrap">
            <Editor
              value={code}
              onValueChange={setCode}
              highlight={(c) => highlight(c, language)}
              padding={12}
              style={{ fontFamily: 'monospace', fontSize: 14, minHeight: 280 }}
              className="coding-editor"
            />
          </div>

          <div className="coding-output">
            <h4>Output</h4>
            {error && <pre className="coding-output-error">{error}</pre>}
            {output && !error && <pre className="coding-output-text">{output}</pre>}
            {!output && !error && <span className="coding-output-placeholder">Run your code to see output</span>}
          </div>
        </div>
      </div>

      {showHint && (
        <div className="coding-hint-popup">
          <strong>Hint {hintIndex + 1}:</strong> {showHint}
        </div>
      )}
    </div>
  );
}

function CodingProblemsPage() {
  const { problemId } = useParams();
  const [data, setData] = useState({ problems: [], byTrack: {} });
  const [trackFilter, setTrackFilter] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('');

  useEffect(() => {
    getCodingProblems(trackFilter || undefined, undefined, difficultyFilter || undefined).then(setData);
  }, [trackFilter, difficultyFilter]);

  if (problemId) {
    return (
      <PageLayout maxWidth="wide" breadcrumb={<Link to="/coding">← Back</Link>}>
        <div className="coding-main">
          <CodingProblemDetail problemId={problemId} />
        </div>
      </PageLayout>
    );
  }

  const problems = data.problems || [];
  const easyCount = problems.filter((p) => (p.difficulty || '').toLowerCase() === 'easy').length;
  const mediumCount = problems.filter((p) => (p.difficulty || '').toLowerCase() === 'medium').length;
  const hardCount = problems.filter((p) => (p.difficulty || '').toLowerCase() === 'hard').length;

  const sidebar = (
    <>
      <div className="sidebar-block">
        <h3>Quick links</h3>
        <ul>
          <li><Link to="/practice">Practice Exams</Link></li>
          <li><Link to="/system-design">System Design</Link></li>
          <li><Link to="/app/interviews">AI Mock Interview</Link></li>
        </ul>
      </div>
    </>
  );

  return (
    <PageLayout maxWidth="wide" withSidebar sidebar={sidebar}>
        <PageHero
          icon="🖥️"
          title="LeetCode-Style Problems"
          description="Practice coding problems for technical interviews. Pick a problem, write your solution in Java or JavaScript, and run it."
          stats={[
            { label: 'Problems', value: problems.length },
            { label: 'Easy', value: easyCount },
            { label: 'Medium', value: mediumCount },
            { label: 'Hard', value: hardCount }
          ]}
        />
      <div className="coding-filters">
          <select value={trackFilter} onChange={(e) => setTrackFilter(e.target.value)}>
            <option value="">All tracks</option>
            {[...new Set(problems.map((p) => p.track))].map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <select value={difficultyFilter} onChange={(e) => setDifficultyFilter(e.target.value)}>
            <option value="">All difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>

        <div className="coding-problem-grid coding-problem-grid-enhanced">
          {problems.map((p, i) => (
            <Link
              key={p.id}
              to={`/coding/${p.id}`}
              className={`coding-problem-card coding-problem-card-enhanced coding-diff-${(p.difficulty || 'easy').toLowerCase()}`}
              style={{ '--card-accent': (p.difficulty || '').toLowerCase() === 'hard' ? 'hsl(0, 55%, 45%)' : (p.difficulty || '').toLowerCase() === 'medium' ? 'hsl(38, 70%, 45%)' : 'hsl(145, 50%, 38%)' }}
            >
              <div className="coding-card-thumb" />
              <div className="coding-card-body">
                <span className={`coding-card-difficulty ${p.difficulty}`}>{p.difficulty}</span>
                <h3>{p.title}</h3>
                <span className="coding-card-topic">{p.topic}</span>
              </div>
            </Link>
          ))}
        </div>

        {problems.length === 0 && (
          <p className="coding-empty">No problems match your filters.</p>
        )}
    </PageLayout>
  );
}

export default CodingProblemsPage;
