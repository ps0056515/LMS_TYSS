import React from 'react';

function MarkdownTable({ source }) {
  if (!source || typeof source !== 'string') return null;
  const raw = source.trim();
  if (!raw) return null;
  const lines = raw.split(/\r?\n/).filter((l) => l.trim());
  const parseRow = (line) => {
    const parts = line.split('|').map((c) => c.trim().replace(/\\\|/g, '|'));
    return (parts[0] === '' && parts[parts.length - 1] === '') ? parts.slice(1, -1) : parts;
  };
  const rows = lines.map(parseRow).filter((cells) => cells.some((c) => c));
  if (rows.length === 0) return <pre className="table-fallback">{raw}</pre>;
  const isSep = (cells) => cells.every((c) => /^[-:\s]+$/.test(c));
  const [first, second, ...rest] = rows;
  const hasSep = second && isSep(second);
  const useHeader = first && (hasSep || rows.length > 1);
  const header = useHeader ? first : null;
  const bodyRows = hasSep ? rest : (useHeader ? [second, ...rest].filter(Boolean) : rows);
  const colCount = Math.max(...rows.map((r) => r.length), 1);
  return (
    <div className="lesson-table-wrapper">
      <table className="lesson-content-table">
        {header?.length > 0 && (
          <thead>
            <tr>
              {header.map((h, i) => (
                <th key={i}>{h}</th>
              ))}
              {header.length < colCount && Array.from({ length: colCount - header.length }).map((_, i) => (
                <th key={`h-${i}`} />
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {bodyRows.map((cells, ri) => (
            <tr key={ri}>
              {cells.map((c, ci) => (
                <td key={ci}>{c}</td>
              ))}
              {cells.length < colCount && Array.from({ length: colCount - cells.length }).map((_, i) => (
                <td key={`c-${i}`} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MarkdownTable;
