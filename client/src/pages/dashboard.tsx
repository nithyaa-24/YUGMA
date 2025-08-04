import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import Layout from '@/components/Layout';
import DashboardCard from '@/components/DashboardCard';
import ChatPanel from '@/components/ChatPanel';
import AdminModal from '@/components/AdminModal';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Download, Eye, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DashboardPage() {
  const { user } = useAuth();
  const { cards, isChatOpen } = useApp();

  const userAccessibleCards = cards.filter(card => 
    card.roleAccess?.includes(user?.role || 'user')
  );

  return (
    <Layout>
      <div className="flex h-screen">
        {/* Main Dashboard Content */}
        <motion.div
          className={`flex-1 overflow-hidden transition-all duration-300 ${isChatOpen ? 'mr-96' : ''}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="h-full overflow-y-auto">
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
              {/* Dashboard Header */}
              <motion.div
                className="mb-8"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Analytics Dashboard
                </h1>
                <p className="mt-2 text-gray-600 dark:text-gray-400">
                  Monitor your key metrics and insights
                </p>
              </motion.div>

              {/* Dashboard Cards Grid */}
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {userAccessibleCards.map((card, index) => (
                  <motion.div
                    key={card.id}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <DashboardCard card={card} />
                  </motion.div>
                ))}
              </motion.div>

              {/* Quick Actions */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Quick Actions
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <Button
                        variant="outline"
                        className="p-4 h-auto flex flex-col items-center space-y-2"
                      >
                        <div className="h-8 w-8 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                          <Plus className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        </div>
                        <span className="text-sm font-medium">New Report</span>
                      </Button>
                      
                      <Button
                        variant="outline"
                        className="p-4 h-auto flex flex-col items-center space-y-2"
                      >
                        <div className="h-8 w-8 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                          <Download className="h-4 w-4 text-green-600 dark:text-green-400" />
                        </div>
                        <span className="text-sm font-medium">Export Data</span>
                      </Button>
                      
                      <Button
                        variant="outline"
                        className="p-4 h-auto flex flex-col items-center space-y-2"
                      >
                        <div className="h-8 w-8 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                          <Eye className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                        </div>
                        <span className="text-sm font-medium">View Insights</span>
                      </Button>
                      
                      <Button
                        variant="outline"
                        className="p-4 h-auto flex flex-col items-center space-y-2"
                      >
                        <div className="h-8 w-8 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                          <Calendar className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                        </div>
                        <span className="text-sm font-medium">Schedule Meet</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Chat Panel */}
        {isChatOpen && <ChatPanel />}
      </div>

      {/* Admin Modal */}
      <AdminModal />
    </Layout>
  );
}
