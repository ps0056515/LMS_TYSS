import React from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import './CodeBlock.css';

/** Detect language from code content for best highlighting */
function detectLanguage(code) {
  if (!code || typeof code !== 'string') return 'text';
  const c = code.trim();
  if (c.startsWith('@') || c.includes('@RestController') || c.includes('@GetMapping') || c.includes('@Service') || c.includes('public class')) return 'java';
  if (c.startsWith('import ') && (c.includes('java.') || c.includes('org.springframework'))) return 'java';
  if (c.startsWith('CREATE TABLE') || c.startsWith('SELECT ') || c.startsWith('INSERT ') || c.startsWith('--')) return 'sql';
  if (c.startsWith('<!DOCTYPE') || c.startsWith('<html') || c.includes('</div>')) return 'html';
  if (c.includes('useState') || c.includes('useEffect') || c.includes('=>')) return 'javascript';
  if (c.startsWith('from ') && c.includes('import ')) return 'python';
  if (c.startsWith('#') && !c.includes('CREATE')) return 'bash';
  return 'java'; // default for curriculum
}

function CodeBlock({ code, language, showLineNumbers = false, className = '' }) {
  const lang = language || detectLanguage(code);
  return (
    <div className={`code-block ${className}`}>
      <SyntaxHighlighter
        language={lang}
        style={oneLight}
        showLineNumbers={showLineNumbers}
        customStyle={{
          margin: 0,
          padding: '16px',
          borderRadius: '8px',
          fontSize: '13px',
          lineHeight: 1.5
        }}
        codeTagProps={{ style: { fontFamily: "'SF Mono', Consolas, Monaco, 'Courier New', monospace" } }}
        PreTag="div"
      >
        {String(code || '').trimEnd()}
      </SyntaxHighlighter>
    </div>
  );
}

export default CodeBlock;
