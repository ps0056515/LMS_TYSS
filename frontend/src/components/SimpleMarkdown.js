/**
 * Minimal markdown renderer — headers (with ids for anchor links), code blocks, inline code, bold, lists.
 */
import React from 'react';

function slugify(text) {
  return (text || '')
    .replace(/[^a-z0-9\s-]/gi, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase() || 'section';
}

export function SimpleMarkdown({ content }) {
  if (!content) return null;

  const lines = content.split('\n');
  const nodes = [];
  let i = 0;
  let codeBlock = null;
  let listItems = null;
  let listType = null;

  const flushList = () => {
    if (listItems && listItems.length > 0) {
      const Tag = listType === 'ul' ? 'ul' : 'ol';
      nodes.push(<Tag key={i} className="md-list">{listItems.map((li, k) => <li key={k}>{formatInline(li)}</li>)}</Tag>);
    }
    listItems = null;
    listType = null;
  };

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith('```')) {
      flushList();
      if (codeBlock) {
        nodes.push(
          <pre key={i} className="md-code-block">
            <code>{codeBlock}</code>
          </pre>
        );
        codeBlock = null;
        i++;
        continue;
      }
      codeBlock = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeBlock.push(lines[i]);
        i++;
      }
      i++;
      continue;
    }

    if (codeBlock) {
      codeBlock.push(line);
      i++;
      continue;
    }

    if (line.match(/^[-*]\s+/)) {
      if (listType !== 'ul') {
        flushList();
        listItems = [];
        listType = 'ul';
      }
      listItems.push(line.replace(/^[-*]\s+/, ''));
    } else if (line.match(/^\d+\.\s+/)) {
      if (listType !== 'ol') {
        flushList();
        listItems = [];
        listType = 'ol';
      }
      listItems.push(line.replace(/^\d+\.\s+/, ''));
    } else if (line.includes('|')) {
      flushList();
      const tableRows = [];
      while (i < lines.length && lines[i].includes('|')) {
        const row = lines[i].trim().split('|').map((c) => c.trim()).filter(Boolean);
        const isSeparator = row.length > 0 && row.every((c) => /^-+$/.test(c));
        if (!isSeparator && row.length > 0) tableRows.push(row);
        i++;
      }
      if (tableRows.length > 0) {
        nodes.push(
          <div key={i} className="md-table-wrap">
            <table className="md-table">
              <thead>
                <tr>{tableRows[0].map((c, k) => <th key={k}>{formatInline(c)}</th>)}</tr>
              </thead>
              <tbody>
                {tableRows.slice(1).map((row, ri) => (
                  <tr key={ri}>{row.map((c, k) => <td key={k}>{formatInline(c)}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
      continue;
    } else {
      flushList();
      if (line.startsWith('# ')) {
        nodes.push(<h1 key={i}>{formatInline(line.slice(2))}</h1>);
      } else if (line.startsWith('## ')) {
        const text = line.slice(3);
        const id = slugify(text);
        nodes.push(<h2 key={i} id={id}>{formatInline(text)}</h2>);
      } else if (line.startsWith('### ')) {
        const text = line.slice(4);
        const id = slugify(text);
        nodes.push(<h3 key={i} id={id}>{formatInline(text)}</h3>);
      } else if (line.trim() === '') {
        nodes.push(<br key={i} />);
      } else {
        nodes.push(<p key={i}>{formatInline(line)}</p>);
      }
    }
    i++;
  }

  flushList();
  if (codeBlock) {
    nodes.push(
      <pre key="tail" className="md-code-block">
        <code>{codeBlock.join('\n')}</code>
      </pre>
    );
  }

  return <div className="simple-markdown">{nodes}</div>;
}

export function extractHeadings(content) {
  if (!content) return [];
  const headings = [];
  const lines = content.split('\n');
  for (const line of lines) {
    if (line.startsWith('## ')) headings.push({ level: 2, text: line.slice(3), id: slugify(line.slice(3)) });
    else if (line.startsWith('### ')) headings.push({ level: 3, text: line.slice(4), id: slugify(line.slice(4)) });
  }
  return headings;
}

function formatInline(text) {
  const parts = [];
  let rest = text;
  let key = 0;

  while (rest.length) {
    const bold = rest.match(/\*\*(.+?)\*\*/);
    const code = rest.match(/`([^`]+)`/);

    let match = null;
    let type = null;
    let idx = rest.length;

    if (bold && bold.index < idx) {
      match = bold;
      type = 'bold';
      idx = bold.index;
    }
    if (code && code.index < idx) {
      match = code;
      type = 'code';
      idx = code.index;
    }

    if (match) {
      if (idx > 0) {
        parts.push(<span key={key++}>{rest.slice(0, idx)}</span>);
      }
      if (type === 'bold') {
        parts.push(<strong key={key++}>{match[1]}</strong>);
      } else {
        parts.push(<code key={key++} className="md-inline-code">{match[1]}</code>);
      }
      rest = rest.slice(idx + match[0].length);
    } else {
      parts.push(<span key={key++}>{rest}</span>);
      break;
    }
  }

  return parts;
}
