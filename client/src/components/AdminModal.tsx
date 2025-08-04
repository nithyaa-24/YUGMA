import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { InsertCard } from '@shared/schema';
import { generateCardSummary } from '@/services/openai';
import { Pencil, Trash2, Plus, Settings } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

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
    status: 'Active',
    roleAccess: ['admin', 'user']
  });
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      url: '',
      icon: 'chart-bar',
      color: 'blue',
      status: 'Active',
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
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Settings className="h-5 w-5" />
            <span>Manage Dashboard Cards</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Add/Edit Card Form */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4">
                {isEditing ? 'Edit Card' : 'Add New Card'}
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Card Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter card name"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="status">Status</Label>
                    <Input
                      id="status"
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      placeholder="e.g., Active, Growing"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Enter card description"
                    rows={3}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="url">URL</Label>
                  <Input
                    id="url"
                    type="url"
                    value={formData.url}
                    onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                    placeholder="https://example.com"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="icon">Icon</Label>
                    <select
                      id="icon"
                      value={formData.icon}
                      onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-800 dark:text-white"
                    >
                      <option value="chart-bar">Chart Bar</option>
                      <option value="shield-check">Shield Check</option>
                      <option value="trending-up">Trending Up</option>
                      <option value="currency-dollar">Currency Dollar</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="color">Color</Label>
                    <select
                      id="color"
                      value={formData.color}
                      onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-800 dark:text-white"
                    >
                      <option value="blue">Blue</option>
                      <option value="green">Green</option>
                      <option value="purple">Purple</option>
                      <option value="yellow">Yellow</option>
                    </select>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <Button 
                    type="submit" 
                    disabled={isLoading}
                    className="flex-1"
                  >
                    {isLoading ? (
                      isEditing ? 'Updating...' : 'Adding...'
                    ) : (
                      <>
                        <Plus className="h-4 w-4 mr-2" />
                        {isEditing ? 'Update Card' : 'Add Card'}
                      </>
                    )}
                  </Button>
                  
                  {isEditing && (
                    <Button 
                      type="button" 
                      variant="outline"
                      onClick={resetForm}
                    >
                      Cancel
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>

          <Separator />

          {/* Existing Cards List */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Existing Cards</h3>
            <ScrollArea className="h-64">
              <div className="space-y-3">
                {cards.map((card) => (
                  <Card key={card.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h5 className="font-medium text-gray-900 dark:text-white">
                            {card.name}
                          </h5>
                          {card.status && (
                            <Badge variant="outline" className="text-xs">
                              {card.status}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {card.description}
                        </p>
                        <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                          {card.url}
                        </p>
                      </div>
                      
                      <div className="flex space-x-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(card)}
                          className="h-8 w-8 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(card.id)}
                          className="h-8 w-8 text-red-600 hover:bg-red-100 dark:hover:bg-red-900"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}