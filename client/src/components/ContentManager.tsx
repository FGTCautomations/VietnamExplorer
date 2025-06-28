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
import { ArrowLeft, Plus, Edit, Trash2, Save, X, Users, Utensils, Calendar, MapPin, Eye, Star } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import horizontalLogo from "@assets/horizontal_1_1751096550001.png";

interface ContentManagerProps {
  onBack: () => void;
}

export default function ContentManager({ onBack }: ContentManagerProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [editingItem, setEditingItem] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('restaurants');

  // Fetch all data with proper typing
  const { data: destinations = [] } = useQuery({
    queryKey: ['/api/destinations'],
    retry: false,
  }) as { data: any[] };

  const { data: restaurants = [] } = useQuery({
    queryKey: ['/api/restaurants'],
    retry: false,
  }) as { data: any[] };

  const { data: users = [] } = useQuery({
    queryKey: ['/api/admin/users'],
    retry: false,
  }) as { data: any[] };

  // Simplified data fetching for attractions and festivals
  const allAttractions: any[] = [];
  const allFestivals: any[] = [];

  // Helper function for API requests
  const makeRequest = async (url: string, options: any = {}) => {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
        ...options.headers,
      },
      body: options.data ? JSON.stringify(options.data) : options.body,
    });
    
    if (!response.ok) {
      throw new Error(`Request failed: ${response.statusText}`);
    }
    
    return response.json();
  };

  // Mutations for CRUD operations
  const createRestaurantMutation = useMutation({
    mutationFn: (data: any) => makeRequest('/api/restaurants', { method: 'POST', data }),
    onSuccess: () => {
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
      queryClient.invalidateQueries({ queryKey: ['/api/restaurants'] });
      toast({ title: "Restaurant updated successfully" });
      setEditingItem(null);
    },
    onError: () => toast({ title: "Error updating restaurant", variant: "destructive" }),
  });

  const deleteRestaurantMutation = useMutation({
    mutationFn: (id: number) => makeRequest(`/api/restaurants/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/restaurants'] });
      toast({ title: "Restaurant deleted successfully" });
    },
    onError: () => toast({ title: "Error deleting restaurant", variant: "destructive" }),
  });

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
      destinationId: parseInt(formData.get('destinationId') as string),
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
      
      <div>
        <Label htmlFor="destinationId">Destination</Label>
        <Select name="destinationId" defaultValue={restaurant?.destinationId?.toString() || restaurant?.destination_id?.toString() || ''}>
          <SelectTrigger>
            <SelectValue placeholder="Select destination" />
          </SelectTrigger>
          <SelectContent>
            {destinations.map((dest: any) => (
              <SelectItem key={dest.id} value={dest.id.toString()}>
                {dest.nameKey || dest.name_key}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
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
          defaultValue={restaurant?.cuisineType || restaurant?.cuisine_type || ''}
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
        <Button type="submit" className="flex-1">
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
        <Select name="isAdmin" defaultValue={user?.isAdmin ? 'true' : 'false'}>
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
        <Select name="hasPaidAccess" defaultValue={user?.hasPaidAccess ? 'true' : 'false'}>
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
        <Button type="submit" className="flex-1">
          <Save className="w-4 h-4 mr-2" />
          {user ? 'Update' : 'Create'} User
        </Button>
        <Button type="button" variant="outline" onClick={() => setEditingItem(null)}>
          <X className="w-4 h-4 mr-2" />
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
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="restaurants" className="flex items-center gap-1">
              <Utensils className="w-4 h-4" />
              <span className="hidden sm:inline">Restaurants</span>
            </TabsTrigger>
            <TabsTrigger value="attractions" className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span className="hidden sm:inline">Attractions</span>
            </TabsTrigger>
            <TabsTrigger value="festivals" className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span className="hidden sm:inline">Festivals</span>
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
              <h2 className="text-2xl font-bold text-leo-dark">Restaurants ({restaurants.length})</h2>
              <Dialog>
                <DialogTrigger asChild>
                  <Button onClick={() => setEditingItem({})}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Restaurant
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Add New Restaurant</DialogTitle>
                  </DialogHeader>
                  <RestaurantForm />
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-4">
              {restaurants.map((restaurant: any) => (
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
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {destinations.find((d: any) => d.id === restaurant.destinationId || d.id === restaurant.destination_id)?.nameKey}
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
              <h2 className="text-2xl font-bold text-leo-dark">Attractions ({allAttractions.length})</h2>
            </div>

            <div className="grid gap-4">
              {allAttractions.map((attraction: any) => (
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
                        <p className="text-sm text-muted-foreground mt-1">
                          {destinations.find((d: any) => d.id === attraction.destinationId || d.id === attraction.destination_id)?.nameKey}
                        </p>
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
              <h2 className="text-2xl font-bold text-leo-dark">Festivals ({allFestivals.length})</h2>
            </div>

            <div className="grid gap-4">
              {allFestivals.map((festival: any) => (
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
                        <p className="text-sm text-muted-foreground mt-1">
                          {destinations.find((d: any) => d.id === festival.destinationId || d.id === festival.destination_id)?.nameKey}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Destinations Tab */}
          <TabsContent value="destinations" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-leo-dark">Destinations ({destinations.length})</h2>
            </div>

            <div className="grid gap-4">
              {destinations.map((destination: any) => (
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
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-leo-dark">Users ({users.length})</h2>
              <Dialog>
                <DialogTrigger asChild>
                  <Button onClick={() => setEditingItem({})}>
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

            <div className="grid gap-4">
              {users.map((user: any) => (
                <Card key={user.id} className="border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-semibold text-leo-dark">{user.email}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          {user.isAdmin && <Badge className="bg-leo-blue text-white">Admin</Badge>}
                          {user.hasPaidAccess && <Badge className="bg-leo-green text-white">Paid</Badge>}
                          {!user.hasPaidAccess && <Badge variant="outline">Free</Badge>}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          Created: {new Date(user.createdAt).toLocaleDateString()}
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
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}