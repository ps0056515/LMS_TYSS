import React, { useEffect, useRef } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';

/** Phase 3: Rich text editor (Tiptap) with toolbar + Markdown shortcuts. StarterKit includes: # for headings, ** for bold, etc. */
export default function RichTextEditor({ value, onChange, placeholder }) {
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const toContent = (v) => {
    const s = String(v || '').trim();
    if (!s) return '';
    if (s.startsWith('<') && s.includes('>')) return s;
    return `<p>${s}</p>`;
  };

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({ placeholder: placeholder || 'Write your lesson description...' })
    ],
    content: toContent(value),
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      onChangeRef.current?.(html);
    }
  });

  useEffect(() => {
    if (!editor) return;
    const next = toContent(value);
    const current = editor.getHTML();
    if (current !== next) {
      editor.commands.setContent(next, false);
    }
  }, [editor, value]);

  if (!editor) return null;

  return (
    <div className="content-review-rich-editor">
      <div className="content-review-rich-toolbar">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={editor.isActive('bold') ? 'active' : ''}
          title="Bold (Ctrl+B)"
        >
          B
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={editor.isActive('italic') ? 'active' : ''}
          title="Italic (Ctrl+I)"
        >
          I
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={editor.isActive('bulletList') ? 'active' : ''}
          title="Bullet list"
        >
          •
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={editor.isActive('orderedList') ? 'active' : ''}
          title="Numbered list"
        >
          1.
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          className={editor.isActive('codeBlock') ? 'active' : ''}
          title="Code block"
        >
          &lt;/&gt;
        </button>
      </div>
      <div className="content-review-rich-content">
        <EditorContent editor={editor} />
      </div>
      <p className="content-review-rich-hint">
        Tip: Use **bold**, *italic*, # heading, - for bullets
      </p>
    </div>
  );
}
