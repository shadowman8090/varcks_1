import { createContext, useContext, useState } from 'react';
import { generateConversationId } from '../utils/api';

const AppContext = createContext();

export function AppProvider({ children }) {
  // Generate a conversation ID for this session
  const [conversationId] = useState(() => generateConversationId());
  
  const [chatNodes, setChatNodes] = useState([
    {
      id: '1',
      position: { x: 400, y: 300 },
      isActive: true,
      isSelected: false,
      selectedModel: 'gpt-4',
      messages: [
        {
          id: '1',
          type: 'user',
          content: 'Create a modern landing page for a SaaS product',
          timestamp: new Date()
        },
        {
          id: '2',
          type: 'ai',
          content: 'I\'ll help you create a modern SaaS landing page. Let me start with a clean hero section, feature highlights, and a compelling CTA.',
          timestamp: new Date()
        }
      ]
    }
  ]);
  
  const [currentView, setCurrentView] = useState('home');

  const addNewChat = () => {
    const newChat = {
      id: Date.now().toString(),
      position: { x: 300 + Math.random() * 400, y: 200 + Math.random() * 300 },
      isActive: true,
      isSelected: false,
      selectedModel: 'gpt-4',
      messages: [
        {
          id: '1',
          type: 'ai',
          content: 'Hello! I\'m ready to help you create something amazing. What would you like to build?',
          timestamp: new Date()
        }
      ]
    };
    
    setChatNodes(prev => [
      ...prev.map(node => ({ ...node, isActive: false, isSelected: false })),
      newChat
    ]);
  };

  const duplicateSelectedChat = () => {
    const selectedNode = chatNodes.find(node => node.isSelected);
    if (!selectedNode) return;

    const newNode = {
      id: Date.now().toString(),
      position: {
        x: selectedNode.position.x + 150,
        y: selectedNode.position.y + 50
      },
      isActive: true,
      isSelected: false,
      selectedModel: selectedNode.selectedModel,
      messages: [...selectedNode.messages],
      parentId: selectedNode.id
    };

    setChatNodes(prev => [
      ...prev.map(node => ({ ...node, isActive: false, isSelected: false })),
      newNode
    ]);
  };

  // Duplicate a specific chat by ID (used by per-card copy button)
  const duplicateChat = (chatId) => {
    const source = chatNodes.find(node => node.id === chatId);
    if (!source) return;

    const newNode = {
      id: Date.now().toString(),
      position: {
        x: source.position.x + 150,
        y: source.position.y + 50
      },
      isActive: true,
      isSelected: false,
      selectedModel: source.selectedModel,
      messages: [...source.messages],
      parentId: source.id
    };

    setChatNodes(prev => [
      ...prev.map(node => ({ ...node, isActive: false, isSelected: false })),
      newNode
    ]);
  };

  // Delete a specific chat by ID
  const deleteChat = (chatId) => {
    setChatNodes(prev => prev.filter(node => node.id !== chatId));
  };

  const updateChatPosition = (id, position) => {
    setChatNodes(prev => 
      prev.map(node => 
        node.id === id ? { ...node, position } : node
      )
    );
  };

  const addMessage = (chatId, message) => {
    setChatNodes(prev =>
      prev.map(node =>
        node.id === chatId
          ? { ...node, messages: [...node.messages, message] }
          : node
      )
    );
  };

  const setActiveChat = (chatId) => {
    setChatNodes(prev =>
      prev.map(node => ({
        ...node,
        isActive: node.id === chatId
      }))
    );
  };

  const setSelectedChat = (chatId) => {
    setChatNodes(prev =>
      prev.map(node => ({
        ...node,
        isSelected: node.id === chatId
      }))
    );
  };

  const clearSelection = () => {
    setChatNodes(prev =>
      prev.map(node => ({
        ...node,
        isSelected: false
      }))
    );
  };

  const getSelectedChat = () => {
    return chatNodes.find(node => node.isSelected);
  };

  const updateChatModel = (chatId, model) => {
    setChatNodes(prev =>
      prev.map(node =>
        node.id === chatId
          ? { ...node, selectedModel: model }
          : node
      )
    );
  };

  return (
    <AppContext.Provider value={{
      conversationId,
      chatNodes,
      setChatNodes,
      currentView,
      setCurrentView,
      addNewChat,
      duplicateSelectedChat,
      duplicateChat,
      deleteChat,
      updateChatPosition,
      addMessage,
      setActiveChat,
      setSelectedChat,
      clearSelection,
      getSelectedChat,
      updateChatModel
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
