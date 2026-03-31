import React, { useState, useEffect, useRef } from 'react';
import ChatWindow from './components/ChatWindow.jsx';
import PromptInput from './components/PromptInput.jsx';
import './App.css';

const STORAGE_KEY = 'ai_chat_history';

function App() {
  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (prompt) => {
    if (!prompt.trim() || loading) return;

    setInputValue('');
    
    const userMessage = { role: 'user', content: prompt };
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Failed to get a response.');

      setMessages([...updatedMessages, data.reply]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    setError(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div className="app-layout">
      <header className="header">
        <div className="header-brand">
          <div className="header-orb" />
          <span className="header-title">NeuralChat</span>
        </div>
        {messages.length > 0 && (
          <button className="clear-btn" onClick={clearChat}>
            Clear
          </button>
        )}
      </header>

      <main className="chat-area">
        <ChatWindow messages={messages} loading={loading} bottomRef={bottomRef} onSuggestionClick={setInputValue} />
        {error && (
          <div className="error-banner" role="alert">
            ⚠ {error}
          </div>
        )}
      </main>

      <footer className="input-footer">
        <PromptInput onSubmit={sendMessage} loading={loading} value={inputValue} onChange={setInputValue} />
      </footer>
    </div>
  );
}

export default App;
