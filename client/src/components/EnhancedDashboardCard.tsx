import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Card as CardType } from '@shared/schema';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { 
  BarChart3, 
  ShieldCheck, 
  TrendingUp, 
  DollarSign,
  ExternalLink,
  AlertCircle,
  MoreVertical,
  Edit,
  Trash2,
  Settings,
  ArrowUpRight
} from 'lucide-react';
import { motion } from 'framer-motion';

interface EnhancedDashboardCardProps {
  card: CardType;
  isAdmin?: boolean;
  onEdit?: (card: CardType) => void;
  onDelete?: (cardId: string) => void;
  onManage?: (card: CardType) => void;
}

const iconMap = {
  'chart-bar': BarChart3,
  'shield-check': ShieldCheck,
  'trending-up': TrendingUp,
  'currency-dollar': DollarSign,
};

const colorSchemes = {
  blue: {
    gradient: 'from-blue-500/10 to-cyan-500/10',
    iconBg: 'bg-gradient-to-br from-blue-500 to-cyan-600',
    border: 'border-blue-200/30 dark:border-blue-700/30',
    glow: 'shadow-blue-500/10'
  },
  green: {
    gradient: 'from-green-500/10 to-emerald-500/10',
    iconBg: 'bg-gradient-to-br from-green-500 to-emerald-600',
    border: 'border-green-200/30 dark:border-green-700/30',
    glow: 'shadow-green-500/10'
  },
  purple: {
    gradient: 'from-purple-500/10 to-violet-500/10',
    iconBg: 'bg-gradient-to-br from-purple-500 to-violet-600',
    border: 'border-purple-200/30 dark:border-purple-700/30',
    glow: 'shadow-purple-500/10'
  },
  yellow: {
    gradient: 'from-yellow-500/10 to-orange-500/10',
    iconBg: 'bg-gradient-to-br from-yellow-500 to-orange-600',
    border: 'border-yellow-200/30 dark:border-yellow-700/30',
    glow: 'shadow-yellow-500/10'
  },
};

export default function EnhancedDashboardCard({ 
  card, 
  isAdmin = false, 
  onEdit, 
  onDelete, 
  onManage 
}: EnhancedDashboardCardProps) {
  const { user } = useAuth();
  const IconComponent = iconMap[card.icon as keyof typeof iconMap] || BarChart3;
  const isAccessible = card.roleAccess?.includes(user?.role || 'user') ?? true;
  const colorScheme = colorSchemes[card.color as keyof typeof colorSchemes] || colorSchemes.blue;

  const handleCardClick = () => {
    if (!isAccessible) {
      alert('Access restricted. Contact administrator for access.');
      return;
    }
    
    if (card.url && card.url !== '#') {
      window.open(card.url, '_blank');
    }
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    onEdit?.(card);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this card?')) {
      onDelete?.(card.id);
    }
  };

  const handleManage = (e: React.MouseEvent) => {
    e.stopPropagation();
    onManage?.(card);
  };

  return (
    <motion.div
      whileHover={isAccessible ? { y: -8, scale: 1.02 } : {}}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="h-full group"
    >
      <Card 
        className={`
          h-80 cursor-pointer transition-all duration-500 relative overflow-hidden flex flex-col
          bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border ${colorScheme.border}
          hover:shadow-2xl hover:${colorScheme.glow} group-hover:border-opacity-60
          ${!isAccessible ? 'opacity-50 cursor-not-allowed' : ''}
        `}
        onClick={handleCardClick}
      >
        {/* Gradient overlay */}
        <div className={`absolute inset-0 bg-gradient-to-br ${colorScheme.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
        
        {/* Animated shine effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />

        <CardContent className="p-6 relative z-10 flex flex-col h-full">
          {/* Header Section with Icon and Title - Fixed Height */}
          <div className="flex items-start mb-4 h-16 relative">
            <div className="flex items-start space-x-4 flex-1 pr-8">
              <motion.div 
                className={`h-12 w-12 rounded-2xl flex items-center justify-center ${colorScheme.iconBg} shadow-lg flex-shrink-0`}
                whileHover={{ scale: 1.1, rotate: 10 }}
                transition={{ duration: 0.3 }}
              >
                <IconComponent className="h-6 w-6 text-white" />
              </motion.div>
              
              {/* Title aligned with icon */}
              <motion.h3 
                className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-gray-800 dark:group-hover:text-gray-100 transition-colors duration-300 line-clamp-2 pt-1 flex-1"
                whileHover={{ x: 2 }}
              >
                {card.name}
              </motion.h3>
            </div>
            
            {/* Admin Actions Menu - Positioned within header */}
            {isAdmin && (
              <div className="absolute top-0 right-0 z-20">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 bg-white/10 backdrop-blur-sm border border-white/20 text-gray-400 hover:text-gray-600 hover:bg-white/20 dark:hover:bg-gray-700/50 rounded-lg shadow-lg"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <MoreVertical className="h-3.5 w-3.5" />
                      </Button>
                    </motion.div>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem onClick={handleEdit}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Card
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleManage}>
                      <Settings className="h-4 w-4 mr-2" />
                      Manage Access
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleDelete} className="text-red-600">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Card
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            )}
            
            {isAccessible && !isAdmin && (
              <motion.div
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0 absolute top-0 right-0"
                whileHover={{ scale: 1.1 }}
              >
                <ArrowUpRight className="h-5 w-5 text-gray-400 dark:text-gray-500" />
              </motion.div>
            )}
          </div>
          
          {/* Content Section - Flexible Height */}
          <div className="space-y-2 mb-4 flex-1 overflow-hidden">
            {card.summaryLines && card.summaryLines.length > 0 ? (
              card.summaryLines.slice(0, 3).map((line, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <div className="h-1.5 w-1.5 bg-gray-400 dark:bg-gray-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-2">
                    {line}
                  </p>
                </motion.div>
              ))
            ) : (
              <div className="space-y-2">
                {[
                  "Loading insights...",
                  "AI analysis in progress",
                  "Check back soon for updates"
                ].map((text, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.2 }}
                    className="flex items-start space-x-3"
                  >
                    <div className="h-1.5 w-1.5 bg-gray-400 dark:bg-gray-500 rounded-full mt-2 animate-pulse" />
                    <p className="text-sm text-gray-500 dark:text-gray-500 italic">
                      {text}
                    </p>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
          
          {/* Access Restriction Warning - Fixed Position */}
          {!isAccessible && (
            <motion.div 
              className="flex items-center space-x-2 text-red-500 dark:text-red-400 text-sm mb-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              <span className="font-medium">Access Restricted</span>
            </motion.div>
          )}
          
          {/* Action Footer - Fixed at Bottom */}
          <motion.div 
            className="flex items-center justify-between text-sm mt-auto pt-2"
            whileHover={{ x: 2 }}
          >
            <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors duration-300">
              <span className="font-medium">View Details</span>
              <motion.div
                animate={{ x: [0, 3, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
              >
                <ExternalLink className="h-4 w-4" />
              </motion.div>
            </div>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
}