// You will write the ChatContext here
import React, { createContext, useState, useContext } from 'react';
import axios from 'axios';

const ChatContext = createContext();

export const useChat = () => {
    const context = useContext(ChatContext);
    if (!context) {
        throw new Error('useChat must be used within a ChatProvider');
    }
    return context;
};

export const ChatProvider = ({ children }) => {
    const [messages, setMessages] = useState([]);     // Chat history
    const [loading, setLoading] = useState(false);    // Loading state
    const [error, setError] = useState('');           // Error messages

    const sendMessage = async (userMessage) => {
        if (!userMessage.trim()) return;

        setLoading(true);
        setError('');

        try {
            // Use environment variable for API URL, fallback to localhost:8000
            const apiUrl = process.env.PORT || 'http://localhost:8000';
            console.log('Using API URL:', apiUrl); // For debugging
            
            const response = await axios.post(`${apiUrl}/api/chat/`, {
                message: userMessage
            });
            
            setMessages(prev => [...prev, response.data]);
        } catch (err) {
            console.error('Error sending message:', err);
            setError('Failed to send message. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const clearMessages = () => {
        setMessages([]);
        setError('');
    };

    const value = {
        messages,
        loading,
        error,
        sendMessage,
        clearMessages
    };

    return (
        <ChatContext.Provider value={value}>
            {children}
        </ChatContext.Provider>
    );
};