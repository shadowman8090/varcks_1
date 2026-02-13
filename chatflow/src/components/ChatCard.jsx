import React, { useState, useRef, useEffect } from "react";
import { Send, Bot, User, GripVertical, Copy, Trash2 } from "lucide-react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Card } from "../ui/Card";
import { ScrollArea } from "../ui/ScrollArea";
import { Select } from "../ui/Select";
import { useApp } from "./AppContext";
import { sendChatRequest } from "../utils/api";

const AI_MODELS = [
  { value: 'gpt-4', label: 'GPT-4', provider: 'OpenAI', color: '#10b981' },
  { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo', provider: 'OpenAI', color: '#10b981' },
  { value: 'claude-3', label: 'Claude 3', provider: 'Anthropic', color: '#f59e0b' },
  { value: 'claude-2', label: 'Claude 2', provider: 'Anthropic', color: '#f59e0b' },
  { value: 'gemini-pro', label: 'Gemini Pro', provider: 'Google', color: '#3b82f6' },
  { value: 'llama-2', label: 'Llama 2', provider: 'Meta', color: '#8b5cf6' },
  { value: 'mixtral-8x7b', label: 'Mixtral 8x7B', provider: 'Mistral', color: '#ef4444' },
  { value: 'palm-2', label: 'PaLM 2', provider: 'Google', color: '#3b82f6' },
  { value: 'auto', label: 'Auto', provider: 'Best', color: '#6366f1' }
];

export function ChatCard({ chatNode, onSetActive, onUpdatePosition, onSetSelected }) {
  const { conversationId, addMessage, updateChatModel, duplicateChat, deleteChat } = useApp();
  const [inputValue, setInputValue] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isLoading, setIsLoading] = useState(false);
  const cardRef = useRef(null);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    // Add user message to UI immediately
    addMessage(chatNode.id, userMessage);
    onSetActive(chatNode.id);

    const userInput = inputValue;
    setInputValue('');
    setIsLoading(true);

    try {
      // Send message and get AI response in one call
      const aiResponseData = await sendChatRequest({
        convId: [conversationId],
        chatId: chatNode.id,
        query: userInput,
        model: chatNode.selectedModel,
        isPowerMode: false,
      });

      const aiResponse = {
        id: aiResponseData.id || (Date.now() + 1).toString(),
        type: 'ai',
        content: aiResponseData.response || aiResponseData.content || aiResponseData.message || "I received your message but couldn't generate a proper response.",
        timestamp: new Date(aiResponseData.timestamp || Date.now())
      };

      // Add AI response to UI
      addMessage(chatNode.id, aiResponse);

    } catch (error) {
      console.error('Error in chat communication:', error);
      
      // Fallback to local response if API fails
      const fallbackResponse = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: `Sorry, I'm having trouble connecting to the server. Here's a local response: ${generateSimpleResponse(userInput, chatNode.selectedModel)}`,
        timestamp: new Date()
      };
      
      addMessage(chatNode.id, fallbackResponse);
    } finally {
      setIsLoading(false);
    }
  };

  const generateSimpleResponse = (input, model) => {
    const modelResponses = {
      'gpt-4': [
        "As GPT-4, I'll provide a comprehensive analysis of your request.",
        "I'll leverage my advanced reasoning capabilities to help you with this.",
        "Let me break this down systematically using my enhanced understanding.",
      ],
      'gpt-3.5-turbo': [
        "I understand your request. Let me help you with that efficiently.",
        "Great idea! I'll work on implementing that for you quickly.",
        "That's an interesting approach. Here's what I think...",
      ],
      'claude-3': [
        "As Claude, I'm happy to help you with this thoughtful request.",
        "I'll approach this with careful consideration and attention to detail.",
        "Let me provide you with a well-reasoned response to your query.",
      ],
      'claude-2': [
        "I'm Claude 2, and I'll help you explore this idea thoroughly.",
        "This is an interesting challenge. Let me think through it step by step.",
        "I appreciate your question and will provide a detailed response.",
      ],
      'gemini-pro': [
        "As Gemini Pro, I'll use my multimodal capabilities to assist you.",
        "I can help you with this using my advanced Google AI technology.",
        "Let me leverage my training to provide you with the best solution.",
      ],
      'llama-2': [
        "As Llama 2, I'll provide an open and helpful response.",
        "I'm here to assist you with this request using my Meta training.",
        "Let me help you with this using my community-focused approach.",
      ],
      'mixtral-8x7b': [
        "As Mixtral, I'll use my mixture of experts to tackle this problem.",
        "I'll apply my efficient architecture to provide you with a great solution.",
        "Let me help you with the specialized knowledge from my expert models.",
      ],
      'palm-2': [
        "As PaLM 2, I'll use my reasoning abilities to help you.",
        "I'll leverage my Google training to provide you with accurate information.",
        "Let me assist you with this using my advanced language understanding.",
      ],
      'auto': [
        "I'll automatically select the best model for your query.",
        "Using the most suitable AI model to provide you with an optimal response.",
        "Analyzing your request and choosing the best approach to help you.",
      ]
    };
    const responses = modelResponses[model] || modelResponses['auto'];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleMouseDown = (e) => {
    e.stopPropagation();

    if (e.target.closest('.drag-handle')) {
      setIsDragging(true);
      onSetActive(chatNode.id);

      const rect = cardRef.current?.getBoundingClientRect();
      if (rect) {
        setDragOffset({
          x: e.clientX - rect.left - rect.width / 2,
          y: e.clientY - rect.top - rect.height / 2
        });
      }
    }
  };

  const handleCardClick = (e) => {
    e.stopPropagation();
    onSetSelected(chatNode.id);
    onSetActive(chatNode.id);
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isDragging) {
        const newPosition = {
          x: e.clientX - dragOffset.x,
          y: e.clientY - dragOffset.y
        };
        onUpdatePosition(chatNode.id, newPosition);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset, chatNode.id, onUpdatePosition]);

  const currentModel = AI_MODELS.find(m => m.value === chatNode.selectedModel) || AI_MODELS[0];

  return (
    <div
      ref={cardRef}
      className="absolute"
      style={{
        left: chatNode.position.x,
        top: chatNode.position.y,
        transform: 'translate(-50%, -50%)',
        zIndex: chatNode.isActive ? 20 : 10
      }}
      onMouseDown={handleMouseDown}
      onClick={handleCardClick}
    >
      <Card
        className={`chat-card bg-white shadow-lg rounded-2xl w-80 h-[440px] cursor-pointer ${
          chatNode.isActive ? 'active-chat' : ''
        } ${
          chatNode.isSelected ? 'ring-2 ring-green-500 ring-opacity-50' : ''
        } ${
          isDragging ? 'cursor-grabbing' : ''
        }`}
      >
        {/* Header */}
        <div className="p-4 border-b space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${
                chatNode.parentId ? 'bg-green-400' : 'bg-blue-400'
              }`}></div>
              <span className="text-sm text-gray-500">
                {chatNode.parentId ? 'Linked Chat' : 'AI Chat'} #{chatNode.id}
              </span>
            </div>
            <div className="flex items-center gap-1">
              {/* Copy and Delete controls */}
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 hover:bg-gray-100 text-gray-500"
                onClick={(e) => { e.stopPropagation(); duplicateChat(chatNode.id); }}
                title="Duplicate chat"
              >
                <Copy className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 hover:bg-red-50 text-red-500"
                onClick={(e) => { e.stopPropagation(); deleteChat(chatNode.id); }}
                title="Delete chat"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 hover:bg-gray-100 text-gray-400 drag-handle cursor-grab"
              >
                <GripVertical className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Model Selection */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: currentModel.color }}
              ></div>
              <span className="text-xs text-gray-500">Model:</span>
            </div>
            <Select
              options={AI_MODELS}
              value={chatNode.selectedModel}
              onChange={(value) => updateChatModel(chatNode.id, value)}
              placeholder="Select model"
              className="flex-1 text-xs"
            />
          </div>
        </div>

        {/* Chat History */}
        <ScrollArea className="flex-1 p-4" style={{ height: 'calc(440px - 120px - 80px)' }}>
          <div className="space-y-3">
            {chatNode.messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-2 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.type === 'ai' && (
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: currentModel.color }}
                  >
                    <Bot className="h-3 w-3 text-white" />
                  </div>
                )}

                <div
                  className={`max-w-[70%] p-2 rounded-lg text-sm ${
                    message.type === 'user'
                      ? 'bg-blue-500 text-white rounded-br-sm'
                      : 'bg-gray-100 text-gray-900 rounded-bl-sm'
                  }`}
                >
                  {message.content}
                </div>

                {message.type === 'user' && (
                  <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="h-3 w-3 text-gray-600" />
                  </div>
                )}
              </div>
            ))}
            
            {/* Loading indicator */}
            {isLoading && (
              <div className="flex gap-2 justify-start">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: currentModel.color }}
                >
                  <Bot className="h-3 w-3 text-white" />
                </div>
                <div className="bg-gray-100 text-gray-900 rounded-lg rounded-bl-sm p-2 text-sm">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Input Bar */}
        <div className="p-4 border-t">
          <div className="flex gap-2">
            <Input
              placeholder="Type your message..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSend()}
              onFocus={() => onSetActive(chatNode.id)}
              className="flex-1 text-sm"
              disabled={isLoading}
            />
            <Button
              size="icon"
              onClick={handleSend}
              disabled={isLoading || !inputValue.trim()}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
