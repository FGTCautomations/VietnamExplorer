import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import { ArrowLeft, Plus, Edit, Trash2, Save, X, Users, Utensils, Calendar, MapPin, Star, FileText, MessageCircle } from 'lucide-react';
import AdminItineraryManager from './AdminItineraryManager';
import ChatInterface from './ChatInterface';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { supabase } from '@/lib/supabaseClient';
import horizontalLogo from "@assets/horizontal_1_1751096550001.png";

interface Props {
  onBack: () => void;
}

export default function TabBasedContentManager({ onBack }: Props) {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<'restaurants' | 'attractions' | 'festivals' | 'users' | 'itineraries' | 'chat'>('restaurants');
  const [selectedDestination, setSelectedDestination] = useState<string>('all');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [newItem, setNewItem] = useState<any>({});
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Fetch destinations for filter dropdown
  const { data: destinations = [] } = useQuery<any[]>({
    queryKey: ['/api/destinations'],
    retry: false,
  });

  // Fetch users with proper authentication
  const { data: users = [], isLoading: usersLoading, error: usersError } = useQuery<any[]>({
    queryKey: ['/api/admin/users'],
    retry: false,
    enabled: activeTab === 'users'
  });

  // Fetch restaurants with destination filter
  const { data: restaurants = [] } = useQuery({
    queryKey: ['/api/restaurants', selectedDestination],
    queryFn: async () => {
      const url = selectedDestination === 'all' 
        ? '/api/restaurants' 
        : `/api/destinations/${selectedDestination}/restaurants`;
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch restaurants');
      return response.json();
    },
    retry: false,
  });

  // Fetch attractions with destination filter
  const { data: attractions = [] } = useQuery({
    queryKey: ['/api/attractions', selectedDestination],
    queryFn: async () => {
      const url = selectedDestination === 'all' 
        ? '/api/attractions' 
        : `/api/destinations/${selectedDestination}/attractions`;
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch attractions');
      return response.json();
    },
    retry: false,
  });

  // Fetch festivals with destination filter
  const { data: festivals = [] } = useQuery({
    queryKey: ['/api/festivals', selectedDestination],
    queryFn: async () => {
      const url = selectedDestination === 'all' 
        ? '/api/festivals' 
        : `/api/destinations/${selectedDestination}/festivals`;
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch festivals');
      return response.json();
    },
    retry: false,
  });

  // Helper function for authenticated API requests
  const makeAuthenticatedRequest = async (url: string, options: any = {}) => {
    if (!supabase) throw new Error('Supabase not configured');
    
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.access_token) throw new Error('No authentication token');
    
    const response = await fetch(url, {
      method: options.method || 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${session.access_token}`,
        ...options.headers,
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
    
    if (!response.ok) {
      throw new Error(`Request failed: ${response.statusText}`);
    }
    
    return response.json();
  };

  // Delete mutations for each content type
  const deleteRestaurantMutation = useMutation({
    mutationFn: async (id: number) => {
      await makeAuthenticatedRequest(`/api/restaurants/${id}`, { method: 'DELETE' });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/restaurants'] });
      toast({ title: 'Restaurant deleted successfully' });
    },
    onError: (error: any) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });

  const deleteAttractionMutation = useMutation({
    mutationFn: async (id: number) => {
      await makeAuthenticatedRequest(`/api/attractions/${id}`, { method: 'DELETE' });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/attractions'] });
      toast({ title: 'Attraction deleted successfully' });
    },
    onError: (error: any) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });

  const deleteFestivalMutation = useMutation({
    mutationFn: async (id: number) => {
      await makeAuthenticatedRequest(`/api/festivals/${id}`, { method: 'DELETE' });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/festivals'] });
      toast({ title: 'Festival deleted successfully' });
    },
    onError: (error: any) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });

  const deleteUserMutation = useMutation({
    mutationFn: async (id: string) => {
      await makeAuthenticatedRequest(`/api/admin/users/${id}`, { method: 'DELETE' });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/users'] });
      toast({ title: 'User deleted successfully' });
    },
    onError: (error: any) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });

  // Create mutations for each content type
  const createRestaurantMutation = useMutation({
    mutationFn: async (data: any) => {
      return await makeAuthenticatedRequest('/api/restaurants', { 
        method: 'POST', 
        body: data 
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/restaurants'] });
      setIsCreateModalOpen(false);
      setNewItem({});
      toast({ title: 'Restaurant created successfully' });
    },
    onError: (error: any) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });

  const createAttractionMutation = useMutation({
    mutationFn: async (data: any) => {
      return await makeAuthenticatedRequest('/api/attractions', { 
        method: 'POST', 
        body: data 
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/attractions'] });
      setIsCreateModalOpen(false);
      setNewItem({});
      toast({ title: 'Attraction created successfully' });
    },
    onError: (error: any) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });

  const createFestivalMutation = useMutation({
    mutationFn: async (data: any) => {
      return await makeAuthenticatedRequest('/api/festivals', { 
        method: 'POST', 
        body: data 
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/festivals'] });
      setIsCreateModalOpen(false);
      setNewItem({});
      toast({ title: 'Festival created successfully' });
    },
    onError: (error: any) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });

  const createUserMutation = useMutation({
    mutationFn: async (data: any) => {
      return await makeAuthenticatedRequest('/api/admin/users', { 
        method: 'POST', 
        body: data 
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/users'] });
      setIsCreateModalOpen(false);
      setNewItem({});
      toast({ title: 'User created successfully' });
    },
    onError: (error: any) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });

  // Update mutations for each content type
  const updateRestaurantMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: any }) => {
      return await makeAuthenticatedRequest(`/api/restaurants/${id}`, { 
        method: 'PUT', 
        body: data 
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/restaurants'] });
      setEditingItem(null);
      toast({ title: 'Restaurant updated successfully' });
    },
    onError: (error: any) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });

  const updateAttractionMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: any }) => {
      return await makeAuthenticatedRequest(`/api/attractions/${id}`, { 
        method: 'PUT', 
        body: data 
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/attractions'] });
      setEditingItem(null);
      toast({ title: 'Attraction updated successfully' });
    },
    onError: (error: any) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });

  const updateFestivalMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: any }) => {
      return await makeAuthenticatedRequest(`/api/festivals/${id}`, { 
        method: 'PUT', 
        body: data 
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/festivals'] });
      setEditingItem(null);
      toast({ title: 'Festival updated successfully' });
    },
    onError: (error: any) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });

  const updateUserMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      return await makeAuthenticatedRequest(`/api/admin/users/${id}`, { 
        method: 'PUT', 
        body: data 
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/users'] });
      setEditingItem(null);
      toast({ title: 'User updated successfully' });
    },
    onError: (error: any) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });

  const handleDelete = (type: string, id: number | string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    
    switch (type) {
      case 'restaurant':
        deleteRestaurantMutation.mutate(id as number);
        break;
      case 'attraction':
        deleteAttractionMutation.mutate(id as number);
        break;
      case 'festival':
        deleteFestivalMutation.mutate(id as number);
        break;
      case 'user':
        deleteUserMutation.mutate(id as string);
        break;
    }
  };

  const handleCreate = (type: string) => {
    switch (type) {
      case 'restaurant':
        createRestaurantMutation.mutate(newItem);
        break;
      case 'attraction':
        createAttractionMutation.mutate(newItem);
        break;
      case 'festival':
        createFestivalMutation.mutate(newItem);
        break;
      case 'user':
        createUserMutation.mutate(newItem);
        break;
    }
  };

  const handleUpdate = (type: string, id: number | string, data: any) => {
    switch (type) {
      case 'restaurant':
        updateRestaurantMutation.mutate({ id: id as number, data });
        break;
      case 'attraction':
        updateAttractionMutation.mutate({ id: id as number, data });
        break;
      case 'festival':
        updateFestivalMutation.mutate({ id: id as number, data });
        break;
      case 'user':
        updateUserMutation.mutate({ id: id as string, data });
        break;
    }
  };

  const renderItemCard = (item: any, type: string) => {
    const isEditing = editingItem?.id === item.id && editingItem?.type === type;
    
    return (
      <Card key={`${type}-${item.id}`} className="mb-4">
        <CardHeader className="pb-3">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              {isEditing ? (
                <Input
                  value={editingItem.nameKey || editingItem.name || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, nameKey: e.target.value, name: e.target.value })}
                  className="font-medium"
                />
              ) : (
                <CardTitle className="text-lg">{item.nameKey || item.name || item.email}</CardTitle>
              )}
              <div className="flex items-center gap-2 mt-1">
                {type === 'restaurant' && (
                  <Badge variant="outline">
                    <Star className="w-3 h-3 mr-1" />
                    {item.rating || 'N/A'}
                  </Badge>
                )}
                {item.destinationId && (
                  <Badge variant="secondary">
                    <MapPin className="w-3 h-3 mr-1" />
                    {destinations.find((d: any) => d.id === item.destinationId)?.nameKey || 'Unknown'}
                  </Badge>
                )}
                {type === 'user' && (
                  <>
                    {item.isAdmin && <Badge variant="default">Admin</Badge>}
                    {item.hasPaidAccess && <Badge variant="outline">Paid Access</Badge>}
                  </>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              {isEditing ? (
                <>
                  <Button
                    size="sm"
                    onClick={() => handleUpdate(type, item.id, editingItem)}
                    className="bg-leo-primary hover:bg-leo-secondary text-white"
                  >
                    <Save className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setEditingItem(null)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setEditingItem({ ...item, type })}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDelete(type, item.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </>
              )}
            </div>
          </div>
        </CardHeader>
        {(item.description || item.descriptionKey || isEditing) && (
          <CardContent className="pt-0">
            {isEditing ? (
              <Input
                value={editingItem.descriptionKey || editingItem.description || ''}
                onChange={(e) => setEditingItem({ ...editingItem, descriptionKey: e.target.value, description: e.target.value })}
                placeholder="Description"
              />
            ) : (
              <p className="text-sm text-gray-600">{item.descriptionKey || item.description}</p>
            )}
          </CardContent>
        )}
      </Card>
    );
  };

  const renderCreateForm = (type: string) => {
    const fields = {
      restaurant: [
        { key: 'nameKey', label: 'Name', required: true },
        { key: 'descriptionKey', label: 'Description' },
        { key: 'rating', label: 'Rating', type: 'number' },
        { key: 'destinationId', label: 'Destination', type: 'select', options: destinations }
      ],
      attraction: [
        { key: 'nameKey', label: 'Name', required: true },
        { key: 'descriptionKey', label: 'Description' },
        { key: 'destinationId', label: 'Destination', type: 'select', options: destinations, required: true }
      ],
      festival: [
        { key: 'nameKey', label: 'Name', required: true },
        { key: 'descriptionKey', label: 'Description' },
        { key: 'startMonth', label: 'Start Month', type: 'number' },
        { key: 'endMonth', label: 'End Month', type: 'number' },
        { key: 'destinationId', label: 'Destination', type: 'select', options: destinations }
      ],
      user: [
        { key: 'email', label: 'Email', required: true, type: 'email' },
        { key: 'password', label: 'Password', required: true, type: 'password' },
        { key: 'isAdmin', label: 'Admin', type: 'boolean' },
        { key: 'hasPaidAccess', label: 'Paid Access', type: 'boolean' }
      ]
    };

    return (
      <div className="space-y-4">
        {fields[type as keyof typeof fields]?.map((field) => (
          <div key={field.key}>
            <label className="block text-sm font-medium mb-1">{field.label}</label>
            {field.type === 'select' ? (
              <Select
                value={newItem[field.key]?.toString() || ''}
                onValueChange={(value) => setNewItem({ ...newItem, [field.key]: parseInt(value) })}
              >
                <SelectTrigger>
                  <SelectValue placeholder={`Select ${field.label}`} />
                </SelectTrigger>
                <SelectContent>
                  {(field as any).options?.map((option: any) => (
                    <SelectItem key={option.id} value={option.id?.toString() || option.id}>
                      {option.nameKey || option.name_key || option.name || 'Option'}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : field.type === 'boolean' ? (
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={newItem[field.key] || false}
                  onChange={(e) => setNewItem({ ...newItem, [field.key]: e.target.checked })}
                  className="rounded"
                />
                <span className="text-sm">Yes</span>
              </div>
            ) : (
              <Input
                type={field.type || 'text'}
                value={newItem[field.key] || ''}
                onChange={(e) => setNewItem({ ...newItem, [field.key]: field.type === 'number' ? parseInt(e.target.value) : e.target.value })}
                required={field.required}
              />
            )}
          </div>
        ))}
        <div className="flex gap-2 pt-4">
          <Button
            onClick={() => handleCreate(type)}
            className="bg-leo-primary hover:bg-leo-secondary text-white"
          >
            Create {type.charAt(0).toUpperCase() + type.slice(1)}
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setIsCreateModalOpen(false);
              setNewItem({});
            }}
          >
            Cancel
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-leo-accent to-white">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={onBack}
                className="text-leo-primary hover:bg-leo-accent"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Admin
              </Button>
              <img src={horizontalLogo} alt="Leo Loves Travel" className="h-10" />
              <h1 className="text-2xl font-bold text-leo-dark">Content Management</h1>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Destination Filter */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Filter by Destination:</label>
          <Select value={selectedDestination} onValueChange={setSelectedDestination}>
            <SelectTrigger className="w-64">
              <SelectValue placeholder="Select destination" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Destinations</SelectItem>
              {destinations.map((dest: any) => (
                <SelectItem key={dest.id} value={dest.id?.toString() || dest.id}>
                  {dest.nameKey || dest.name_key || 'Destination'}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="restaurants" className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="restaurants" className="flex items-center gap-2">
              <Utensils className="w-4 h-4" />
              Restaurants
            </TabsTrigger>
            <TabsTrigger value="attractions" className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Attractions
            </TabsTrigger>
            <TabsTrigger value="festivals" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Festivals
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Users
            </TabsTrigger>
            <TabsTrigger value="itineraries" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Itineraries
            </TabsTrigger>
            <TabsTrigger value="chat" className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              Chat Support
            </TabsTrigger>
          </TabsList>

          {/* Restaurants Tab */}
          <TabsContent value="restaurants" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Restaurants ({restaurants.length})</h2>
              <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
                <DialogTrigger asChild>
                  <Button 
                    className="bg-leo-primary hover:bg-leo-secondary text-white"
                    onClick={() => setNewItem({})}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Restaurant
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New Restaurant</DialogTitle>
                  </DialogHeader>
                  {renderCreateForm('restaurant')}
                </DialogContent>
              </Dialog>
            </div>
            <div className="grid gap-4">
              {restaurants.map((restaurant: any) => renderItemCard(restaurant, 'restaurant'))}
            </div>
          </TabsContent>

          {/* Attractions Tab */}
          <TabsContent value="attractions" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Attractions ({attractions.length})</h2>
              <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
                <DialogTrigger asChild>
                  <Button 
                    className="bg-leo-primary hover:bg-leo-secondary text-white"
                    onClick={() => setNewItem({})}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Attraction
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New Attraction</DialogTitle>
                  </DialogHeader>
                  {renderCreateForm('attraction')}
                </DialogContent>
              </Dialog>
            </div>
            <div className="grid gap-4">
              {attractions.map((attraction: any) => renderItemCard(attraction, 'attraction'))}
            </div>
          </TabsContent>

          {/* Festivals Tab */}
          <TabsContent value="festivals" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Festivals ({festivals.length})</h2>
              <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
                <DialogTrigger asChild>
                  <Button 
                    className="bg-leo-primary hover:bg-leo-secondary text-white"
                    onClick={() => setNewItem({})}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Festival
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New Festival</DialogTitle>
                  </DialogHeader>
                  {renderCreateForm('festival')}
                </DialogContent>
              </Dialog>
            </div>
            <div className="grid gap-4">
              {festivals.map((festival: any) => renderItemCard(festival, 'festival'))}
            </div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Users ({users.length})</h2>
              <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
                <DialogTrigger asChild>
                  <Button 
                    className="bg-leo-primary hover:bg-leo-secondary text-white"
                    onClick={() => setNewItem({})}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add User
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New User</DialogTitle>
                  </DialogHeader>
                  {renderCreateForm('user')}
                </DialogContent>
              </Dialog>
            </div>
            {usersLoading ? (
              <div>Loading users...</div>
            ) : usersError ? (
              <div className="text-red-600">Error loading users: {usersError.message}</div>
            ) : (
              <div className="grid gap-4">
                {users.map((user: any) => renderItemCard(user, 'user'))}
              </div>
            )}
          </TabsContent>

          {/* Itineraries Tab */}
          <TabsContent value="itineraries">
            <AdminItineraryManager />
          </TabsContent>

          <TabsContent value="chat">
            <ChatInterface isAdmin={true} currentUserId={user?.id || ''} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}