import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card as CardType } from '@shared/schema';
import { Users, Mail, Plus, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface UserManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  card: CardType | null;
  onUpdateCard: (cardId: string, updatedCard: Partial<CardType>) => void;
}

interface UserAccess {
  email: string;
  role: 'admin' | 'user';
  grantedAt: string;
}

export default function UserManagementModal({ 
  isOpen, 
  onClose, 
  card, 
  onUpdateCard 
}: UserManagementModalProps) {
  const { toast } = useToast();
  const [newUserEmail, setNewUserEmail] = useState('');
  const [authorizedUsers, setAuthorizedUsers] = useState<UserAccess[]>([]);

  // Initialize authorized users based on card's current access
  useEffect(() => {
    if (card) {
      // Initialize with sample data for demonstration
      const hasUserAccess = card.roleAccess?.includes('user') ?? false;
      if (hasUserAccess) {
        setAuthorizedUsers([
          { email: 'user@company.com', role: 'user', grantedAt: '2024-01-20' },
        ]);
      } else {
        setAuthorizedUsers([]);
      }
    }
  }, [card]);

  const handleAddUser = () => {
    if (!newUserEmail.trim()) {
      toast({
        title: "Error",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    if (authorizedUsers.some(user => user.email === newUserEmail)) {
      toast({
        title: "Error",
        description: "User already has access to this module.",
        variant: "destructive",
      });
      return;
    }

    const newUser: UserAccess = {
      email: newUserEmail,
      role: 'user',
      grantedAt: new Date().toISOString().split('T')[0]
    };

    setAuthorizedUsers(prev => [...prev, newUser]);
    setNewUserEmail('');

    toast({
      title: "User Added",
      description: `Access granted to ${newUserEmail}`,
    });
  };

  const handleRemoveUser = (email: string) => {
    setAuthorizedUsers(prev => prev.filter(user => user.email !== email));
    toast({
      title: "Access Revoked",
      description: `Access removed for ${email}`,
    });
  };

  const handleSaveChanges = () => {
    if (card) {
      // Create specific role access based on authorized users
      const roleAccess = ['admin']; // Admin always has access
      
      // Add 'user' role only if there are authorized users
      if (authorizedUsers.length > 0) {
        roleAccess.push('user');
      }
      
      console.log('Updating card:', card.id, 'with roleAccess:', roleAccess);
      
      // Update only this specific card, not affecting others
      onUpdateCard(card.id, {
        roleAccess
      });

      toast({
        title: "Access Updated",
        description: `Access permissions updated for ${card.name}`,
      });
      
      onClose();
    }
  };

  if (!card) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Users className="h-5 w-5" />
            <span>Manage Access - {card.name}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Module Info */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{card.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{card.description}</p>
                  <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">{card.url}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Add New User */}
          <Card>
            <CardContent className="p-4">
              <h3 className="text-lg font-semibold mb-4">Grant Access to New User</h3>
              <div className="flex space-x-3">
                <div className="flex-1">
                  <Label htmlFor="userEmail">Email Address</Label>
                  <Input
                    id="userEmail"
                    type="email"
                    value={newUserEmail}
                    onChange={(e) => setNewUserEmail(e.target.value)}
                    placeholder="user@company.com"
                    className="mt-1"
                  />
                </div>
                <div className="flex items-end">
                  <Button 
                    onClick={handleAddUser}
                    className="bg-primary hover:bg-primary/90"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add User
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Separator />

          {/* Authorized Users List */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Authorized Users ({authorizedUsers.length})</h3>
            <ScrollArea className="h-64">
              <div className="space-y-3">
                {authorizedUsers.map((user, index) => (
                  <Card key={index} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="h-8 w-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                          <Mail className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {user.email}
                          </p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              {user.role}
                            </Badge>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              Granted: {user.grantedAt}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemoveUser(user.email)}
                        className="h-8 w-8 text-red-600 hover:bg-red-100 dark:hover:bg-red-900"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </Card>
                ))}

                {authorizedUsers.length === 0 && (
                  <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                    <Users className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>No users have access to this module yet.</p>
                    <p className="text-sm">Add users above to grant access.</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>

          {/* Actions */}
          <div className="flex space-x-3">
            <Button 
              onClick={handleSaveChanges}
              className="flex-1 bg-primary hover:bg-primary/90"
            >
              Save Changes
            </Button>
            <Button 
              variant="outline"
              onClick={onClose}
            >
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}