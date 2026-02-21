import React, { useState, useEffect, useCallback, useRef } from 'react';
import Editor from 'react-simple-code-editor';
import Prism from 'prismjs';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-python';
import 'prismjs/themes/prism-tomorrow.css';
import codeExecutionService from '../services/codeExecutionService';
import { useEditor } from '../context/EditorContext';
import './CodeEditor.css';

function highlightCode(code, lang) {
  const grammars = { java: Prism.languages.java, sql: Prism.languages.sql, javascript: Prism.languages.javascript, python: Prism.languages.python };
  const grammar = grammars[lang] || Prism.languages.java;
  return Prism.highlight(code || '', grammar, lang);
}

function CodeEditor({ lessonData, currentDay, currentLesson, curriculum }) {
  const editor = useEditor();
  const code = editor?.code ?? '';
  const setCode = editor?.setCode ?? (() => {});
  const output = editor?.output ?? '';
  const setOutput = editor?.setOutput ?? (() => {});
  const error = editor?.error ?? null;
  const setError = editor?.setError ?? (() => {});
  const language = editor?.language ?? 'java';
  const setLanguage = editor?.setLanguage ?? (() => {});

  const [isRunning, setIsRunning] = useState(false);
  const [executionTime, setExecutionTime] = useState(null);
  const [hintIndex, setHintIndex] = useState(-1);
  const [showSolution, setShowSolution] = useState(false);
  const [gradeResult, setGradeResult] = useState(null);
  const [isGrading, setIsGrading] = useState(false);
  const [runFeedback, setRunFeedback] = useState(null);
  const [compactMode, setCompactMode] = useState(false);
  const editorRef = useRef(null);
  const lineNumbersRef = useRef(null);

  const ex = lessonData?.exerciseDetail;
  const testCases = ex?.testCases || [];
  const canGrade = testCases.length > 0;
  const exampleCode = lessonData?.codeExamples?.[0]?.code || lessonData?.codeExample || '';
  const starterCode = ex?.starterCode || '';
  const solutionCode = ex?.solutionCode || '';
  const hints = ex?.hints || [];

  useEffect(() => {
    setHintIndex(-1);
    setShowSolution(false);
    setGradeResult(null);
  }, [currentDay, currentLesson]);

  useEffect(() => {
    const handler = (e) => e.detail && setCode(e.detail);
    window.addEventListener('copy-code-to-editor', handler);
    return () => window.removeEventListener('copy-code-to-editor', handler);
  }, [setCode]);

  const runCode = useCallback(async () => {
    setIsRunning(true);
    setOutput('');
    setError(null);
    setExecutionTime(null);

    try {
      let result;
      if (language === 'java') {
        result = await codeExecutionService.executeJava(code);
      } else if (language === 'sql') {
        result = await codeExecutionService.executeSQL(code);
      } else if (language === 'python') {
        result = await codeExecutionService.executePython(code);
      } else {
        result = await codeExecutionService.executeJavaScript(code);
      }

      setExecutionTime(result.executionTime);
      if (result.success) {
        const out =
          typeof result.result === 'object' && result.result?.length >= 0
            ? JSON.stringify(result.result, null, 2)
            : result.output ?? result.result ?? '';
        setOutput(String(out));
        setError(null);
        setRunFeedback('success');
        setTimeout(() => setRunFeedback(null), 2000);
      } else {
        setOutput(result.output || result.error || 'Execution failed');
        setError(result.error);
      }
    } catch (err) {
      setOutput('Failed to execute: ' + (err.message || 'Unknown error'));
      setError(err.message);
    } finally {
      setIsRunning(false);
    }
  }, [code, language, setOutput, setError]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        runCode();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [runCode]);

  const reset = () => {
    setCode(exampleCode || '');
    setOutput('');
    setError(null);
  };

  const useStarterCode = () => {
    if (starterCode) setCode(starterCode);
  };

  const toggleSolution = () => {
    if (showSolution) {
      setCode(exampleCode || '');
      setShowSolution(false);
    } else {
      if (solutionCode) {
        setCode(solutionCode);
        setShowSolution(true);
      }
    }
  };

  const clear = () => {
    setCode('');
    setOutput('');
    setError(null);
    setExecutionTime(null);
  };

  const revealHint = () => {
    if (hintIndex < hints.length - 1) setHintIndex(hintIndex + 1);
  };

  const runGrade = async () => {
    if (!canGrade) return;
    setIsGrading(true);
    setGradeResult(null);
    try {
      const result = await codeExecutionService.gradeCode(code, 'java', testCases);
      setGradeResult(result);
    } catch (e) {
      setGradeResult({ passed: false, error: e.message });
    } finally {
      setIsGrading(false);
    }
  };

  const copyOutput = () => {
    if (output) navigator.clipboard?.writeText(output);
  };

  if (!editor) return null;

  const lineCount = Math.max(1, (code || '').split('\n').length);

  const handleEditorScroll = (e) => {
    if (lineNumbersRef.current && e?.target) {
      lineNumbersRef.current.scrollTop = e.target.scrollTop;
    }
  };

  return (
    <div className={`code-editor ${compactMode ? 'compact-mode' : ''}`}>
      <div className="editor-header">
        <h3>💻 Code Editor</h3>
        <div className="editor-header-right">
          <button
            type="button"
            className="editor-mode-toggle"
            onClick={() => setCompactMode((c) => !c)}
            title={compactMode ? 'Show full editor' : 'Compact mode'}
          >
            {compactMode ? '⊞' : '⊟'}
          </button>
          {hints.length > 0 && !compactMode && (
            <span className="hint-badge" title="Hints revealed">
              💡 {hintIndex < 0 ? 0 : hintIndex + 1}/{hints.length}
            </span>
          )}
          {!compactMode && <span className="shortcut-hint">Ctrl+Enter</span>}
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="java">Java</option>
            <option value="sql">SQL</option>
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
          </select>
        </div>
      </div>

      <div className="editor-textarea-wrapper">
        <div className="editor-line-numbers" ref={lineNumbersRef}>
          {Array.from({ length: lineCount }, (_, i) => (
            <span key={i}>{i + 1}</span>
          ))}
        </div>
        <Editor
          ref={editorRef}
          value={code}
          onValueChange={setCode}
          onScroll={handleEditorScroll}
          highlight={(c) => highlightCode(c, language)}
          padding={12}
          className="code-textarea"
          textareaClassName="code-textarea-input"
          placeholder="// Write your code here..."
          style={{
            fontFamily: "'Consolas', 'Monaco', 'Courier New', monospace",
            fontSize: 13,
            minHeight: compactMode ? 120 : 200
          }}
          tabSize={4}
        />
      </div>

      {!compactMode && (
        <>
          <div className="editor-actions">
            <button
              onClick={runCode}
              disabled={isRunning}
              className={runFeedback === 'success' ? 'run-success' : ''}
            >
              {isRunning ? '⏳' : runFeedback === 'success' ? '✓' : '▶️ Run'}
            </button>
            <button onClick={reset}>🔄 Reset</button>
            {canGrade && (
              <button onClick={runGrade} disabled={isGrading} className="grade-btn">
                {isGrading ? '⏳' : '✅ Grade'}
              </button>
            )}
            {starterCode && <button onClick={useStarterCode} className="secondary-btn">📄 Starter</button>}
            {solutionCode && (
              <button onClick={toggleSolution} className={`secondary-btn ${showSolution ? 'active' : ''}`}>
                {showSolution ? '🙈 Hide' : '✅ Solution'}
              </button>
            )}
            <button onClick={clear}>🗑️ Clear</button>
          </div>

          <details className="output-details" open={!!output || !!error}>
            <summary className="output-summary">
              📤 Output
              {executionTime != null && <span className="exec-time">⚡ {executionTime}ms</span>}
              {output && <button type="button" onClick={(e) => { e.stopPropagation(); copyOutput(); }} className="copy-output-btn">Copy</button>}
            </summary>
            <pre className={`output-text ${error ? 'error' : ''}`}>
              {output || '(not yet run)'}
            </pre>
          </details>

          {gradeResult && (
            <div className={`grade-result ${gradeResult.passed ? 'pass' : 'fail'}`}>
              <h4>{gradeResult.passed ? '✅ All tests passed!' : '❌ Some tests failed'}</h4>
              <p>{gradeResult.passedCount}/{gradeResult.totalCount} test cases passed</p>
              {gradeResult.results?.map((r, i) => (
                <div key={i} className={`test-case ${r.passed ? 'pass' : 'fail'}`}>
                  Test {i + 1}: {r.passed ? '✓' : '✗'}
                  {!r.passed && r.expected && <span> Expected: {r.expected} | Got: {r.actual}</span>}
                </div>
              ))}
              {gradeResult.error && <p className="grade-error">{gradeResult.error}</p>}
            </div>
          )}

          {lessonData?.exercise && (
            <details className="exercise-details">
              <summary>📝 Practice Exercise</summary>
              <div className="exercise-section">
                <p>{lessonData.exercise}</p>
                {ex?.difficulty && (
                  <span className={`difficulty-badge difficulty-${ex.difficulty}`}>{ex.difficulty}</span>
                )}
                {hints.length > 0 && (
                  <div className="hints-section">
                    <h5>💡 Hints</h5>
                    {hintIndex === -1 ? (
                      <button onClick={revealHint} className="hint-reveal-btn">Reveal hint 1</button>
                    ) : (
                      <div className="hints-revealed">
                        {hints.slice(0, hintIndex + 1).map((h, i) => (
                          <div key={i} className="hint-item">
                            <strong>Hint {i + 1}:</strong> {h}
                          </div>
                        ))}
                        {hintIndex < hints.length - 1 && (
                          <button onClick={revealHint} className="hint-reveal-btn">Reveal hint {hintIndex + 2}</button>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </details>
          )}
        </>
      )}
    </div>
  );
}

export default CodeEditor;
