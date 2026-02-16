import React from 'react';
import TextareaAutosize from 'react-textarea-autosize';

/** Phase 1: Auto-resize textarea with optional character count and hint */
export function AutoResizeTextarea({
  value,
  onChange,
  placeholder,
  hint,
  maxLength,
  minRows = 3,
  maxRows = 16,
  className = '',
  ...props
}) {
  const len = String(value || '').length;
  const hasCount = maxLength != null;

  return (
    <div className="content-review-field-wrap">
      <TextareaAutosize
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        minRows={minRows}
        maxRows={maxRows}
        className={`content-review-textarea ${className}`}
        {...props}
      />
      <div className="content-review-field-footer">
        {hint && <span className="content-review-field-hint">{hint}</span>}
        {hasCount && (
          <span className={`content-review-char-count ${len > maxLength ? 'over' : ''}`}>
            {len} / {maxLength}
          </span>
        )}
      </div>
    </div>
  );
}

/** Phase 1: Input with character count */
export function CharCountInput({
  value,
  onChange,
  placeholder,
  maxLength = 100,
  className = '',
  ...props
}) {
  const len = String(value || '').length;

  return (
    <div className="content-review-field-wrap">
      <input
        type="text"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        className={`content-review-input ${className}`}
        {...props}
      />
      <div className="content-review-field-footer">
        <span className={`content-review-char-count ${len > maxLength * 0.9 ? 'near' : ''}`}>
          {len} / {maxLength}
        </span>
      </div>
    </div>
  );
}
