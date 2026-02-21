/**
 * Lab playground — CodeEditor for a tech (Java, SQL, JavaScript).
 * Uses EditorProvider with lab-specific draft key and starter code.
 */
import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import Logo from './Logo';
import { EditorProvider } from '../context/EditorContext';
import CodeEditor from './CodeEditor';
import { getLabByTech } from '../data/labsConfig';
import './LabPlayground.css';

const LAB_STARTERS = {
  java: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
  sql: `-- Try a simple query
SELECT 'Hello, SQL!' AS greeting;`,
  javascript: `// Try it
console.log('Hello, World!');`,
  python: `# Try it
print("Hello, World!")`
};

function LabPlayground() {
  const { techId } = useParams();
  const lab = getLabByTech(techId);

  if (!lab || lab.type !== 'playground') {
    return <Navigate to="/labs" replace />;
  }

  const lang = lab.lang || 'java';
  const starterCode = LAB_STARTERS[lang] || LAB_STARTERS.java;

  const lessonData = {
    codeExample: starterCode,
    codeExamples: [{ code: starterCode }]
  };

  return (
    <div className="lab-playground">
      <header className="lab-playground-header">
        <Link to="/labs" className="lab-back">
          ← Labs
        </Link>
        <div className="lab-brand">
          <Logo size="small" />
          <span className="lab-tech">
            <span className="lab-tech-logo">{lab.logo}</span>
            {lab.name} Playground
          </span>
        </div>
      </header>

      <div className="lab-editor-wrapper">
        <EditorProvider
          lessonData={lessonData}
          currentDay={techId}
          currentLesson="lab"
          initialLanguage={lang}
          labStarterCode={starterCode}
        >
          <CodeEditor
            lessonData={lessonData}
            currentDay={techId}
            currentLesson="lab"
          />
        </EditorProvider>
      </div>
    </div>
  );
}

export default LabPlayground;
