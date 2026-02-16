import React from 'react';
import MdEditor from '@uiw/react-md-editor';
import '@uiw/react-md-editor/markdown-editor.css';
import '@uiw/react-markdown-preview/markdown.css';

/** Phase 2: Markdown editor with edit/preview toggle */
export default function MarkdownEditor({ value, onChange, placeholder, minHeight = 120 }) {
  return (
    <div className="content-review-markdown-editor" data-color-mode="light">
      <MdEditor
        value={value || ''}
        onChange={(v) => onChange(v || '')}
        placeholder={placeholder}
        height={minHeight}
        preview="live"
        hideToolbar={false}
        visibleDragbar={false}
      />
    </div>
  );
}
