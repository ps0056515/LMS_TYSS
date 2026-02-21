import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';

const DRAFT_KEY = 'skillforge-draft';
const DRAFT_DEBOUNCE_MS = 800;

const EditorContext = createContext(null);

export function EditorProvider({ children, lessonData, currentDay, currentLesson, initialLanguage, labStarterCode }) {
  const codeExample = lessonData?.codeExample;
  const codeExamples = lessonData?.codeExamples;
  const exampleCode = labStarterCode ?? codeExamples?.[0]?.code ?? codeExample ?? '';

  const [code, setCode] = useState(() => {
    const draftKey = `${DRAFT_KEY}-${currentDay}-${currentLesson}`;
    try {
      const saved = localStorage.getItem(draftKey);
      if (saved) return saved;
    } catch (_) {}
    return exampleCode || '';
  });
  const [output, setOutput] = useState('');
  const [error, setError] = useState(null);
  const [language, setLanguage] = useState('java');
  const saveTimeoutRef = useRef(null);

  const saveDraft = useCallback((value) => {
    const draftKey = `${DRAFT_KEY}-${currentDay}-${currentLesson}`;
    try {
      if (value && value.trim()) {
        localStorage.setItem(draftKey, value);
      } else {
        localStorage.removeItem(draftKey);
      }
    } catch (_) {}
  }, [currentDay, currentLesson]);

  useEffect(() => {
    if (initialLanguage) {
      setLanguage(initialLanguage);
    } else {
      const isSql =
        codeExample?.includes('CREATE TABLE') ||
        codeExamples?.[0]?.code?.includes('CREATE TABLE');
      setLanguage(isSql ? 'sql' : 'java');
    }

    const draftKey = `${DRAFT_KEY}-${currentDay}-${currentLesson}`;
    try {
      const saved = localStorage.getItem(draftKey);
      if (saved) {
        setCode(saved);
      } else {
        setCode(exampleCode || '');
      }
    } catch (_) {
      setCode(exampleCode || '');
    }
    setOutput('');
    setError(null);
  }, [currentDay, currentLesson, exampleCode, codeExample, codeExamples, initialLanguage]);

  const setCodeWithDraft = useCallback((valueOrFn) => {
    setCode((prev) => {
      const next = typeof valueOrFn === 'function' ? valueOrFn(prev) : valueOrFn;
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
      saveTimeoutRef.current = setTimeout(() => saveDraft(next), DRAFT_DEBOUNCE_MS);
      return next;
    });
  }, [saveDraft]);

  const value = {
    code,
    setCode: setCodeWithDraft,
    output,
    setOutput,
    error,
    setError,
    language,
    setLanguage,
    lessonData
  };

  return (
    <EditorContext.Provider value={value}>
      {children}
    </EditorContext.Provider>
  );
}

export function useEditor() {
  const ctx = useContext(EditorContext);
  return ctx;
}
