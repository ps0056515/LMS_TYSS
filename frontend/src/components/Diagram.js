import React, { useEffect, useState } from 'react';
import mermaid from 'mermaid';
import './Diagram.css';

/**
 * Renders diagrams from multiple sources:
 * - mermaid: Mermaid flowchart/sequence syntax (renders to SVG)
 * - imageUrl: External image URL
 * - svg: Raw SVG string
 * - ascii / string: Legacy ASCII art (improved styling, responsive)
 */
function Diagram({ diagram, caption, className = '' }) {
  const [mermaidError, setMermaidError] = useState(null);
  const [mermaidSvg, setMermaidSvg] = useState(null);

  useEffect(() => {
    if (!diagram) return;
    const mermaidSrc = typeof diagram === 'object' ? diagram.mermaid : null;
    if (!mermaidSrc) return;

    mermaid.initialize({
      startOnLoad: false,
      theme: 'neutral',
      securityLevel: 'strict',
      flowchart: { useMaxWidth: true, htmlLabels: true }
    });

    const id = `mermaid-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    mermaid
      .render(id, mermaidSrc)
      .then(({ svg }) => {
        setMermaidSvg(svg);
        setMermaidError(null);
      })
      .catch((err) => {
        setMermaidError(err.message);
        setMermaidSvg(null);
      });
  }, [diagram]);

  if (!diagram) return null;

  const diagramObj = typeof diagram === 'object' ? diagram : null;
  const asciiFallback =
    typeof diagram === 'string'
      ? diagram
      : diagramObj?.ascii || diagramObj?.fallback || '';

  if (diagramObj?.imageUrl) {
    return (
      <figure className={`diagram diagram-image ${className}`}>
        <img
          src={diagramObj.imageUrl}
          alt={caption || 'Diagram'}
          className="diagram-img"
        />
        {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
      </figure>
    );
  }

  if (diagramObj?.svg) {
    return (
      <figure className={`diagram diagram-svg ${className}`}>
        <div
          className="diagram-svg-inner"
          dangerouslySetInnerHTML={{ __html: diagramObj.svg }}
        />
        {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
      </figure>
    );
  }

  if (diagramObj?.mermaid) {
    if (mermaidError) {
      return (
        <figure className={`diagram diagram-fallback ${className}`}>
          <pre className="diagram-ascii">{asciiFallback || 'Diagram could not be rendered.'}</pre>
          {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
        </figure>
      );
    }
    if (mermaidSvg) {
      return (
        <figure className={`diagram diagram-mermaid ${className}`}>
          <div
            className="diagram-mermaid-inner"
            dangerouslySetInnerHTML={{ __html: mermaidSvg }}
          />
          {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
        </figure>
      );
    }
    return (
      <figure className={`diagram diagram-loading ${className}`}>
        <div className="diagram-spinner" aria-hidden="true" />
        <p>Loading diagram…</p>
      </figure>
    );
  }

  return (
    <figure className={`diagram diagram-ascii-figure ${className}`}>
      <pre className="diagram-ascii">{asciiFallback}</pre>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

export default Diagram;
