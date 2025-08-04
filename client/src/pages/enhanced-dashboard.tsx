import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { Card as CardType } from '@shared/schema';
import Sidebar from '@/components/Sidebar';
import EnhancedDashboardCard from '@/components/EnhancedDashboardCard';
import ChatPanel from '@/components/ChatPanel';
import AdminModal from '@/components/AdminModal';
import UserManagementModal from '@/components/UserManagementModal';
import { Button } from '@/components/ui/button';
import { MessageCircle, Sun, Moon, LogOut, Plus } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function EnhancedDashboardPage() {
  const { user, logout } = useAuth();
  const { 
    cards, 
    isChatOpen, 
    setIsChatOpen, 
    isAdminModalOpen, 
    setIsAdminModalOpen,
    updateCard,
    deleteCard 
  } = useApp();
  const { isDarkMode, toggleDarkMode } = useTheme();
  
  const [activeSection, setActiveSection] = useState('home');
  const [selectedCard, setSelectedCard] = useState<CardType | null>(null);
  const [isUserManagementOpen, setIsUserManagementOpen] = useState(false);

  // Filter cards based on user role and access
  const userAccessibleCards = cards.filter(card => {
    if (user?.role === 'admin') return true;
    return card.roleAccess?.includes(user?.role || 'user') ?? true;
  });

  const handleEditCard = (card: CardType) => {
    setSelectedCard(card);
    setIsAdminModalOpen(true);
  };

  const handleManageCard = (card: CardType) => {
    setSelectedCard(card);
    setIsUserManagementOpen(true);
  };

  const handleDeleteCard = (cardId: string) => {
    deleteCard(cardId);
  };

  const renderMainContent = () => {
    switch (activeSection) {
      case 'home':
        return (
          <div className="space-y-8">
            {/* Dashboard Header */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="flex items-center justify-between"
            >
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Analytics Dashboard
                </h1>
                <p className="mt-2 text-gray-600 dark:text-gray-400">
                  Monitor your key metrics and insights across all departments
                </p>
              </div>
              
              {/* Add Card Button - Outside the module */}
              {user?.role === 'admin' && (
                <Button
                  onClick={() => setIsAdminModalOpen(true)}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Card
                </Button>
              )}
            </motion.div>

            {/* Dashboard Cards Grid */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {userAccessibleCards.map((card, index) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <EnhancedDashboardCard
                    card={card}
                    isAdmin={user?.role === 'admin'}
                    onEdit={handleEditCard}
                    onDelete={handleDeleteCard}
                    onManage={handleManageCard}
                  />
                </motion.div>
              ))}

              {userAccessibleCards.length === 0 && (
                <div className="col-span-full text-center py-12">
                  <p className="text-gray-500 dark:text-gray-400">
                    No accessible modules found. Contact your administrator for access.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        );

      case 'analytics':
        return (
          <div className="space-y-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Analytics Overview
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Detailed analytics and reporting dashboard coming soon.
            </p>
          </div>
        );

      case 'users':
        return (
          <div className="space-y-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              User Management
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              User administration and access control panel.
            </p>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Settings
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              System configuration and preferences.
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="h-screen bg-gray-50 dark:bg-gray-900 flex overflow-hidden">
      {/* Sidebar */}
      <Sidebar 
        activeSection={activeSection} 
        onSectionChange={setActiveSection}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation Bar */}
        <nav className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white capitalize">
                {activeSection === 'home' ? 'Dashboard' : activeSection}
              </h2>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Dark Mode Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleDarkMode}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>

              {/* Chat Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsChatOpen(!isChatOpen)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <MessageCircle className="h-5 w-5" />
              </Button>

              {/* User Info */}
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-medium text-sm">{user?.initials}</span>
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {user?.name}
                </span>
              </div>

              {/* Logout */}
              <Button
                variant="ghost"
                size="sm"
                onClick={logout}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <LogOut className="h-4 w-4 mr-1" />
                Logout
              </Button>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className={`flex-1 overflow-hidden transition-all duration-300 ${isChatOpen ? 'mr-96' : ''}`}>
          <div className="h-full overflow-y-auto">
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
              {renderMainContent()}
            </div>
          </div>
        </main>
      </div>

      {/* Chat Panel */}
      <AnimatePresence>
        {isChatOpen && (
          <div className="fixed right-0 top-0 h-full z-50">
            <ChatPanel />
          </div>
        )}
      </AnimatePresence>

      {/* Admin Modal */}
      <AdminModal />

      {/* User Management Modal */}
      <UserManagementModal
        isOpen={isUserManagementOpen}
        onClose={() => {
          setIsUserManagementOpen(false);
          setSelectedCard(null);
        }}
        card={selectedCard}
        onUpdateCard={updateCard}
      />
    </div>
  );
}