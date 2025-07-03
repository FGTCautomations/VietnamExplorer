import React, { useState, useEffect, useRef } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  MessageCircle, 
  Send, 
  Phone, 
  MessageSquare, 
  Settings, 
  Users,
  Clock,
  Check,
  X,
  PhoneCall,
  Smartphone
} from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';

interface ChatConversation {
  id: number;
  userId: string;
  adminId: string;
  platform: 'whatsapp' | 'wechat';
  userPlatformId?: string;
  adminPlatformId?: string;
  title: string;
  status: string;
  lastMessageAt: string;
  createdAt: string;
  userEmail?: string;
  adminEmail?: string;
  unreadCount: number;
}

interface ChatMessage {
  id: number;
  conversationId: number;
  senderId: string;
  message: string;
  messageType: string;
  platform: string;
  isFromAdmin: boolean;
  isRead: boolean;
  readAt?: string;
  attachmentUrl?: string;
  attachmentType?: string;
  createdAt: string;
  senderEmail: string;
}

interface ChatPreferences {
  whatsappNumber?: string;
  wechatId?: string;
  preferredPlatform: 'whatsapp' | 'wechat';
  notificationsEnabled: boolean;
  availabilityStatus: 'available' | 'busy' | 'offline';
}

interface ChatInterfaceProps {
  isAdmin: boolean;
  currentUserId: string;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ isAdmin, currentUserId }) => {
  const [selectedConversation, setSelectedConversation] = useState<ChatConversation | null>(null);
  const [messageInput, setMessageInput] = useState('');
  const [showPreferences, setShowPreferences] = useState(false);
  const [newChatUserId, setNewChatUserId] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState<'whatsapp' | 'wechat'>('whatsapp');
  const [localPreferences, setLocalPreferences] = useState<ChatPreferences>({
    whatsappNumber: '',
    wechatId: '',
    preferredPlatform: 'whatsapp',
    notificationsEnabled: true,
    availabilityStatus: 'available'
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  // Load preferences from localStorage on mount
  useEffect(() => {
    const savedPrefs = localStorage.getItem(`chat-preferences-${currentUserId}`);
    if (savedPrefs) {
      setLocalPreferences(JSON.parse(savedPrefs));
    }
  }, [currentUserId]);

  // Fetch conversations
  const { data: conversations = [], isLoading: conversationsLoading } = useQuery<ChatConversation[]>({
    queryKey: ['/api/chat/conversations'],
    refetchInterval: 5000, // Poll every 5 seconds for new messages
  });

  // Fetch messages for selected conversation
  const { data: messages = [], isLoading: messagesLoading } = useQuery<ChatMessage[]>({
    queryKey: ['/api/chat/conversations', selectedConversation?.id, 'messages'],
    enabled: !!selectedConversation,
    refetchInterval: 2000, // Poll every 2 seconds for new messages
  });

  // Fetch chat preferences
  const { data: preferences } = useQuery<ChatPreferences>({
    queryKey: ['/api/chat/preferences'],
  });

  // Fetch available admins (for users creating new chats)
  const { data: admins = [] } = useQuery<any[]>({
    queryKey: ['/api/chat/admins'],
    enabled: !isAdmin,
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async ({ conversationId, message }: { conversationId: number; message: string }) => {
      return apiRequest(
        'POST',
        `/api/chat/conversations/${conversationId}/messages`,
        {
          message,
          platform: selectedConversation?.platform || selectedPlatform,
        }
      );
    },
    onSuccess: () => {
      setMessageInput('');
      queryClient.invalidateQueries({ queryKey: ['/api/chat/conversations'] });
      queryClient.invalidateQueries({ queryKey: ['/api/chat/conversations', selectedConversation?.id, 'messages'] });
    },
  });

  // Create conversation mutation
  const createConversationMutation = useMutation({
    mutationFn: async ({ userId, adminId, platform }: { userId?: string; adminId?: string; platform: 'whatsapp' | 'wechat' }) => {
      return apiRequest(
        'POST',
        '/api/chat/conversations',
        {
          userId,
          adminId,
          platform,
          userPlatformId: preferences?.whatsappNumber || preferences?.wechatId,
          adminPlatformId: preferences?.whatsappNumber || preferences?.wechatId,
        }
      );
    },
    onSuccess: async (response) => {
      const newConversation = await response.json();
      setSelectedConversation(newConversation);
      setNewChatUserId('');
      queryClient.invalidateQueries({ queryKey: ['/api/chat/conversations'] });
    },
  });

  // Update preferences mutation
  const updatePreferencesMutation = useMutation({
    mutationFn: async (newPreferences: Partial<ChatPreferences>) => {
      // Update local state immediately
      const updatedPrefs = { ...localPreferences, ...newPreferences };
      setLocalPreferences(updatedPrefs);
      localStorage.setItem(`chat-preferences-${currentUserId}`, JSON.stringify(updatedPrefs));
      
      // Try to update database, but don't fail if it times out
      try {
        return await apiRequest(
          'PUT',
          '/api/chat/preferences',
          newPreferences
        );
      } catch (error) {
        console.warn('Database update failed, but preferences saved locally:', error);
        return updatedPrefs; // Return success with local data
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/chat/preferences'] });
    },
  });

  // Mark messages as read
  const markAsReadMutation = useMutation({
    mutationFn: async (conversationId: number) => {
      return apiRequest(
        'PATCH',
        `/api/chat/conversations/${conversationId}/read`,
        undefined
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/chat/conversations'] });
    },
  });

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Mark messages as read when conversation is selected
  useEffect(() => {
    if (selectedConversation && selectedConversation.unreadCount > 0) {
      markAsReadMutation.mutate(selectedConversation.id);
    }
  }, [selectedConversation]);

  const handleSendMessage = () => {
    if (!messageInput.trim() || !selectedConversation) return;
    
    sendMessageMutation.mutate({
      conversationId: selectedConversation.id,
      message: messageInput.trim(),
    });
  };

  const handleCreateNewChat = () => {
    if (isAdmin && !newChatUserId) return;
    
    createConversationMutation.mutate({
      userId: isAdmin ? newChatUserId : currentUserId,
      adminId: isAdmin ? currentUserId : (admins[0]?.id),
      platform: selectedPlatform,
    });
  };

  const handleWhatsAppCall = (phoneNumber?: string) => {
    if (phoneNumber) {
      window.open(`https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}`, '_blank');
    }
  };

  const handleWeChatOpen = (wechatId?: string) => {
    if (wechatId) {
      // WeChat doesn't have direct web links, so we copy the ID to clipboard
      navigator.clipboard.writeText(wechatId);
      alert(`WeChat ID copied to clipboard: ${wechatId}`);
    }
  };

  const getPlatformIcon = (platform: string) => {
    return platform === 'whatsapp' ? <Phone className="w-4 h-4" /> : <MessageSquare className="w-4 h-4" />;
  };

  const getPlatformColor = (platform: string) => {
    return platform === 'whatsapp' ? 'bg-green-500' : 'bg-blue-500';
  };

  const formatMessageTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (showPreferences) {
    return (
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <Settings className="w-5 h-5 mr-2" />
              Chat Preferences
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setShowPreferences(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">WhatsApp Number</label>
            <Input
              placeholder="+1234567890"
              value={localPreferences.whatsappNumber}
              onChange={(e) => {
                updatePreferencesMutation.mutate({ whatsappNumber: e.target.value });
              }}
            />
            <p className="text-xs text-gray-500 mt-1">Include country code (e.g. +1 555 123 4567)</p>
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">WeChat ID</label>
            <Input
              placeholder="your-wechat-id"
              value={localPreferences.wechatId}
              onChange={(e) => {
                updatePreferencesMutation.mutate({ wechatId: e.target.value });
              }}
            />
            <p className="text-xs text-gray-500 mt-1">Your WeChat username or ID</p>
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Preferred Platform</label>
            <Select
              value={localPreferences.preferredPlatform}
              onValueChange={(value) => {
                updatePreferencesMutation.mutate({ preferredPlatform: value as 'whatsapp' | 'wechat' });
              }}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="whatsapp">WhatsApp</SelectItem>
                <SelectItem value="wechat">WeChat</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="pt-4 border-t">
            <p className="text-sm text-green-600">
              ✓ Preferences saved locally {updatePreferencesMutation.isPending && '(syncing...)'}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Admin will be able to contact you on your preferred platform
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[600px]">
      {/* Conversations List */}
      <Card className="md:col-span-1">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <MessageCircle className="w-5 h-5 mr-2" />
              {isAdmin ? 'User Support' : 'Support Chat'}
            </div>
            <div className="flex items-center space-x-2">
              {!isAdmin && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setShowPreferences(true)}
                  className="flex items-center"
                >
                  <Settings className="w-4 h-4 mr-1" />
                  Settings
                </Button>
              )}
            </div>
            <div className="flex space-x-1">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setShowPreferences(true)}
              >
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* New Chat Section */}
          <div className="mb-4 p-3 border rounded-lg">
            <h4 className="text-sm font-medium mb-2">Start New Chat</h4>
            <div className="space-y-2">
              {isAdmin && (
                <Input
                  placeholder="User Email"
                  value={newChatUserId}
                  onChange={(e) => setNewChatUserId(e.target.value)}
                />
              )}
              <div className="flex items-center space-x-2">
                <Select value={selectedPlatform} onValueChange={(value) => setSelectedPlatform(value as 'whatsapp' | 'wechat')}>
                  <SelectTrigger className="flex-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="whatsapp">
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-2" />
                        WhatsApp
                      </div>
                    </SelectItem>
                    <SelectItem value="wechat">
                      <div className="flex items-center">
                        <MessageSquare className="w-4 h-4 mr-2" />
                        WeChat
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  size="sm"
                  onClick={handleCreateNewChat}
                  disabled={isAdmin && !newChatUserId}
                >
                  Start
                </Button>
              </div>
            </div>
          </div>

          {/* Conversations List */}
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {conversationsLoading ? (
              <div className="text-center py-4 text-gray-500">Loading conversations...</div>
            ) : conversations.length === 0 ? (
              <div className="text-center py-4 text-gray-500">No conversations yet</div>
            ) : (
              conversations.map((conversation: ChatConversation) => (
                <div
                  key={conversation.id}
                  className={`p-3 border rounded cursor-pointer transition-colors ${
                    selectedConversation?.id === conversation.id ? 'bg-blue-50 border-blue-200' : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setSelectedConversation(conversation)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${getPlatformColor(conversation.platform)}`} />
                      <span className="font-medium text-sm">
                        {isAdmin ? conversation.userEmail : conversation.adminEmail}
                      </span>
                    </div>
                    {conversation.unreadCount > 0 && (
                      <Badge variant="destructive" className="text-xs">
                        {conversation.unreadCount}
                      </Badge>
                    )}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {getPlatformIcon(conversation.platform)} {conversation.platform.toUpperCase()}
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Chat Messages */}
      <Card className="md:col-span-2">
        {selectedConversation ? (
          <>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${getPlatformColor(selectedConversation.platform)}`} />
                  <span>
                    {isAdmin ? selectedConversation.userEmail : selectedConversation.adminEmail}
                  </span>
                  <Badge variant="outline">
                    {selectedConversation.platform.toUpperCase()}
                  </Badge>
                </div>
                <div className="flex space-x-2">
                  {selectedConversation.platform === 'whatsapp' && selectedConversation.userPlatformId && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleWhatsAppCall(selectedConversation.userPlatformId)}
                    >
                      <PhoneCall className="w-4 h-4 mr-1" />
                      Call
                    </Button>
                  )}
                  {selectedConversation.platform === 'wechat' && selectedConversation.userPlatformId && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleWeChatOpen(selectedConversation.userPlatformId)}
                    >
                      <Smartphone className="w-4 h-4 mr-1" />
                      WeChat
                    </Button>
                  )}
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col h-96">
              {/* Messages */}
              <div className="flex-1 overflow-y-auto space-y-3 mb-4">
                {messagesLoading ? (
                  <div className="text-center py-4 text-gray-500">Loading messages...</div>
                ) : messages.length === 0 ? (
                  <div className="text-center py-4 text-gray-500">No messages yet. Start the conversation!</div>
                ) : (
                  messages.map((message: ChatMessage) => {
                    const isOwnMessage = message.senderId === currentUserId;
                    return (
                      <div
                        key={message.id}
                        className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-xs px-3 py-2 rounded-lg ${
                            isOwnMessage
                              ? 'bg-blue-500 text-white'
                              : 'bg-gray-200 text-gray-800'
                          }`}
                        >
                          <p className="text-sm">{message.message}</p>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-xs opacity-75">
                              {formatMessageTime(message.createdAt)}
                            </span>
                            {isOwnMessage && (
                              <span className="text-xs opacity-75">
                                {message.isRead ? <Check className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div className="flex space-x-2">
                <Input
                  placeholder="Type your message..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  disabled={sendMessageMutation.isPending}
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!messageInput.trim() || sendMessageMutation.isPending}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </>
        ) : (
          <CardContent className="flex items-center justify-center h-full">
            <div className="text-center text-gray-500">
              <MessageCircle className="w-12 h-12 mx-auto mb-2 text-gray-300" />
              <p>Select a conversation to start chatting</p>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
};

export default ChatInterface;