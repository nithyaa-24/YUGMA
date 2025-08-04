import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Card as CardType } from '@shared/schema';
import { useAuth } from '@/contexts/AuthContext';
import { 
  BarChart3, 
  ShieldCheck, 
  TrendingUp, 
  DollarSign,
  ExternalLink,
  AlertCircle 
} from 'lucide-react';
import { motion } from 'framer-motion';

interface DashboardCardProps {
  card: CardType;
}

const iconMap = {
  'chart-bar': BarChart3,
  'shield-check': ShieldCheck,
  'trending-up': TrendingUp,
  'currency-dollar': DollarSign,
};

const colorMap = {
  blue: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400',
  green: 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400',
  purple: 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400',
  yellow: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-400',
};

const statusColorMap = {
  'Active': 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400',
  'Low Risk': 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400',
  'Growing': 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400',
  'Healthy': 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400',
};

export default function DashboardCard({ card }: DashboardCardProps) {
  const { user } = useAuth();
  const IconComponent = iconMap[card.icon as keyof typeof iconMap] || BarChart3;
  const isAccessible = card.roleAccess?.includes(user?.role || 'user') ?? true;

  const handleCardClick = () => {
    if (!isAccessible) {
      alert('Access restricted. Contact administrator for access.');
      return;
    }
    
    if (card.url && card.url !== '#') {
      window.open(card.url, '_blank');
    }
  };

  return (
    <motion.div
      whileHover={isAccessible ? { y: -4 } : {}}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="h-full"
    >
      <Card 
        className={`h-full cursor-pointer transition-all duration-300 hover:shadow-lg ${
          !isAccessible ? 'opacity-50 cursor-not-allowed' : ''
        }`}
        onClick={handleCardClick}
      >
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${
              colorMap[card.color as keyof typeof colorMap] || colorMap.blue
            }`}>
              <IconComponent className="h-6 w-6" />
            </div>
            
            {card.status && (
              <Badge className={`text-xs font-medium px-2 py-1 ${
                statusColorMap[card.status as keyof typeof statusColorMap] || 
                'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
              }`}>
                {card.status}
              </Badge>
            )}
          </div>
          
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            {card.name}
          </h3>
          
          {card.summaryLines && card.summaryLines.length > 0 ? (
            <div className="space-y-2 mb-4">
              {card.summaryLines.map((line, index) => (
                <p key={index} className="text-sm text-gray-600 dark:text-gray-400">
                  • {line}
                </p>
              ))}
            </div>
          ) : (
            <div className="space-y-2 mb-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                • Loading insights...
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                • AI analysis in progress
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                • Check back soon for updates
              </p>
            </div>
          )}
          
          {!isAccessible && (
            <div className="flex items-center space-x-2 text-red-500 dark:text-red-400 text-sm mb-2">
              <AlertCircle className="h-4 w-4" />
              <span>Restricted Access</span>
            </div>
          )}
          
          <div className="flex items-center text-primary text-sm font-medium hover:underline">
            View Details
            <ExternalLink className="h-3 w-3 ml-1" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}