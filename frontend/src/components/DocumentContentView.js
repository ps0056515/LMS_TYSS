/**
 * Renders lesson content as a flowing document: headings, paragraphs,
 * lists, tables, diagrams in order. Supports both contentBlocks (new format)
 * and legacy lesson fields (mapped to blocks).
 */
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Diagram from './Diagram';
import CodeBlock from './CodeBlock';
import MarkdownTable from './MarkdownTable';
import aiService from '../services/aiService';
import { getVideoEmbed } from '../utils/videoUtils';
import './DocumentContentView.css';

/** Detect if table is term | definition pairs (2 columns, many rows) */
function isTermDefinitionTable(source) {
  if (!source || typeof source !== 'string') return false;
  const lines = source.trim().split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) return false;
  const first = lines[0].split('|').map((c) => c.trim()).filter(Boolean);
  const sep = lines[1];
  const hasTwoCols = first.length === 2;
  const hasSep = /^\s*[-|:\s]+\s*\|?\s*[-|:\s]+\s*$/.test(sep || '');
  return hasTwoCols && (hasSep || lines.length >= 3);
}


/**
 * Convert legacy lesson data to contentBlocks for display.
 * Order matches natural reading flow.
 */
export function lessonToContentBlocks(lessonData, options = {}) {
  if (!lessonData) return [];
  const blocks = [];
  const { hideScenario } = options;

  // Use contentBlocks if present (new parser output), then append video section
  if (lessonData.contentBlocks?.length) {
    const base = [...lessonData.contentBlocks];
    const videoUrl = lessonData.videoUrl || options.dayData?.videoUrl || options.dayData?.lessons?.[0]?.videoUrl;
    const skillPath = options.dayData?.skillPath || options.dayData?.technology;
    base.push({ type: 'heading', level: 3, text: '🎬 Video' });
    if (videoUrl) {
      base.push({
        type: 'video',
        url: videoUrl,
        playlistIndex: lessonData.videoPlaylistIndex ?? options.dayData?.lessons?.[0]?.videoPlaylistIndex,
        startSeconds: lessonData.videoStartSeconds
      });
    } else {
      base.push({
        type: 'videoLink',
        url: skillPath ? `/app/videos?track=${encodeURIComponent(skillPath)}` : '/app/videos',
        label: 'Browse videos for this course'
      });
    }
    return base;
  }

  // Map legacy fields to blocks
  if (lessonData.prerequisites?.length) {
    blocks.push({ type: 'heading', level: 3, text: '📌 Prerequisites' });
    blocks.push({
      type: 'list',
      items: lessonData.prerequisites.map((p) => `Lesson ${p}`)
    });
  }

  const desc = lessonData.descriptionLong || lessonData.description;
  if (desc && desc !== lessonData.title) {
    const paras = desc.split(/\n\n+/).filter(Boolean);
    paras.forEach((p) => blocks.push({ type: 'paragraph', text: p }));
  }

  if (lessonData.scenario && !hideScenario) {
    blocks.push({ type: 'heading', level: 3, text: '📖 Scenario' });
    blocks.push({ type: 'paragraph', text: lessonData.scenario });
  }

  if (lessonData.keyPoints?.length) {
    blocks.push({ type: 'heading', level: 3, text: '🎯 Learning Objectives' });
    blocks.push({ type: 'objectives', items: lessonData.keyPoints });
  }

  if (lessonData.termDefinitions?.length) {
    lessonData.termDefinitions.forEach((td) => {
      blocks.push({ type: 'termDefinition', term: td.term, definition: td.definition });
    });
  }

  if (lessonData.tableContent?.length) {
    lessonData.tableContent.forEach((item) => {
      const raw = (item || '').trim();
      const whiteboardMatch = raw.match(/^Whiteboard\s*:\s*(.+?)\n-{2,}\n([\s\S]*)/i);
      if (whiteboardMatch) {
        blocks.push({
          type: 'whiteboardSection',
          title: whiteboardMatch[1].trim(),
          content: whiteboardMatch[2].trim()
        });
      } else if (raw && !raw.startsWith('Whiteboard:')) {
        blocks.push({ type: 'table', source: item, isTermDef: isTermDefinitionTable(item) });
      }
    });
  }

  if (lessonData.whiteboardSections?.length) {
    lessonData.whiteboardSections.forEach((wb) => {
      blocks.push({ type: 'whiteboardSection', title: wb.title, content: wb.content });
    });
  }

  if (lessonData.whiteboardDiagram && !lessonData.whiteboardSections?.length) {
    blocks.push({ type: 'heading', level: 3, text: '📐 Whiteboard Diagram' });
    blocks.push({
      type: 'diagram',
      ascii: typeof lessonData.whiteboardDiagram === 'object'
        ? lessonData.whiteboardDiagram?.ascii || JSON.stringify(lessonData.whiteboardDiagram)
        : lessonData.whiteboardDiagram
    });
  }

  // Video section — under whiteboard, available for all courses/subtopics
  const videoUrl = lessonData.videoUrl || options.dayData?.videoUrl || options.dayData?.lessons?.[0]?.videoUrl;
  const skillPath = options.dayData?.skillPath || options.dayData?.technology;
  blocks.push({ type: 'heading', level: 3, text: '🎬 Video' });
  if (videoUrl) {
    blocks.push({
      type: 'video',
      url: videoUrl,
      playlistIndex: lessonData.videoPlaylistIndex ?? options.dayData?.lessons?.[0]?.videoPlaylistIndex,
      startSeconds: lessonData.videoStartSeconds
    });
  } else {
    blocks.push({
      type: 'videoLink',
      url: skillPath ? `/app/videos?track=${encodeURIComponent(skillPath)}` : '/app/videos',
      label: 'Browse videos for this course'
    });
  }

  if (lessonData.codeExamples?.length) {
    lessonData.codeExamples.forEach((ex) => {
      if (ex.lang === 'table' || (ex.title && ex.title.toLowerCase().includes('table'))) {
        blocks.push({ type: 'table', source: ex.code });
      }
    });
  }

  if (lessonData.summary) {
    blocks.push({ type: 'heading', level: 3, text: '📝 Summary' });
    blocks.push({ type: 'paragraph', text: lessonData.summary });
  }

  if (lessonData.pitfalls?.length) {
    blocks.push({ type: 'heading', level: 3, text: '⚠️ Common Pitfalls' });
    blocks.push({ type: 'list', items: lessonData.pitfalls });
  }

  if (lessonData.progressiveLevels?.length) {
    blocks.push({ type: 'heading', level: 3, text: '📈 Progressive Difficulty' });
    blocks.push({
      type: 'list',
      items: lessonData.progressiveLevels.map((l, i) => `Level ${i + 1}: ${l}`)
    });
  }

  if (lessonData.industryContext) {
    blocks.push({ type: 'heading', level: 3, text: '🏢 Industry Context' });
    blocks.push({ type: 'paragraph', text: lessonData.industryContext });
  }

  if (lessonData.canYouExplain) {
    blocks.push({ type: 'heading', level: 3, text: '💬 Can You Explain?' });
    blocks.push({ type: 'paragraph', text: lessonData.canYouExplain });
  }

  if (lessonData.recallPrompt) {
    blocks.push({ type: 'heading', level: 3, text: '🔄 Do You Remember?' });
    blocks.push({ type: 'paragraph', text: lessonData.recallPrompt });
  }

  if (lessonData.reviewCheckpoint) {
    blocks.push({ type: 'heading', level: 3, text: '✓ Review Checkpoint' });
    blocks.push({ type: 'paragraph', text: lessonData.reviewCheckpoint });
  }

  if (lessonData.relatedLessons?.length) {
    blocks.push({ type: 'heading', level: 3, text: '🔗 Related Lessons' });
    blocks.push({
      type: 'list',
      items: lessonData.relatedLessons.map((pid) => `Lesson ${pid}`)
    });
  }

  if (lessonData.extensionPath) {
    blocks.push({ type: 'heading', level: 3, text: '🚀 Want More?' });
    blocks.push({ type: 'paragraph', text: lessonData.extensionPath });
  }

  if (lessonData.peerTeachingPrompt) {
    blocks.push({ type: 'heading', level: 3, text: '👥 Peer Teaching' });
    blocks.push({ type: 'paragraph', text: lessonData.peerTeachingPrompt });
  }

  if (lessonData.keyPoints?.length && !lessonData.recallPrompt) {
    blocks.push({ type: 'heading', level: 3, text: '✓ Check Understanding' });
    blocks.push({
      type: 'recallObjectives',
      items: lessonData.keyPoints
    });
  }

  return blocks;
}

