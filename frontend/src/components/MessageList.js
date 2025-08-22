import React from 'react';
import { useChat } from '../contexts/ChatContext';

const MessageList = () => {
  const { messages, loading } = useChat();

  if (messages.length === 0 && !loading) {
    return (
      <div className="message-list">
        <div className="welcome-message">
          <h3>👋 Welcome to Interview Prep Chat!</h3>
          <p>Ask me anything about React, Python, or Django REST Framework</p>
        </div>
      </div>
    );
  }

  return (
    <div className="message-list">
      {messages.map((message) => (
        <div key={message.id} className="message-bubble">
          <div className="user-message">
            <strong>You:</strong> {message.user_message}
          </div>
          <div className="ai-response">
            <strong>🤖 AI Coach:</strong> {message.ai_response}
          </div>
          <div className="message-time">
            {new Date(message.created_at).toLocaleTimeString()}
          </div>
        </div>
      ))}
      
      {loading && (
        <div className="loading-message">
          <div className="typing-indicator">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <p>AI is thinking...</p>
        </div>
      )}
    </div>
  );
};

export default MessageList;
