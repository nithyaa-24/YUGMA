import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { useRoute, useLocation } from 'wouter';
import { Card as CardType } from '@shared/schema';
import Sidebar from '@/components/Sidebar';
import EnhancedDashboardCard from '@/components/EnhancedDashboardCard';
import ChatPanel from '@/components/ChatPanel';
import AdminModal from '@/components/AdminModal';
import UserManagementModal from '@/components/UserManagementModal';
import Logo from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { ToggleSwitch } from '@/components/ui/toggle-switch';
import { MessageCircle, Sun, Moon, LogOut, Plus } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function EnhancedDashboard() {
  // Modern dashboard with enhanced header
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
  const [location, setLocation] = useLocation();
  const [match, params] = useRoute('/dashboard/:section');
  
  const [selectedCard, setSelectedCard] = useState<CardType | null>(null);
  const [isUserManagementOpen, setIsUserManagementOpen] = useState(false);

  // Get current section from URL or default to 'home'
  const activeSection = params?.section || (location === '/dashboard' ? 'home' : 'home');

  // Handle section navigation by updating URL
  const handleSectionChange = (section: string) => {
    if (section === 'home') {
      setLocation('/dashboard');
    } else {
      setLocation(`/dashboard/${section}`);
    }
  };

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
            {/* Modern Dashboard Header with Gradient */}
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 100 }}
              className="relative"
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10 rounded-2xl -z-10"></div>
              
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 rounded-2xl p-8 shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <motion.h1 
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent"
                    >
                      Analytics Dashboard
                    </motion.h1>
                    <motion.p 
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="text-lg text-gray-600 dark:text-gray-300 font-medium"
                    >
                      Monitor your key metrics and insights across all departments
                    </motion.p>
                    
                    {/* Stats Summary */}
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="flex items-center space-x-6 mt-4"
                    >
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-sm text-gray-600 dark:text-gray-400">{userAccessibleCards.length} Active Modules</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                        <span className="text-sm text-gray-600 dark:text-gray-400">Real-time Data</span>
                      </div>
                    </motion.div>
                  </div>
                  
                  {/* Enhanced Add Card Button */}
                  {user?.role === 'admin' && (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        onClick={() => setIsAdminModalOpen(true)}
                        className="bg-gradient-to-r from-[#0D2F73] to-purple-600 hover:from-[#0D2F73] hover:to-purple-700 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-500 ease-in-out"
                        style={{ 
                          background: 'linear-gradient(to right, #0D2F73 0%, #432361ff 100%)',
                          backgroundSize: '200% 100%',
                          backgroundPosition: '0% 0%',
                          transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'linear-gradient(to right, #0D2F73 0%, #432361ff 100%)';
                          e.currentTarget.style.backgroundPosition = '100% 0%';
                          e.currentTarget.style.transform = 'scale(1.05)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'linear-gradient(to right,  #0D2F73 0%, #432361ff 100%)';
                          e.currentTarget.style.backgroundPosition = '0% 0%';
                          e.currentTarget.style.transform = 'scale(1)';
                        }}
                      >
                        <Plus className="h-5 w-5 mr-2" />
                        Add Module
                      </Button>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Enhanced Dashboard Cards Grid */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              {userAccessibleCards.map((card, index) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    delay: 0.7 + index * 0.1,
                    type: "spring",
                    stiffness: 100,
                    damping: 15
                  }}
                  whileHover={{ 
                    y: -8,
                    scale: 1.02,
                    transition: { duration: 0.2 }
                  }}
                  className="group"
                >
                  <div className="relative">
                    {/* Card Glow Effect */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur"></div>
                    
                    <div className="relative bg-white dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700/60 rounded-2xl shadow-lg group-hover:shadow-2xl transition-all duration-300">
                      <EnhancedDashboardCard
                        card={card}
                        isAdmin={user?.role === 'admin'}
                        onEdit={handleEditCard}
                        onDelete={handleDeleteCard}
                        onManage={handleManageCard}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Enhanced Empty State */}
              {userAccessibleCards.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                  className="col-span-full"
                >
                  <div className="text-center py-16">
                    <div className="relative">
                      <div className="w-24 h-24 mx-auto bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 rounded-full flex items-center justify-center mb-6">
                        <div className="w-12 h-12 bg-gray-300 dark:bg-gray-600 rounded-full animate-pulse"></div>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">No Modules Available</h3>
                      <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
                        No accessible modules found. Contact your administrator for access to dashboard modules.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        );

      case 'analytics':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 rounded-2xl p-8 shadow-xl">
              <motion.h1 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-4"
              >
                Analytics Overview
              </motion.h1>
              <motion.p 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-lg text-gray-600 dark:text-gray-300"
              >
                Detailed analytics and reporting dashboard coming soon.
              </motion.p>
              
              {/* Coming Soon Animation */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 flex items-center justify-center py-12"
              >
                <div className="text-center">
                  <div className="w-18 h-18 mx-auto bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center mb-4 animate-pulse">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300">Coming Soon</h3>
                </div>
              </motion.div>
            </div>
          </motion.div>
        );

      case 'users':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 rounded-2xl p-8 shadow-xl">
              <motion.h1 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4"
              >
                User Management
              </motion.h1>
              <motion.p 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-lg text-gray-600 dark:text-gray-300"
              >
                User administration and access control panel.
              </motion.p>
              
              {/* Coming Soon Animation */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 flex items-center justify-center py-12"
              >
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center mb-4 animate-pulse">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300">In Development</h3>
                </div>
              </motion.div>
            </div>
          </motion.div>
        );

      case 'settings':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 rounded-2xl p-8 shadow-xl">
              <motion.h1 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-4"
              >
                Settings
              </motion.h1>
              <motion.p 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-lg text-gray-600 dark:text-gray-300"
              >
                System configuration and preferences.
              </motion.p>
              
              {/* Coming Soon Animation */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 flex items-center justify-center py-12"
              >
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center mb-4 animate-pulse">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300">Configuration Panel</h3>
                </div>
              </motion.div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="h-screen bg-gray-50 dark:bg-gray-900 flex flex-col overflow-hidden">
      {/* Modern Solid Header */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative shadow-xl border-b border-gray-700/50 backdrop-blur-md overflow-hidden"
        style={{ backgroundColor: '#0C1C3B' }}
      >
        {/* Subtle pattern overlay */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 0%, transparent 50%), 
                            radial-gradient(circle at 75% 75%, rgba(255,255,255,0.05) 0%, transparent 50%)`
          }}
        ></div>
        
        <div className="relative z-10 flex items-center justify-between px-6 py-4">
          {/* Left Section - Logo Only */}
          <div className="flex items-center">
            <div className="relative">
              <img 
                src="/logo-dark.png" 
                alt="YUGMA Logo" 
                className="h-16 w-auto object-contain drop-shadow-lg"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.nextElementSibling?.classList.remove('hidden');
                }}
              />
              <div className="hidden">
                <Logo className="h-16 w-16" />
              </div>
            </div>
          </div>

          {/* Right Section - Enhanced Controls */}
          <motion.div 
            className="flex items-center space-x-3"
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            {/* Modern Dark Mode Toggle */}
            <motion.div 
              className="relative group"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-center space-x-2 bg-white/5 backdrop-blur-xl px-3 py-2 rounded-2xl border border-white/10 shadow-2xl hover:bg-white/10 transition-all duration-300">
                <motion.div
                  animate={{ 
                    rotate: isDarkMode ? 0 : 180,
                    scale: isDarkMode ? 1 : 0.8,
                    opacity: isDarkMode ? 1 : 0.6
                  }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="relative"
                >
                  <Moon className="h-4 w-4 text-slate-300" />
                </motion.div>
                
                <div className="relative">
                  <ToggleSwitch
                    checked={isDarkMode}
                    onChange={toggleDarkMode}
                    className="mx-1"
                  />
                </div>
                
                <motion.div
                  animate={{ 
                    rotate: isDarkMode ? 180 : 0,
                    scale: !isDarkMode ? 1 : 0.8,
                    opacity: !isDarkMode ? 1 : 0.6
                  }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  <Sun className="h-4 w-4 text-amber-300" />
                </motion.div>
                
                <div className="hidden xl:block">
                  <span className="text-xs font-medium text-white/90 min-w-[60px]">
                    {isDarkMode ? 'Dark' : 'Light'}
                  </span>
                </div>
              </div>
              
              {/* Hover tooltip */}
              <motion.div
                className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap"
                initial={{ opacity: 0, y: -5 }}
                whileHover={{ opacity: 1, y: 0 }}
              >
                Switch to {isDarkMode ? 'Light' : 'Dark'} Mode
              </motion.div>
            </motion.div>

            {/* Modern Chat Toggle */}
            <motion.div
              className="relative group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsChatOpen(!isChatOpen)}
                className={`
                  relative h-10 w-10 rounded-2xl transition-all duration-300 shadow-lg
                  ${isChatOpen 
                    ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30 shadow-blue-500/25' 
                    : 'bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20'
                  }
                  backdrop-blur-xl
                `}
              >
                <motion.div
                  animate={{ 
                    scale: isChatOpen ? 1.1 : 1,
                    rotate: isChatOpen ? 10 : 0
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <MessageCircle className={`h-4 w-4 ${isChatOpen ? 'text-blue-300' : 'text-white/80'}`} />
                </motion.div>
                
                {/* Enhanced notification dot */}
                <motion.div 
                  className="absolute -top-0.5 -right-0.5 h-3 w-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full shadow-lg"
                  animate={{ 
                    scale: [1, 1.3, 1],
                    boxShadow: [
                      "0 0 0 0 rgba(34, 197, 94, 0.4)",
                      "0 0 0 4px rgba(34, 197, 94, 0.1)",
                      "0 0 0 0 rgba(34, 197, 94, 0)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </Button>
              
              {/* Hover tooltip */}
              <motion.div
                className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap"
                initial={{ opacity: 0, y: -5 }}
                whileHover={{ opacity: 1, y: 0 }}
              >
                {isChatOpen ? 'Close Chat' : 'Open Chat'}
              </motion.div>
            </motion.div>

            {/* Modern User Section */}
            <motion.div 
              className="group relative"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-center space-x-3 bg-white/5 backdrop-blur-xl px-3 py-2 rounded-2xl border border-white/10 shadow-2xl hover:bg-white/10 transition-all duration-300">
                <motion.div 
                  className="relative h-8 w-8 rounded-xl flex items-center justify-center shadow-xl overflow-hidden"
                  style={{ background: 'linear-gradient(135deg, #0D2F73 0%, #432361ff 100%)' }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-white font-bold text-xs">{user?.initials}</span>
                  
                  {/* Subtle shine effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />
                </motion.div>
                
                <div className="hidden lg:block min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    {user?.name}
                  </p>
                  <div className="flex items-center space-x-2">
                    <motion.div 
                      className={`
                        px-2 py-0.5 rounded-lg text-xs font-medium capitalize
                        ${user?.role === 'admin' 
                          ? 'bg-gradient-to-r from-emerald-500/20 to-green-500/20 text-emerald-300 border border-emerald-500/30' 
                          : 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-blue-300 border border-blue-500/30'
                        }
                      `}
                      whileHover={{ scale: 1.05 }}
                    >
                      {user?.role}
                    </motion.div>
                    <motion.div 
                      className="h-1.5 w-1.5 bg-emerald-400 rounded-full shadow-lg"
                      animate={{ 
                        scale: [1, 1.4, 1],
                        boxShadow: [
                          "0 0 0 0 rgba(52, 211, 153, 0.4)",
                          "0 0 0 3px rgba(52, 211, 153, 0.1)",
                          "0 0 0 0 rgba(52, 211, 153, 0)"
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                </div>
              </div>
              
              {/* Hover tooltip */}
              <motion.div
                className="absolute -bottom-12 right-0 bg-gray-900 text-white text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap"
                initial={{ opacity: 0, y: -5 }}
                whileHover={{ opacity: 1, y: 0 }}
              >
                Logged in as {user?.role}
              </motion.div>
            </motion.div>

            {/* Modern Logout Button */}
            <motion.div
              className="group relative"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="ghost"
                size="sm"
                onClick={logout}
                className="h-10 px-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl text-white/80 hover:text-white hover:bg-gradient-to-r hover:from-red-500/20 hover:to-pink-500/20 hover:border-red-400/30 transition-all duration-300 shadow-lg group"
              >
                <motion.div
                  animate={{ rotate: [0, 10, 0] }}
                  transition={{ duration: 0.3 }}
                  className="group-hover:animate-pulse"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                </motion.div>
                <span className="hidden sm:inline font-medium">Logout</span>
              </Button>
              
              {/* Hover tooltip */}
              <motion.div
                className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap"
                initial={{ opacity: 0, y: -5 }}
                whileHover={{ opacity: 1, y: 0 }}
              >
                Sign Out
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-blue-400/30"></div>
      </motion.header>

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar 
          activeSection={activeSection} 
          onSectionChange={handleSectionChange}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden relative">
          {/* Solid Background */}
          <div className="absolute inset-0 bg-gray-50 dark:bg-gray-900"></div>
          <div 
            className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          ></div>
          
          {/* Main Content */}
          <main className={`flex-1 overflow-hidden transition-all duration-300 relative z-10 ${isChatOpen ? 'mr-96' : ''}`}>
            <div className="h-full overflow-y-auto">
              <div className="max-w-7xl mx-auto py-8 px-6 sm:px-8 lg:px-10">
                {renderMainContent()}
              </div>
            </div>
          </main>
        </div>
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