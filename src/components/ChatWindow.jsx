import React from 'react';
import MessageBubble from './MessageBubble.jsx';
import LoadingDots from './LoadingDots.jsx';
import './ChatWindow.css';

function ChatWindow({ messages, loading, bottomRef, onSuggestionClick }) {
  return (
    <div className="chat-window">
      {messages.length === 0 && !loading ? (
        <div className="empty-state">
          <div className="empty-icon">✦</div>
          <h2 className="empty-title">What can I help you with?</h2>
          <p className="empty-sub">Ask me anything — code, ideas, analysis, writing, and more.</p>
          <div className="suggestion-chips">
            {['Explain quantum computing', 'Write a Python script', 'Give me a meal plan'].map((s) => (
              <span key={s} className="chip" onClick={() => onSuggestionClick?.(s)}>{s}</span>
            ))}
          </div>
        </div>
      ) : (
        <div className="messages-list">
          {messages.map((msg, i) => (
            <MessageBubble key={i} message={msg} />
          ))}
          {loading && <LoadingDots />}
          <div ref={bottomRef} />
        </div>
      )}
    </div>
  );
}

export default ChatWindow;
