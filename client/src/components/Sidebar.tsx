import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Home, Settings, Users, BarChart3, Shield, TrendingUp, DollarSign, ChevronRight } from 'lucide-react';

interface SidebarProps {
  activeSection?: string;
  onSectionChange?: (section: string) => void;
}

export default function Sidebar({ activeSection = 'home', onSectionChange }: SidebarProps) {
  // Modern sidebar with animations
  const { user } = useAuth();

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home, description: 'Dashboard Overview' },
    { id: 'users', label: 'User Management', icon: Users, adminOnly: true, description: 'Manage Users' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, description: 'View Reports' },
    { id: 'settings', label: 'Settings', icon: Settings, description: 'Configure System' },
  ];

  const handleSectionClick = (sectionId: string) => {
    onSectionChange?.(sectionId);
  };

  const sidebarVariants = {
    initial: { x: -20, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    transition: { duration: 0.5, ease: "easeOut" }
  };

  const menuItemVariants = {
    initial: { x: -10, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    hover: { 
      x: 4, 
      transition: { duration: 0.2, ease: "easeOut" }
    },
    tap: { scale: 0.98 }
  };

  const userSectionVariants = {
    initial: { y: 20, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { delay: 0.3, duration: 0.4 }
  };

  return (
    <motion.div 
      className="w-64 h-full flex flex-col relative overflow-hidden"
      variants={sidebarVariants}
      initial="initial"
      animate="animate"
    >
      {/* Solid background */}
      <div className="absolute inset-0 bg-white dark:bg-gray-800" />
      
      {/* Solid border */}
      <div className="absolute right-0 top-0 bottom-0 w-px bg-blue-200 dark:bg-blue-700" />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Header Section */}
        <motion.div 
          className="p-6 pb-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
        </motion.div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4">
          <motion.div 
            className="space-y-2"
            initial="initial"
            animate="animate"
            transition={{ staggerChildren: 0.1 }}
          >
            {menuItems.map((item, index) => {
              // Skip admin-only items for non-admin users
              if (item.adminOnly && user?.role !== 'admin') {
                return null;
              }

              const Icon = item.icon;
              const isActive = activeSection === item.id;

              return (
                <motion.div
                  key={item.id}
                  variants={menuItemVariants}
                  whileHover="hover"
                  whileTap="tap"
                  transition={{ delay: index * 0.1 }}
                >
                  <button
                    className={`
                      w-full p-3 rounded-xl flex items-center justify-between group transition-all duration-300
                      ${isActive 
                        ? 'text-white shadow-lg' 
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:shadow-md'
                      }
                    `}
                    style={isActive ? { background: 'linear-gradient(to right, #0D2F73 0%, #432361ff 100%)' } : {}}
                    onClick={() => handleSectionClick(item.id)}
                  >
                    <div className="flex items-center space-x-3">
                      <motion.div
                        className={`
                          p-2 rounded-lg transition-all duration-300
                          ${isActive 
                            ? 'bg-white/20' 
                            : 'bg-gray-100 dark:bg-gray-700 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/30'
                          }
                        `}
                        whileHover={{ rotate: 5 }}
                      >
                        <Icon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-gray-600 dark:text-gray-400'}`} />
                      </motion.div>
                      <div className="text-left">
                        <p className={`font-medium text-sm ${isActive ? 'text-white' : 'text-gray-800 dark:text-gray-200'}`}>
                          {item.label}
                        </p>
                        <p className={`text-xs ${isActive ? 'text-white/80' : 'text-gray-500 dark:text-gray-400'}`}>
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: isActive ? 90 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronRight className={`h-4 w-4 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                    </motion.div>
                  </button>
                </motion.div>
              );
            })}
          </motion.div>
        </nav>

        {/* User Info Section */}
        <motion.div 
          className="p-4 border-t border-gray-200/50 dark:border-gray-700/50 bg-gray-50/50 dark:bg-gray-800/50"
          variants={userSectionVariants}
          initial="initial"
          animate="animate"
        >
          <motion.div 
            className="flex items-center space-x-3 p-3 rounded-xl bg-white dark:bg-gray-700 shadow-sm"
            whileHover={{ scale: 1.02, shadow: "0 8px 25px rgba(0,0,0,0.1)" }}
            transition={{ duration: 0.2 }}
          >
            <motion.div 
              className="h-10 w-10 rounded-full flex items-center justify-center shadow-md"
              style={{ backgroundColor: '#0D2F73' }}
              whileHover={{ scale: 1.1, rotate: 10 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-white font-semibold text-sm">{user?.initials}</span>
            </motion.div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                {user?.name}
              </p>
              <div className="flex items-center space-x-2">
                <div className={`
                  px-2 py-1 rounded-md text-xs font-medium capitalize
                  ${user?.role === 'admin' 
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' 
                    : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                  }
                `}>
                  {user?.role}
                </div>
                <motion.div 
                  className="h-2 w-2 bg-green-400 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}