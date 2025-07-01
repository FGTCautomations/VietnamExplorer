import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Plus, Edit, Trash2, Users, Utensils, Calendar, MapPin, Eye, Star } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useTranslation } from '@/lib/translationSystem';
import horizontalLogo from "@assets/horizontal_1_1751096550001.png";

interface ContentManagerProps {
  onBack: () => void;
}

export default function SimpleContentManager({ onBack }: ContentManagerProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [editingUser, setEditingUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('restaurants');

  // Fetch data with proper error handling
  const { data: destinations = [], isLoading: destinationsLoading } = useQuery({
    queryKey: ['/api/destinations'],
    retry: false,
  });

  const { data: restaurants = [], isLoading: restaurantsLoading } = useQuery({
    queryKey: ['/api/restaurants'],
    retry: false,
  });

  const { data: users = [], isLoading: usersLoading } = useQuery({
    queryKey: ['/api/admin/users'],
    retry: false,
  });

  // Helper function for API requests
  const makeRequest = async (url: string, options: any = {}) => {
    const response = await fetch(url, {
      method: options.method || 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('supabase.auth.token') || ''}`,
      },
      body: options.data ? JSON.stringify(options.data) : undefined,
    });
    
    if (!response.ok) {
      throw new Error(`Request failed: ${response.statusText}`);
    }
    
    return response.json();
  };

  // User management mutations
  const createUserMutation = useMutation({
    mutationFn: (data: any) => makeRequest('/api/admin/users', { method: 'POST', data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/users'] });
      toast({ title: "User created successfully" });
      setEditingUser(null);
    },
    onError: () => toast({ title: "Error creating user", variant: "destructive" }),
  });

  const updateUserMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => 
      makeRequest(`/api/admin/users/${id}`, { method: 'PUT', data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/users'] });
      toast({ title: "User updated successfully" });
      setEditingUser(null);
    },
    onError: () => toast({ title: "Error updating user", variant: "destructive" }),
  });

  const deleteUserMutation = useMutation({
    mutationFn: (id: string) => makeRequest(`/api/admin/users/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/users'] });
      toast({ title: "User deleted successfully" });
    },
    onError: () => toast({ title: "Error deleting user", variant: "destructive" }),
  });

  const handleSaveUser = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      email: formData.get('email') as string,
      isAdmin: formData.get('isAdmin') === 'true',
      hasPaidAccess: formData.get('hasPaidAccess') === 'true',
    };

    if (editingUser?.id) {
      updateUserMutation.mutate({ id: editingUser.id, data });
    } else {
      createUserMutation.mutate(data);
    }
  };

  const UserForm = ({ user }: { user?: any }) => (
    <form onSubmit={handleSaveUser} className="space-y-4">
      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          defaultValue={user?.email || ''}
          required
        />
      </div>
      
      <div>
        <Label htmlFor="isAdmin">Admin Status</Label>
        <Select name="isAdmin" defaultValue={user?.is_admin || user?.isAdmin ? 'true' : 'false'}>
          <SelectTrigger>
            <SelectValue placeholder="Select admin status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="false">Regular User</SelectItem>
            <SelectItem value="true">Admin</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div>
        <Label htmlFor="hasPaidAccess">Payment Status</Label>
        <Select name="hasPaidAccess" defaultValue={user?.has_paid_access || user?.hasPaidAccess ? 'true' : 'false'}>
          <SelectTrigger>
            <SelectValue placeholder="Select payment status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="false">Free Access</SelectItem>
            <SelectItem value="true">Paid Access</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="flex gap-2">
        <Button type="submit" className="flex-1 bg-leo-blue hover:bg-leo-blue/90">
          {user ? 'Update' : 'Create'} User
        </Button>
        <Button type="button" variant="outline" onClick={() => setEditingUser(null)}>
          Cancel
        </Button>
      </div>
    </form>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-leo-accent to-white">
      {/* Header */}
      <header className="bg-white px-4 py-3 border-b border-gray-100">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <img 
            src={horizontalLogo} 
            alt="Leo Loves Travel" 
            className="h-10 w-auto object-contain"
          />
          <div className="flex items-center space-x-2">
            <span className="text-xs font-medium text-leo-dark">Content Manager</span>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="restaurants" className="flex items-center gap-1">
              <Utensils className="w-4 h-4" />
              <span className="hidden sm:inline">Restaurants</span>
            </TabsTrigger>
            <TabsTrigger value="attractions" className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span className="hidden sm:inline">Attractions</span>
            </TabsTrigger>
            <TabsTrigger value="destinations" className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              <span className="hidden sm:inline">Destinations</span>
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">Users</span>
            </TabsTrigger>
          </TabsList>

          {/* Restaurants Tab */}
          <TabsContent value="restaurants" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-leo-dark">
                Restaurants {!restaurantsLoading && `(${(restaurants as any[]).length})`}
              </h2>
            </div>

            {restaurantsLoading ? (
              <div className="text-center py-8">Loading restaurants...</div>
            ) : (
              <div className="grid gap-4">
                {(restaurants as any[]).map((restaurant: any) => (
                  <Card key={restaurant.id} className="border-gray-200">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-leo-dark">
                            {t(restaurant.nameKey || restaurant.name_key, restaurant.nameKey || restaurant.name_key)}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline">{restaurant.cuisineType || restaurant.cuisine_type}</Badge>
                            <div className="flex items-center">
                              <Star className="w-4 h-4 text-yellow-400 mr-1" />
                              <span className="text-sm">{restaurant.rating}</span>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            {(destinations as any[]).find((d: any) => d.id === (restaurant.destinationId || restaurant.destination_id))?.nameKey}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Attractions Tab */}
          <TabsContent value="attractions" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-leo-dark">Attractions</h2>
            </div>
            <div className="text-center py-8 text-muted-foreground">
              View attractions by visiting individual destination pages
            </div>
          </TabsContent>

          {/* Destinations Tab */}
          <TabsContent value="destinations" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-leo-dark">
                Destinations {!destinationsLoading && `(${(destinations as any[]).length})`}
              </h2>
            </div>

            {destinationsLoading ? (
              <div className="text-center py-8">Loading destinations...</div>
            ) : (
              <div className="grid gap-4">
                {(destinations as any[]).map((destination: any) => (
                  <Card key={destination.id} className="border-gray-200">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-leo-dark">
                            {destination.nameKey || destination.name_key}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline">{destination.region}</Badge>
                            <div className="flex items-center">
                              <Star className="w-4 h-4 text-yellow-400 mr-1" />
                              <span className="text-sm">{destination.rating}</span>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            {destination.attractionCount || destination.attraction_count} attractions
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-leo-dark">
                Users {!usersLoading && `(${(users as any[]).length})`}
              </h2>
              <Dialog>
                <DialogTrigger asChild>
                  <Button onClick={() => setEditingUser({})} className="bg-leo-blue hover:bg-leo-blue/90">
                    <Plus className="w-4 h-4 mr-2" />
                    Add User
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add New User</DialogTitle>
                  </DialogHeader>
                  <UserForm />
                </DialogContent>
              </Dialog>
            </div>

            {usersLoading ? (
              <div className="text-center py-8">Loading users...</div>
            ) : (
              <div className="grid gap-4">
                {(users as any[]).map((user: any) => (
                  <Card key={user.id} className="border-gray-200">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-leo-dark">{user.email}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            {(user.is_admin || user.isAdmin) && <Badge className="bg-leo-blue text-white">Admin</Badge>}
                            {(user.has_paid_access || user.hasPaidAccess) && <Badge className="bg-leo-green text-white">Paid</Badge>}
                            {!(user.has_paid_access || user.hasPaidAccess) && <Badge variant="outline">Free</Badge>}
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            Created: {new Date(user.created_at || user.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="sm" variant="outline" onClick={() => setEditingUser(user)}>
                                <Edit className="w-4 h-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-md">
                              <DialogHeader>
                                <DialogTitle>Edit User</DialogTitle>
                              </DialogHeader>
                              <UserForm user={user} />
                            </DialogContent>
                          </Dialog>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => deleteUserMutation.mutate(user.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}