/** Get block indices that serve as scroll targets for each objective (1:1 mapping) */
function getObjectiveTargetIndices(blocks) {
  const objectivesIdx = blocks.findIndex((b) => b.type === 'objectives');
  if (objectivesIdx < 0) return { objectivesIndex: -1, targetBlockIndices: [] };
  const n = blocks[objectivesIdx]?.items?.length || 0;
  if (n === 0) return { objectivesIndex: objectivesIdx, targetBlockIndices: [] };
  const substantive = ['table', 'whiteboardSection', 'paragraph', 'code', 'diagram'];
  const targets = [];
  for (let i = objectivesIdx + 1; i < blocks.length && targets.length < n; i++) {
    if (substantive.includes(blocks[i]?.type)) targets.push(i);
  }
  return { objectivesIndex: objectivesIdx, targetBlockIndices: targets };
}

function ObjectivesBlock({ items, targetIndices, lessonData }) {
  const [explainingIndex, setExplainingIndex] = useState(null);
  const [explanation, setExplanation] = useState('');
  const [explainLoading, setExplainLoading] = useState(false);

  const handleJump = (i) => {
    const el = document.getElementById(`objective-target-${i}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleExplain = async (i, text) => {
    if (explainingIndex === i && explanation) {
      setExplainingIndex(null);
      setExplanation('');
      return;
    }
    setExplainingIndex(i);
    setExplanation('');
    setExplainLoading(true);
    try {
      const lessonContext = lessonData
        ? `Lesson: ${lessonData.title}. ${lessonData.description || ''}. Content: ${[
            lessonData.summary,
            (lessonData.tableContent || []).join(' ').slice(0, 500)
          ].filter(Boolean).join(' ')}`
        : '';
      const result = await aiService.explainObjective(text, lessonContext);
      setExplanation(result || 'Could not generate explanation.');
    } catch (err) {
      setExplanation(err?.message || 'Failed to load explanation. Try again.');
    } finally {
      setExplainLoading(false);
    }
  };

  if (!items?.length) return null;
  return (
    <ul className="doc-block-objectives">
      {items.map((item, i) => (
        <li key={i} className="doc-objective-item">
          <span className="doc-objective-text">{item}</span>
          <span className="doc-objective-actions">
            {targetIndices[i] !== undefined && (
              <button
                type="button"
                className="doc-objective-jump"
                onClick={() => handleJump(i)}
                title="Jump to explanation"
              >
                📍 Go to section
              </button>
            )}
            <button
              type="button"
              className="doc-objective-explain"
              onClick={() => handleExplain(i, item)}
              disabled={explainLoading}
              title="AI explains this objective"
            >
              {explainLoading && explainingIndex === i ? '…' : '💡 Explain'}
            </button>
          </span>
          {explainingIndex === i && (
            <div className="doc-objective-explanation">
              {explainLoading ? (
                <span className="doc-objective-loading">Loading…</span>
              ) : (
                <p>{explanation}</p>
              )}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

function BlockRenderer({ block, index, copyToEditor, sectionId, objectiveTargetId }) {
  switch (block.type) {
    case 'heading':
      const Tag = block.level === 2 ? 'h2' : block.level === 4 ? 'h4' : 'h3';
      return (
        <Tag key={index} id={sectionId || undefined} className="doc-block-heading">
          {block.text}
        </Tag>
      );
    case 'paragraph':
      return (
        <p key={index} id={objectiveTargetId} className="doc-block-paragraph">
          {block.text}
        </p>
      );
    case 'list':
      return (
        <ul key={index} className="doc-block-list">
          {block.items?.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    case 'objectives':
      return (
        <ObjectivesBlock
          key={index}
          items={block.items}
          targetIndices={block.targetIndices || []}
          lessonData={block.lessonDataRef}
        />
      );
    case 'recallObjectives':
      return (
        <div key={index} className="doc-block-recall">
          <p className="doc-recall-prompt">Before moving on, can you explain each of these?</p>
          <ul className="doc-recall-list">
            {block.items?.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      );
    case 'termDefinition':
      return (
        <div key={index} id={objectiveTargetId} className="doc-block-term-def">
          <span className="doc-term">{block.term}</span>
          <span className="doc-definition">{block.definition}</span>
        </div>
      );
    case 'table':
      return (
        <div key={index} id={objectiveTargetId} className={`doc-block-table ${block.isTermDef ? 'doc-term-def-table' : ''}`}>
          <MarkdownTable source={block.source} />
        </div>
      );
    case 'whiteboardSection':
      return (
        <div key={index} id={objectiveTargetId} className="doc-block-whiteboard">
          <h4 className="doc-whiteboard-title">{block.title}</h4>
          <pre className="doc-whiteboard-content">{block.content}</pre>
        </div>
      );
    case 'diagram':
      return (
        <div key={index} id={objectiveTargetId} className="doc-block-diagram">
          <Diagram diagram={{ ascii: block.ascii }} />
        </div>
      );
    case 'code':
      return (
        <div key={index} id={objectiveTargetId} className="doc-block-code">
          {block.title && <h4 className="doc-code-title">{block.title}</h4>}
          <CodeBlock code={block.code} language={block.lang} />
          {copyToEditor && (
            <button type="button" onClick={() => copyToEditor(block.code)} className="doc-copy-btn">
              📋 Copy to Editor
            </button>
          )}
        </div>
      );
    case 'video':
      const embed = getVideoEmbed(block.url, {
        playlistIndex: block.playlistIndex,
        startSeconds: block.startSeconds
      });
      if (!embed) return null;
      return (
        <div key={index} className="doc-block-video">
          {embed.type === 'iframe' ? (
            <iframe
              src={embed.src}
              title="Lesson video"
              className="doc-video-embed"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video src={embed.src} controls className="doc-video-embed" />
          )}
          <a href={block.url} target="_blank" rel="noopener noreferrer" className="doc-video-link">
            Open video in new tab ↗
          </a>
        </div>
      );
    case 'videoLink':
      const isInternal = block.url?.startsWith('/');
      return (
        <div key={index} className="doc-block-video-link">
          {isInternal ? (
            <Link to={block.url} className="doc-video-link">
              📹 {block.label || 'Watch video'} ↗
            </Link>
          ) : (
            <a href={block.url} target="_blank" rel="noopener noreferrer" className="doc-video-link">
              📹 {block.label || 'Watch video'} ↗
            </a>
          )}
        </div>
      );
    default:
      return null;
  }
}

export default function DocumentContentView({
  lessonData,
  copyToEditor,
  sections,
  onCheckpoint,
  checkedSections,
  hideScenario,
  dayData
}) {
  let blocks = lessonToContentBlocks(lessonData, { hideScenario, dayData });
  const { objectivesIndex, targetBlockIndices } = getObjectiveTargetIndices(blocks);
  const blockToObjectiveId = new Map();
  targetBlockIndices.forEach((blockIdx, objIdx) => blockToObjectiveId.set(blockIdx, `objective-target-${objIdx}`));
  if (objectivesIndex >= 0 && blocks[objectivesIndex]) {
    blocks = blocks.map((b, i) =>
      i === objectivesIndex
        ? {
            ...b,
            targetIndices: targetBlockIndices,
            lessonDataRef: lessonData
          }
        : b
    );
  }
  if (blocks.length === 0) {
    const fallback = lessonData?.description || lessonData?.title;
    return (
      <div className="document-content-view">
        {fallback && <p className="doc-block-paragraph">{fallback}</p>}
        {!fallback && <p className="doc-empty">No content for this lesson.</p>}
      </div>
    );
  }

  const sectionByIndex = new Map();
  (sections || []).forEach((s) => {
    sectionByIndex.set(s.index, s);
  });
  const sectionEndingAt = (idx) => (sections || []).find((s) => s.endIndex === idx);

  return (
    <article className="document-content-view">
      {blocks.map((block, i) => {
        const sectionEnded = onCheckpoint && sectionEndingAt(i);
        const objectiveTargetId = blockToObjectiveId.get(i);
        return (
          <React.Fragment key={i}>
            <BlockRenderer
              block={block}
              index={i}
              copyToEditor={copyToEditor}
              sectionId={sectionByIndex.get(i)?.id}
              objectiveTargetId={objectiveTargetId}
            />
            {sectionEnded && (
              <div className="doc-checkpoint">
                <button
                  type="button"
                  onClick={() => onCheckpoint(sectionEnded.id)}
                  className={`checkpoint-btn ${checkedSections?.[sectionEnded.id] ? 'checked' : ''}`}
                >
                  {checkedSections?.[sectionEnded.id] ? '✓ Got it' : 'Got it? ✓'}
                </button>
              </div>
            )}
          </React.Fragment>
        );
      })}
    </article>
  );
}
