import React, { useState, useRef, useEffect } from 'react';
import './PromptInput.css';

function PromptInput({ onSubmit, loading, value, onChange }) {
  const textareaRef = useRef(null);

  useEffect(() => {
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = 'auto';
      ta.style.height = Math.min(ta.scrollHeight, 160) + 'px';
    }
  }, [value]);

  const handleSubmit = () => {
    if (!value.trim() || loading) return;
    onSubmit(value.trim());
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="input-wrapper">
      <textarea
        ref={textareaRef}
        className="prompt-textarea"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask anything... (Enter to send, Shift+Enter for newline)"
        rows={1}
        disabled={loading}
      />
      <button
        className={`send-btn ${loading ? 'send-btn--loading' : ''}`}
        onClick={handleSubmit}
        disabled={!value.trim() || loading}
        aria-label="Send message"
      >
        {loading ? (
          <span className="send-spinner" />
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        )}
      </button>
    </div>
  );
}

export default PromptInput;
