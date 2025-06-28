import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import { ArrowLeft, Plus, Edit, Trash2, Save, X, Users, Utensils, Calendar, MapPin, Star } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { supabase } from '@/lib/supabaseClient';
import horizontalLogo from "@assets/horizontal_1_1751096550001.png";

interface ContentManagerProps {
  onBack: () => void;
}

export default function DestinationContentManager({ onBack }: ContentManagerProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const [selectedDestination, setSelectedDestination] = useState<any>(null);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('restaurants');

  // Fetch destinations
  const { data: destinations = [], isLoading: destinationsLoading } = useQuery({
    queryKey: ['/api/destinations'],
    retry: false,
  });

  // Fetch content for selected destination
  const { data: restaurants = [] } = useQuery({
    queryKey: ['/api/destinations', selectedDestination?.id, 'restaurants'],
    enabled: !!selectedDestination?.id,
    retry: false,
  });

  const { data: attractions = [] } = useQuery({
    queryKey: ['/api/destinations', selectedDestination?.id, 'attractions'],
    enabled: !!selectedDestination?.id,
    retry: false,
  });

  const { data: festivals = [] } = useQuery({
    queryKey: ['/api/destinations', selectedDestination?.id, 'festivals'],
    enabled: !!selectedDestination?.id,
    retry: false,
  });

  // Fetch users with proper authentication
  const { data: users = [], isLoading: usersLoading } = useQuery({
    queryKey: ['/api/admin/users'],
    retry: false,
  });

  // Helper function for API requests with proper Supabase auth
  const makeRequest = async (url: string, options: any = {}) => {
    let authToken = '';
    
    if (supabase) {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        authToken = session?.access_token || '';
      } catch (error) {
        console.error('Error getting session:', error);
      }
    }
    
    const response = await fetch(url, {
      method: options.method || 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`,
        ...options.headers,
      },
      body: options.data ? JSON.stringify(options.data) : undefined,
    });
    
    if (!response.ok) {
      throw new Error(`Request failed: ${response.statusText}`);
    }
    
    return response.json();
  };

  // Restaurant mutations
  const createRestaurantMutation = useMutation({
    mutationFn: (data: any) => makeRequest('/api/restaurants', { method: 'POST', data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/destinations', selectedDestination?.id, 'restaurants'] });
      queryClient.invalidateQueries({ queryKey: ['/api/restaurants'] });
      toast({ title: "Restaurant created successfully" });
      setEditingItem(null);
    },
    onError: () => toast({ title: "Error creating restaurant", variant: "destructive" }),
  });

  const updateRestaurantMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => 
      makeRequest(`/api/restaurants/${id}`, { method: 'PUT', data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/destinations', selectedDestination?.id, 'restaurants'] });
      queryClient.invalidateQueries({ queryKey: ['/api/restaurants'] });
      toast({ title: "Restaurant updated successfully" });
      setEditingItem(null);
    },
    onError: () => toast({ title: "Error updating restaurant", variant: "destructive" }),
  });

  const deleteRestaurantMutation = useMutation({
    mutationFn: (id: number) => makeRequest(`/api/restaurants/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/destinations', selectedDestination?.id, 'restaurants'] });
      queryClient.invalidateQueries({ queryKey: ['/api/restaurants'] });
      toast({ title: "Restaurant deleted successfully" });
    },
    onError: () => toast({ title: "Error deleting restaurant", variant: "destructive" }),
  });

  // User management mutations
  const createUserMutation = useMutation({
    mutationFn: (data: any) => makeRequest('/api/admin/users', { method: 'POST', data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/users'] });
      toast({ title: "User created successfully" });
      setEditingItem(null);
    },
    onError: () => toast({ title: "Error creating user", variant: "destructive" }),
  });

  const updateUserMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => 
      makeRequest(`/api/admin/users/${id}`, { method: 'PUT', data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/users'] });
      toast({ title: "User updated successfully" });
      setEditingItem(null);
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

  const handleSaveRestaurant = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      nameKey: formData.get('name') as string,
      destinationId: selectedDestination?.id,
      rating: parseFloat(formData.get('rating') as string),
      priceRange: formData.get('priceRange') as string,
      cuisineType: formData.get('cuisineType') as string,
      specialties: formData.get('specialties') as string,
      address: formData.get('address') as string,
      phone: formData.get('phone') as string,
      openingHours: formData.get('openingHours') as string,
      ambiance: formData.get('ambiance') as string,
      imageUrl: formData.get('imageUrl') as string,
    };

    if (editingItem?.id) {
      updateRestaurantMutation.mutate({ id: editingItem.id, data });
    } else {
      createRestaurantMutation.mutate(data);
    }
  };

  const handleSaveUser = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      email: formData.get('email') as string,
      isAdmin: formData.get('isAdmin') === 'true',
      hasPaidAccess: formData.get('hasPaidAccess') === 'true',
    };

    if (editingItem?.id) {
      updateUserMutation.mutate({ id: editingItem.id, data });
    } else {
      createUserMutation.mutate(data);
    }
  };

  const RestaurantForm = ({ restaurant }: { restaurant?: any }) => (
    <form onSubmit={handleSaveRestaurant} className="space-y-4">
      <div>
        <Label htmlFor="name">Restaurant Name</Label>
        <Input
          id="name"
          name="name"
          defaultValue={restaurant?.nameKey || restaurant?.name_key || ''}
          required
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="rating">Rating</Label>
          <Input
            id="rating"
            name="rating"
            type="number"
            step="0.1"
            min="1"
            max="5"
            defaultValue={restaurant?.rating || '4.0'}
          />
        </div>
        <div>
          <Label htmlFor="priceRange">Price Range</Label>
          <Input
            id="priceRange"
            name="priceRange"
            defaultValue={restaurant?.priceRange || restaurant?.price_range || '$$'}
          />
        </div>
      </div>
      
      <div>
        <Label htmlFor="cuisineType">Cuisine Type</Label>
        <Input
          id="cuisineType"
          name="cuisineType"
          defaultValue={restaurant?.cuisineType || restaurant?.cuisine_type || 'Vietnamese'}
        />
      </div>
      
      <div>
        <Label htmlFor="specialties">Specialties</Label>
        <Textarea
          id="specialties"
          name="specialties"
          defaultValue={restaurant?.specialties || ''}
        />
      </div>
      
      <div>
        <Label htmlFor="address">Address</Label>
        <Textarea
          id="address"
          name="address"
          defaultValue={restaurant?.address || ''}
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            name="phone"
            defaultValue={restaurant?.phone || ''}
          />
        </div>
        <div>
          <Label htmlFor="openingHours">Opening Hours</Label>
          <Input
            id="openingHours"
            name="openingHours"
            defaultValue={restaurant?.openingHours || restaurant?.opening_hours || ''}
          />
        </div>
      </div>
      
      <div>
        <Label htmlFor="ambiance">Ambiance</Label>
        <Input
          id="ambiance"
          name="ambiance"
          defaultValue={restaurant?.ambiance || ''}
        />
      </div>
      
      <div>
        <Label htmlFor="imageUrl">Image URL</Label>
        <Input
          id="imageUrl"
          name="imageUrl"
          defaultValue={restaurant?.imageUrl || restaurant?.image_url || ''}
        />
      </div>
      
      <div className="flex gap-2">
        <Button type="submit" className="flex-1 bg-leo-blue hover:bg-leo-blue/90">
          <Save className="w-4 h-4 mr-2" />
          {restaurant ? 'Update' : 'Create'} Restaurant
        </Button>
        <Button type="button" variant="outline" onClick={() => setEditingItem(null)}>
          <X className="w-4 h-4 mr-2" />
          Cancel
        </Button>
      </div>
    </form>
  );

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
        <Button type="button" variant="outline" onClick={() => setEditingItem(null)}>
          Cancel
        </Button>
      </div>
    </form>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-leo-accent to-white">
      {/* Header */}
      <header className="bg-white px-4 py-3 border-b border-gray-100">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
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

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Destination Selection */}
        <div className="mb-6">
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-lg text-leo-dark">Select Destination</CardTitle>
            </CardHeader>
            <CardContent>
              {destinationsLoading ? (
                <div className="text-center py-4">Loading destinations...</div>
              ) : (
                <Select 
                  value={selectedDestination?.id?.toString() || ''} 
                  onValueChange={(value) => {
                    const dest = (destinations as any[]).find(d => d.id.toString() === value);
                    setSelectedDestination(dest);
                    setActiveTab('restaurants');
                  }}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Choose a destination to manage its content" />
                  </SelectTrigger>
                  <SelectContent>
                    {(destinations as any[]).map((destination: any) => (
                      <SelectItem key={destination.id} value={destination.id.toString()}>
                        {destination.nameKey || destination.name_key}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </CardContent>
          </Card>
        </div>

        {selectedDestination ? (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="restaurants" className="flex items-center gap-1">
                <Utensils className="w-4 h-4" />
                Restaurants
              </TabsTrigger>
              <TabsTrigger value="attractions" className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                Attractions
              </TabsTrigger>
              <TabsTrigger value="festivals" className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                Festivals
              </TabsTrigger>
              <TabsTrigger value="users" className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                Users
              </TabsTrigger>
            </TabsList>

            {/* Restaurants Tab */}
            <TabsContent value="restaurants" className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-leo-dark">
                  Restaurants in {selectedDestination.nameKey || selectedDestination.name_key} ({(restaurants as any[]).length})
                </h2>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button onClick={() => setEditingItem({})} className="bg-leo-blue hover:bg-leo-blue/90">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Restaurant
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Add Restaurant to {selectedDestination.nameKey || selectedDestination.name_key}</DialogTitle>
                    </DialogHeader>
                    <RestaurantForm />
                  </DialogContent>
                </Dialog>
              </div>

              <div className="grid gap-4">
                {(restaurants as any[]).map((restaurant: any) => (
                  <Card key={restaurant.id} className="border-gray-200">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-leo-dark">
                            {restaurant.nameKey || restaurant.name_key}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline">{restaurant.cuisineType || restaurant.cuisine_type}</Badge>
                            <div className="flex items-center">
                              <Star className="w-4 h-4 text-yellow-400 mr-1" />
                              <span className="text-sm">{restaurant.rating}</span>
                            </div>
                            <Badge variant="outline">{restaurant.priceRange || restaurant.price_range}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            {restaurant.specialties || 'Vietnamese cuisine'}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="sm" variant="outline" onClick={() => setEditingItem(restaurant)}>
                                <Edit className="w-4 h-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle>Edit Restaurant</DialogTitle>
                              </DialogHeader>
                              <RestaurantForm restaurant={restaurant} />
                            </DialogContent>
                          </Dialog>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => deleteRestaurantMutation.mutate(restaurant.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Attractions Tab */}
            <TabsContent value="attractions" className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-leo-dark">
                  Attractions in {selectedDestination.nameKey || selectedDestination.name_key} ({(attractions as any[]).length})
                </h2>
                <Button className="bg-leo-blue hover:bg-leo-blue/90">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Attraction
                </Button>
              </div>

              <div className="grid gap-4">
                {(attractions as any[]).map((attraction: any) => (
                  <Card key={attraction.id} className="border-gray-200">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-leo-dark">
                            {attraction.nameKey || attraction.name_key}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline">{attraction.category}</Badge>
                            <div className="flex items-center">
                              <Star className="w-4 h-4 text-yellow-400 mr-1" />
                              <span className="text-sm">{attraction.rating}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Festivals Tab */}
            <TabsContent value="festivals" className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-leo-dark">
                  Festivals in {selectedDestination.nameKey || selectedDestination.name_key} ({(festivals as any[]).length})
                </h2>
                <Button className="bg-leo-blue hover:bg-leo-blue/90">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Festival
                </Button>
              </div>

              <div className="grid gap-4">
                {(festivals as any[]).map((festival: any) => (
                  <Card key={festival.id} className="border-gray-200">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-leo-dark">
                            {festival.nameKey || festival.name_key}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline">{festival.festivalType || festival.festival_type}</Badge>
                            <span className="text-sm text-muted-foreground">
                              {festival.startDate || festival.start_date} - {festival.endDate || festival.end_date}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Users Tab */}
            <TabsContent value="users" className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-leo-dark">
                  Users {!usersLoading && `(${(users as any[]).length})`}
                </h2>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button onClick={() => setEditingItem({})} className="bg-leo-blue hover:bg-leo-blue/90">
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
                                <Button size="sm" variant="outline" onClick={() => setEditingItem(user)}>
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
        ) : (
          <div className="text-center py-12">
            <MapPin className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No destination selected</h3>
            <p className="mt-1 text-sm text-gray-500">
              Select a destination above to manage its restaurants, attractions, and festivals.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}