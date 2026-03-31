import React from 'react';
import './MessageBubble.css';

function MessageBubble({ message }) {
  const isUser = message.role === 'user';

  return (
    <div className={`bubble-row ${isUser ? 'bubble-row--user' : 'bubble-row--ai'}`}>
      <div className={`avatar ${isUser ? 'avatar--user' : 'avatar--ai'}`}>
        {isUser ? 'U' : '✦'}
      </div>
      <div className={`bubble ${isUser ? 'bubble--user' : 'bubble--ai'}`}>
        <pre className="bubble-text">{message.content}</pre>
      </div>
    </div>
  );
}

export default MessageBubble;
