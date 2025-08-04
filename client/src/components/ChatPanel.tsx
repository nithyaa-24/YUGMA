import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { ChatMessage } from '@shared/schema';
import { generateChatResponse } from '@/services/openai';
import { X, Send, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ChatPanel() {
  const { chatMessages, addChatMessage, setIsChatOpen } = useApp();
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [chatMessages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inputMessage.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      message: inputMessage,
      sender: 'user',
      timestamp: new Date().toISOString()
    };

    addChatMessage(userMessage);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Basic chatbot responses for common queries
      let response = '';
      const lowerMessage = inputMessage.toLowerCase();
      
      if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        response = 'Hello! I\'m your YUGMA assistant. I can help you with dashboard navigation, module access, and general questions. How can I assist you today?';
      } else if (lowerMessage.includes('help')) {
        response = 'I can help you with:\n• Navigating the dashboard\n• Understanding module access\n• Explaining card features\n• Contact information for support\n\nWhat specifically would you like help with?';
      } else if (lowerMessage.includes('access') || lowerMessage.includes('permission')) {
        response = 'Access to modules is controlled by your administrator. If you need access to a specific module, please contact your admin or email support@company.com with your request.';
      } else if (lowerMessage.includes('card') || lowerMessage.includes('module')) {
        response = 'Dashboard cards represent different department modules like PMO, RMG, Sales, and Finance. Click on accessible cards to view detailed information. Restricted cards will be grayed out.';
      } else if (lowerMessage.includes('thank')) {
        response = 'You\'re welcome! Feel free to ask me anything else about YUGMA.';
      } else if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye')) {
        response = 'Goodbye! Have a great day working with YUGMA.';
      } else {
        // Try to use AI if available, otherwise provide generic response
        try {
          response = await generateChatResponse(inputMessage, chatMessages);
        } catch (aiError) {
          response = 'I understand you\'re asking about "' + inputMessage + '". For specific assistance, please contact your system administrator or email support@company.com. I can help with basic navigation and access questions.';
        }
      }
      
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        message: response,
        sender: 'ai',
        timestamp: new Date().toISOString()
      };

      addChatMessage(aiMessage);
    } catch (error) {
      console.error('Error generating chat response:', error);
      
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        message: 'I apologize, but I encountered an error. Please try again or contact support@company.com.',
        sender: 'ai',
        timestamp: new Date().toISOString()
      };

      addChatMessage(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="w-96 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 flex flex-col h-screen"
    >
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 bg-primary/10 rounded-full flex items-center justify-center">
            <MessageCircle className="h-4 w-4 text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
              YUGMA Assistant
            </h3>
            <Badge variant="outline" className="text-xs bg-green-50 text-green-600 border-green-200">
              Online
            </Badge>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsChatOpen(false)}
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          <X className="h-5 w-5" />
        </Button>
      </div>

      {/* Chat Messages */}
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {chatMessages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex items-start space-x-2 ${
                message.sender === 'user' ? 'justify-end' : ''
              }`}
            >
              {message.sender === 'ai' && (
                <div className="h-6 w-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <MessageCircle className="h-3 w-3 text-primary" />
                </div>
              )}
              
              <div
                className={`rounded-lg px-3 py-2 max-w-xs break-words ${
                  message.sender === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                }`}
              >
                <p className="text-sm">{message.message}</p>
              </div>
            </motion.div>
          ))}
          
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-start space-x-2"
            >
              <div className="h-6 w-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <MessageCircle className="h-3 w-3 text-primary" />
              </div>
              <div className="bg-gray-100 dark:bg-gray-700 rounded-lg px-3 py-2">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </ScrollArea>

      {/* Chat Input */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <form onSubmit={handleSendMessage} className="flex space-x-2">
          <Input
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Type your message..."
            disabled={isLoading}
            className="flex-1 text-sm"
          />
          <Button
            type="submit"
            size="icon"
            disabled={!inputMessage.trim() || isLoading}
            className="bg-primary hover:bg-primary/90"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </motion.div>
  );
}