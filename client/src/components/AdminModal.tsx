import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { InsertCard } from '@shared/schema';
import { generateCardSummary } from '@/services/openai';
import { 
  Pencil, Trash2, Plus, Settings, ExternalLink, BarChart3, ShieldCheck, TrendingUp, DollarSign, X, Save, Edit3,
  Users, Calendar, FileText, Globe, Database, Zap, Target, Heart, Star, Briefcase, 
  MessageSquare, Bell, Clock, Book, Award, Rocket, Lock, Eye, Camera, Music
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdminModal() {
  const { 
    isAdminModalOpen, 
    setIsAdminModalOpen, 
    cards, 
    addCard, 
    updateCard, 
    deleteCard 
  } = useApp();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState<InsertCard & { id?: string }>({
    name: '',
    description: '',
    url: '',
    icon: 'chart-bar',
    color: 'blue',
    roleAccess: ['admin', 'user']
  });
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const iconMap = {
    'chart-bar': { icon: BarChart3, label: 'Analytics' },
    'shield-check': { icon: ShieldCheck, label: 'Security' },
    'trending-up': { icon: TrendingUp, label: 'Growth' },
    'currency-dollar': { icon: DollarSign, label: 'Finance' },
    'users': { icon: Users, label: 'Team' },
    'calendar': { icon: Calendar, label: 'Schedule' },
    'file-text': { icon: FileText, label: 'Documents' },
    'globe': { icon: Globe, label: 'Global' },
    'database': { icon: Database, label: 'Database' },
    'zap': { icon: Zap, label: 'Performance' },
    'target': { icon: Target, label: 'Goals' },
    'heart': { icon: Heart, label: 'Health' },
    'star': { icon: Star, label: 'Premium' },
    'briefcase': { icon: Briefcase, label: 'Business' },
    'message-square': { icon: MessageSquare, label: 'Chat' },
    'bell': { icon: Bell, label: 'Alerts' },
    'clock': { icon: Clock, label: 'Time' },
    'book': { icon: Book, label: 'Learning' },
    'award': { icon: Award, label: 'Achievement' },
    'rocket': { icon: Rocket, label: 'Launch' },
    'lock': { icon: Lock, label: 'Privacy' },
    'eye': { icon: Eye, label: 'Monitor' },
    'camera': { icon: Camera, label: 'Media' },
    'music': { icon: Music, label: 'Audio' },
  };

  const colorSchemes = {
    blue: { 
      bg: 'bg-gradient-to-br from-blue-500 to-cyan-600', 
      preview: 'from-blue-500/10 to-cyan-500/10',
      border: 'border-blue-200 dark:border-blue-700'
    },
    green: { 
      bg: 'bg-gradient-to-br from-green-500 to-emerald-600', 
      preview: 'from-green-500/10 to-emerald-500/10',
      border: 'border-green-200 dark:border-green-700'
    },
    purple: { 
      bg: 'bg-gradient-to-br from-purple-500 to-violet-600', 
      preview: 'from-purple-500/10 to-violet-500/10',
      border: 'border-purple-200 dark:border-purple-700'
    },
    yellow: { 
      bg: 'bg-gradient-to-br from-yellow-500 to-orange-600', 
      preview: 'from-yellow-500/10 to-orange-500/10',
      border: 'border-yellow-200 dark:border-yellow-700'
    },
    red: { 
      bg: 'bg-gradient-to-br from-red-500 to-rose-600', 
      preview: 'from-red-500/10 to-rose-500/10',
      border: 'border-red-200 dark:border-red-700'
    },
    pink: { 
      bg: 'bg-gradient-to-br from-pink-500 to-fuchsia-600', 
      preview: 'from-pink-500/10 to-fuchsia-500/10',
      border: 'border-pink-200 dark:border-pink-700'
    },
    indigo: { 
      bg: 'bg-gradient-to-br from-indigo-500 to-blue-600', 
      preview: 'from-indigo-500/10 to-blue-500/10',
      border: 'border-indigo-200 dark:border-indigo-700'
    },
    teal: { 
      bg: 'bg-gradient-to-br from-teal-500 to-cyan-600', 
      preview: 'from-teal-500/10 to-cyan-500/10',
      border: 'border-teal-200 dark:border-teal-700'
    },
    slate: { 
      bg: 'bg-gradient-to-br from-slate-500 to-gray-600', 
      preview: 'from-slate-500/10 to-gray-500/10',
      border: 'border-slate-200 dark:border-slate-700'
    },
    amber: { 
      bg: 'bg-gradient-to-br from-amber-500 to-yellow-600', 
      preview: 'from-amber-500/10 to-yellow-500/10',
      border: 'border-amber-200 dark:border-amber-700'
    },
    lime: { 
      bg: 'bg-gradient-to-br from-lime-500 to-green-600', 
      preview: 'from-lime-500/10 to-green-500/10',
      border: 'border-lime-200 dark:border-lime-700'
    },
    emerald: { 
      bg: 'bg-gradient-to-br from-emerald-500 to-teal-600', 
      preview: 'from-emerald-500/10 to-teal-500/10',
      border: 'border-emerald-200 dark:border-emerald-700'
    },
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      url: '',
      icon: 'chart-bar',
      color: 'blue',
      roleAccess: ['admin', 'user']
    });
    setIsEditing(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Generate AI summary for the card
      const summaryLines = await generateCardSummary(formData.name, formData.description);
      
      const cardData = {
        ...formData,
        summaryLines,
        id: formData.id || Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      if (isEditing && formData.id) {
        updateCard(formData.id, cardData);
        toast({
          title: "Card Updated",
          description: "The card has been updated successfully.",
        });
      } else {
        addCard(cardData);
        toast({
          title: "Card Added",
          description: "New card has been added to the dashboard.",
        });
      }

      resetForm();
    } catch (error) {
      console.error('Error saving card:', error);
      toast({
        title: "Error",
        description: "Failed to save card. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (card: any) => {
    setFormData(card);
    setIsEditing(true);
  };

  const handleDelete = (cardId: string) => {
    if (confirm('Are you sure you want to delete this card?')) {
      deleteCard(cardId);
      toast({
        title: "Card Deleted",
        description: "The card has been removed from the dashboard.",
      });
    }
  };

  const handleClose = () => {
    setIsAdminModalOpen(false);
    resetForm();
  };

  return (
    <Dialog open={isAdminModalOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[95vh] overflow-hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50">
        {/* Modern Header */}
        <DialogHeader className="relative pb-6">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 rounded-t-lg -z-10" />
          <DialogTitle className="flex items-center space-x-3 text-2xl font-bold">
            <motion.div
              className="h-10 w-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.2 }}
            >
              <Settings className="h-5 w-5 text-white" />
            </motion.div>
            <span className="bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent">
              Manage Dashboard Cards
            </span>
          </DialogTitle>
        </DialogHeader>

        <div className="flex gap-6 h-[calc(95vh-8rem)] overflow-hidden">
          {/* Left Panel - Form */}
          <div className="flex-1 space-y-6 overflow-y-auto pr-2">
            {/* Card Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative"
            >
              <Card className={`p-6 bg-gradient-to-br ${colorSchemes[formData.color as keyof typeof colorSchemes]?.preview || 'from-blue-500/10 to-cyan-500/10'} border ${colorSchemes[formData.color as keyof typeof colorSchemes]?.border || 'border-blue-200 dark:border-blue-700'}`}>
                <div className="flex items-center justify-between mb-4">
                  <motion.div 
                    className={`h-12 w-12 rounded-2xl flex items-center justify-center ${colorSchemes[formData.color as keyof typeof colorSchemes]?.bg || 'bg-gradient-to-br from-blue-500 to-cyan-600'} shadow-lg`}
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {React.createElement(iconMap[formData.icon as keyof typeof iconMap]?.icon || BarChart3, { 
                      className: "h-6 w-6 text-white" 
                    })}
                  </motion.div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">Preview</div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {formData.name || 'Card Name'}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  {formData.description || 'Card description will appear here...'}
                </p>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-medium">View Details</span>
                  <ExternalLink className="h-4 w-4 ml-2" />
                </div>
              </Card>
            </motion.div>

            {/* Modern Form */}
            <Card className="overflow-hidden bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50">
              <div className="bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-800 dark:to-blue-900/30 px-6 py-4 border-b border-gray-200/50 dark:border-gray-700/50">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center space-x-2">
                  {isEditing ? (
                    <>
                      <Edit3 className="h-5 w-5 text-blue-600" />
                      <span>Edit Card</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-5 w-5 text-green-600" />
                      <span>Create New Card</span>
                    </>
                  )}
                </h3>
              </div>
              
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Card Name */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="space-y-2"
                  >
                    <Label htmlFor="name" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Card Name *
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter a descriptive card name"
                      className="h-12 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      required
                    />
                  </motion.div>

                  {/* Description */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-2"
                  >
                    <Label htmlFor="description" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Description *
                    </Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Describe what this card represents and its purpose"
                      rows={4}
                      className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                      required
                    />
                  </motion.div>

                  {/* URL */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="space-y-2"
                  >
                    <Label htmlFor="url" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Target URL *
                    </Label>
                    <Input
                      id="url"
                      type="url"
                      value={formData.url}
                      onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                      placeholder="https://example.com/dashboard"
                      className="h-12 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      required
                    />
                  </motion.div>

                  {/* Icon and Color Selection */}
                  <div className="grid grid-cols-2 gap-6">
                    {/* Icon Selection */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 }}
                      className="space-y-3"
                    >
                      <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Icon Type
                      </Label>
                      <ScrollArea className="h-48">
                        <div className="grid grid-cols-3 gap-2 pr-2">
                          {Object.entries(iconMap).map(([key, { icon: IconComponent, label }]) => (
                            <motion.button
                              key={key}
                              type="button"
                              onClick={() => setFormData({ ...formData, icon: key })}
                              className={`p-2 rounded-lg border-2 transition-all duration-200 flex flex-col items-center space-y-1 ${
                                formData.icon === key
                                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 shadow-lg'
                                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                              }`}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                            >
                              <IconComponent className={`h-4 w-4 ${
                                formData.icon === key ? 'text-blue-600' : 'text-gray-600 dark:text-gray-400'
                              }`} />
                              <span className={`text-xs font-medium text-center leading-tight ${
                                formData.icon === key ? 'text-blue-600' : 'text-gray-600 dark:text-gray-400'
                              }`}>
                                {label}
                              </span>
                            </motion.button>
                          ))}
                        </div>
                      </ScrollArea>
                    </motion.div>

                    {/* Color Selection */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 }}
                      className="space-y-3"
                    >
                      <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Color Theme
                      </Label>
                      <ScrollArea className="h-48">
                        <div className="grid grid-cols-3 gap-2 pr-2">
                          {Object.entries(colorSchemes).map(([key, scheme]) => (
                            <motion.button
                              key={key}
                              type="button"
                              onClick={() => setFormData({ ...formData, color: key })}
                              className={`p-2 rounded-lg border-2 transition-all duration-200 flex flex-col items-center space-y-1 ${
                                formData.color === key
                                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 shadow-lg'
                                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                              }`}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                            >
                              <div className={`h-6 w-6 rounded-lg ${scheme.bg} shadow-sm`} />
                              <span className={`text-xs font-medium capitalize text-center ${
                                formData.color === key ? 'text-blue-600' : 'text-gray-600 dark:text-gray-400'
                              }`}>
                                {key}
                              </span>
                            </motion.button>
                          ))}
                        </div>
                      </ScrollArea>
                    </motion.div>
                  </div>

                  {/* Action Buttons */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex space-x-3 pt-4"
                  >
                    <Button 
                      type="submit" 
                      disabled={isLoading}
                      className="flex-1 h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      {isLoading ? (
                        <div className="flex items-center space-x-2">
                          <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>{isEditing ? 'Updating...' : 'Creating...'}</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2">
                          {isEditing ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                          <span>{isEditing ? 'Update Card' : 'Create Card'}</span>
                        </div>
                      )}
                    </Button>
                    
                    {isEditing && (
                      <Button 
                        type="button" 
                        variant="outline"
                        onClick={resetForm}
                        className="h-12 px-6 border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200"
                      >
                        <X className="h-4 w-4 mr-2" />
                        Cancel
                      </Button>
                    )}
                  </motion.div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Right Panel - Existing Cards */}
          <div className="w-96 space-y-4">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 rounded-2xl p-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center space-x-2">
                <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
                <span>Active Cards ({cards.length})</span>
              </h3>
              
              <ScrollArea className="h-[calc(95vh-12rem)]">
                <div className="space-y-3 pr-2">
                  <AnimatePresence>
                    {cards.map((card, index) => (
                      <motion.div
                        key={card.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Card className="p-4 hover:shadow-lg transition-all duration-300 group border border-gray-200/50 dark:border-gray-700/50">
                          <div className="flex items-start justify-between">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center space-x-3 mb-2">
                                <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${colorSchemes[card.color as keyof typeof colorSchemes]?.bg || 'bg-gradient-to-br from-blue-500 to-cyan-600'}`}>
                                  {React.createElement(iconMap[card.icon as keyof typeof iconMap]?.icon || BarChart3, { 
                                    className: "h-4 w-4 text-white" 
                                  })}
                                </div>
                                <h5 className="font-semibold text-gray-900 dark:text-white truncate">
                                  {card.name}
                                </h5>
                              </div>
                              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-2">
                                {card.description}
                              </p>
                              <div className="flex items-center space-x-1 text-xs text-blue-600 dark:text-blue-400">
                                <ExternalLink className="h-3 w-3" />
                                <span className="truncate">
                                  {(() => {
                                    try {
                                      return card.url && card.url !== '#' ? new URL(card.url).hostname : 'No URL';
                                    } catch {
                                      return 'Invalid URL';
                                    }
                                  })()}
                                </span>
                              </div>
                            </div>
                            
                            <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                              <motion.button
                                onClick={() => handleEdit(card)}
                                className="h-8 w-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors duration-200 flex items-center justify-center"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                              >
                                <Pencil className="h-3 w-3" />
                              </motion.button>
                              <motion.button
                                onClick={() => handleDelete(card.id)}
                                className="h-8 w-8 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors duration-200 flex items-center justify-center"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                              >
                                <Trash2 className="h-3 w-3" />
                              </motion.button>
                            </div>
                          </div>
                        </Card>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  
                  {cards.length === 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-12"
                    >
                      <div className="h-16 w-16 mx-auto bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
                        <Plus className="h-8 w-8 text-gray-400" />
                      </div>
                      <p className="text-gray-500 dark:text-gray-400 text-sm">No cards created yet</p>
                      <p className="text-gray-400 dark:text-gray-500 text-xs mt-1">Create your first card to get started</p>
                    </motion.div>
                  )}
                </div>
              </ScrollArea>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}