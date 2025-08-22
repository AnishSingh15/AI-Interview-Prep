import React from 'react';
import MessageList from './MessageList';
import MessageForm from './MessageForm';
import { useChat } from '../contexts/ChatContext';

const ChatContainer = () => {
  const { clearMessages, messages } = useChat();

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h1>🎯 Interview Prep Chat</h1>
        <p>Practice with AI for your React, Python, Django interviews!</p>
        {messages.length > 0 && (
          <button onClick={clearMessages} className="clear-button">
            Clear Chat
          </button>
        )}
      </div>
      
      <MessageList />
      <MessageForm />
    </div>
  );
};

export default ChatContainer;
