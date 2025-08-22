import React from 'react';
import { ChatProvider } from './contexts/ChatContext';
import ChatContainer from './components/ChatContainer';
import './App.css';

function App() {
  return (
    <ChatProvider>
      <div className="App">
        <ChatContainer />
      </div>
    </ChatProvider>
  );
}

export default App;
