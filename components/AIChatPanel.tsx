import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { Send, X, Bot, Sparkles, ExternalLink } from 'lucide-react';
import { Question } from '../types';
import { GEMINI_GEM_URL } from '../constants';

interface AIChatPanelProps {
  question: Question;
  selectedOption: 'A' | 'B' | 'C' | 'D' | null;
  onClose: () => void;
}

interface Message {
  role: 'user' | 'model';
  text: string;
}

const AIChatPanel: React.FC<AIChatPanelProps> = ({ question, selectedOption, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initialize Chat Session when question changes
  useEffect(() => {
    const initChat = async () => {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        // Context string construction
        const context = `
          You are an expert tutor in Materials Science and Metallurgy. 
          The user is practicing exam questions.
          
          Current Question: "${question.question}"
          Options:
          A: ${question.options.A}
          B: ${question.options.B}
          C: ${question.options.C}
          D: ${question.options.D}
          
          Correct Answer: ${question.correctAnswer}
          Explanation: ${question.explanation}
          
          User's Current Selection: ${selectedOption || "Not answered yet"}
          
          Instructions:
          1. If the user asks for help, explain the concepts clearly.
          2. If the user answered incorrectly, explain why their choice is wrong and the correct one is right, using the provided explanation as a base but expanding on it with examples if needed.
          3. Be encouraging and concise.
          4. Use Markdown for formatting if helpful.
        `;

        const newChat = ai.chats.create({
          model: 'gemini-3-flash-preview',
          config: {
            systemInstruction: context,
          },
        });

        setChatSession(newChat);
        setMessages([{ role: 'model', text: "Hi! I'm your AI Tutor. I can help you understand this question. What's on your mind?" }]);
      } catch (error) {
        console.error("Failed to initialize chat", error);
        setMessages([{ role: 'model', text: "Sorry, I couldn't connect to the AI service. Please check your internet connection or try again later." }]);
      }
    };

    setMessages([]);
    initChat();
  }, [question.id, selectedOption]); // Re-init if question or answer changes

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !chatSession) return;

    const userMsg = inputValue;
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const resultStream = await chatSession.sendMessageStream({ message: userMsg });
      
      let fullResponse = "";
      setMessages(prev => [...prev, { role: 'model', text: "" }]); // Placeholder

      for await (const chunk of resultStream) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
            fullResponse += c.text;
            setMessages(prev => {
                const newArr = [...prev];
                newArr[newArr.length - 1] = { role: 'model', text: fullResponse };
                return newArr;
            });
        }
      }
    } catch (error) {
      console.error("Chat error", error);
      setMessages(prev => [...prev, { role: 'model', text: "I encountered an error replying to that. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full bg-white border-l border-gray-200 shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-yellow-300" />
          <h2 className="font-semibold text-lg">AI Tutor</h2>
        </div>
        <div className="flex items-center space-x-2">
            <a 
                href={GEMINI_GEM_URL} 
                target="_blank" 
                rel="noreferrer"
                className="p-1 hover:bg-white/20 rounded text-xs flex items-center gap-1 text-white/90 transition-colors"
                title="Open original Gem"
            >
                <span>Original Gem</span>
                <ExternalLink className="w-3 h-3" />
            </a>
            <button 
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded transition-colors"
            >
            <X className="w-5 h-5" />
            </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-blue-600 text-white rounded-br-none'
                  : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'
              }`}
            >
              {msg.role === 'model' && (
                <div className="flex items-center gap-2 mb-1 opacity-50 border-b border-gray-100 pb-1">
                    <Bot className="w-3 h-3" />
                    <span className="text-xs font-semibold uppercase">Gemini</span>
                </div>
              )}
              <div className="whitespace-pre-wrap">{msg.text}</div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-none px-4 py-3 shadow-sm">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-gray-200">
        <div className="flex items-end space-x-2 bg-gray-100 rounded-xl p-2 border border-transparent focus-within:border-blue-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100 transition-all">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about this question..."
            className="flex-1 bg-transparent border-none focus:ring-0 resize-none text-sm p-2 max-h-32 text-gray-800 placeholder-gray-400"
            rows={1}
            style={{ minHeight: '40px' }}
          />
          <button
            onClick={handleSendMessage}
            disabled={isLoading || !inputValue.trim()}
            className={`p-2 rounded-lg flex-shrink-0 transition-all ${
              isLoading || !inputValue.trim()
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md'
            }`}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="text-[10px] text-gray-400 text-center mt-2">
            AI can make mistakes. Check important info.
        </p>
      </div>
    </div>
  );
};

export default AIChatPanel;