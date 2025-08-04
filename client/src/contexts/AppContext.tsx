import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Card, ChatMessage } from '@shared/schema';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface AppContextType {
  cards: Card[];
  setCards: (cards: Card[]) => void;
  addCard: (card: Card) => void;
  updateCard: (id: string, card: Partial<Card>) => void;
  deleteCard: (id: string) => void;
  chatMessages: ChatMessage[];
  addChatMessage: (message: ChatMessage) => void;
  isChatOpen: boolean;
  setIsChatOpen: (open: boolean) => void;
  isAdminModalOpen: boolean;
  setIsAdminModalOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const defaultCards: Card[] = [
  {
    id: 'pmo',
    name: 'PMO Dashboard',
    description: 'Project management overview',
    url: '#',
    icon: 'chart-bar',
    color: 'blue',
    status: 'Active',
    summaryLines: [
      'Project completion rate increased by 15%',
      '3 critical milestones approaching deadlines',
      'Resource allocation optimized across 12 projects'
    ],
    roleAccess: ['admin', 'user'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'rmg',
    name: 'Risk Management',
    description: 'Risk assessment and monitoring',
    url: '#',
    icon: 'shield-check',
    color: 'green',
    status: 'Low Risk',
    summaryLines: [
      'Overall risk score decreased to 2.3/10',
      '2 new risk indicators require attention',
      'Compliance audit scheduled for next week'
    ],
    roleAccess: ['admin', 'user'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'sales',
    name: 'Sales Performance',
    description: 'Sales metrics and analytics',
    url: '#',
    icon: 'trending-up',
    color: 'purple',
    status: 'Growing',
    summaryLines: [
      'Q4 revenue target 87% achieved',
      '23 new leads generated this week',
      'Top performer: Sarah Chen (+$120K)'
    ],
    roleAccess: ['admin', 'user'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'finance',
    name: 'Financial Overview',
    description: 'Financial metrics and budgets',
    url: '#',
    icon: 'currency-dollar',
    color: 'yellow',
    status: 'Healthy',
    summaryLines: [
      'Monthly burn rate decreased by 8%',
      'Cash flow positive for 3 consecutive months',
      'Q4 budget utilization at 76%'
    ],
    roleAccess: ['admin'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [cards, setCards] = useLocalStorage<Card[]>('yugma-cards', defaultCards);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      message: "Hello! I'm here to help you with questions about YUGMA. How can I assist you today?",
      sender: 'ai',
      timestamp: new Date().toISOString()
    }
  ]);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  const addCard = (card: Card) => {
    const newCard = {
      ...card,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setCards([...cards, newCard]);
  };

  const updateCard = (id: string, updates: Partial<Card>) => {
    setCards(cards.map(card => 
      card.id === id 
        ? { ...card, ...updates, updatedAt: new Date().toISOString() }
        : card
    ));
  };

  const deleteCard = (id: string) => {
    setCards(cards.filter(card => card.id !== id));
  };

  const addChatMessage = (message: ChatMessage) => {
    setChatMessages(prev => [...prev, message]);
  };

  return (
    <AppContext.Provider value={{
      cards,
      setCards,
      addCard,
      updateCard,
      deleteCard,
      chatMessages,
      addChatMessage,
      isChatOpen,
      setIsChatOpen,
      isAdminModalOpen,
      setIsAdminModalOpen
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
