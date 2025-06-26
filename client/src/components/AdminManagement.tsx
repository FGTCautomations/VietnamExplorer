import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  Plus, 
  MapPin, 
  Building, 
  Utensils, 
  Calendar,
  Bus,
  Globe,
  Upload,
  Trash2,
  Edit,
  Save,
  X,
  Users,
  ArrowLeft
} from "lucide-react";

type ManagementSection = 'destinations' | 'attractions' | 'restaurants' | 'festivals' | 'transport' | 'translations' | 'images' | 'users';

interface AdminManagementProps {
  onBack: () => void;
}

export default function AdminManagement({ onBack }: AdminManagementProps) {
  const [activeSection, setActiveSection] = useState<ManagementSection>('destinations');
  const [isCreating, setIsCreating] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const sections = [
    { id: 'destinations' as ManagementSection, label: 'Destinations', icon: MapPin },
    { id: 'attractions' as ManagementSection, label: 'Attractions', icon: Building },
    { id: 'restaurants' as ManagementSection, label: 'Restaurants', icon: Utensils },
    { id: 'festivals' as ManagementSection, label: 'Festivals', icon: Calendar },
    { id: 'transport' as ManagementSection, label: 'Transport', icon: Bus },
    { id: 'translations' as ManagementSection, label: 'Translations', icon: Globe },
    { id: 'images' as ManagementSection, label: 'Images', icon: Upload },
    { id: 'users' as ManagementSection, label: 'Users', icon: Users },
  ];

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'destinations':
        return <DestinationsManagement />;
      case 'attractions':
        return <AttractionsManagement />;
      case 'restaurants':
        return <RestaurantsManagement />;
      case 'festivals':
        return <FestivalsManagement />;
      case 'transport':
        return <TransportManagement />;
      case 'translations':
        return <TranslationsManagement />;
      case 'images':
        return <ImagesManagement />;
      case 'users':
        return <UsersManagement />;
      default:
        return <div>Select a section to manage</div>;
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="flex items-center"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>
        <h2 className="text-xl font-bold text-darkText">Content Management</h2>
      </div>

      {/* Section Navigation */}
      <div className="grid grid-cols-2 gap-2 mb-6">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <Button
              key={section.id}
              variant={activeSection === section.id ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveSection(section.id)}
              className="flex items-center justify-center p-3 h-auto"
            >
              <Icon className="w-4 h-4 mr-2" />
              <span className="text-xs">{section.label}</span>
            </Button>
          );
        })}
      </div>

      {/* Section Content */}
      <div className="space-y-4">
        {renderSectionContent()}
      </div>
    </div>
  );
}

function DestinationsManagement() {
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState({
    slug: '',
    nameKey: '',
    descriptionKey: '',
    imageUrl: '',
    attractionCount: 0,
    isFeatured: false,
  });

  const { data: destinations = [], isLoading } = useQuery({
    queryKey: ['/api/destinations'],
  });

  const queryClient = useQueryClient();
  const { toast } = useToast();

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch('/api/admin/destinations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to create destination');
      }
      
      return response.json();
    },
    onSuccess: () => {
      setIsCreating(false);
      setFormData({ slug: '', nameKey: '', descriptionKey: '', imageUrl: '', attractionCount: 0, isFeatured: false });
      queryClient.invalidateQueries({ queryKey: ['/api/destinations'] });
      toast({
        title: "Success",
        description: "Destination created successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate(formData);
  };

  if (isLoading) {
    return <div>Loading destinations...</div>;
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <MapPin className="w-5 h-5 mr-2" />
            Destinations ({destinations.length})
          </CardTitle>
          <Button size="sm" onClick={() => setIsCreating(!isCreating)}>
            {isCreating ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isCreating && (
          <form onSubmit={handleSubmit} className="space-y-4 mb-6 p-4 border rounded-lg">
            <div>
              <Label htmlFor="slug">Slug</Label>
              <Input
                id="slug"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                placeholder="ho-chi-minh-city"
                required
              />
            </div>
            <div>
              <Label htmlFor="nameKey">Name Key</Label>
              <Input
                id="nameKey"
                value={formData.nameKey}
                onChange={(e) => setFormData({ ...formData, nameKey: e.target.value })}
                placeholder="Ho Chi Minh City"
                required
              />
            </div>
            <div>
              <Label htmlFor="descriptionKey">Description Key</Label>
              <Textarea
                id="descriptionKey"
                value={formData.descriptionKey}
                onChange={(e) => setFormData({ ...formData, descriptionKey: e.target.value })}
                placeholder="Vibrant metropolis in southern Vietnam..."
                required
              />
            </div>
            <div>
              <Label htmlFor="imageUrl">Image URL</Label>
              <Input
                id="imageUrl"
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                placeholder="https://example.com/image.jpg"
              />
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="isFeatured"
                checked={formData.isFeatured}
                onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
              />
              <Label htmlFor="isFeatured">Featured Destination</Label>
            </div>
            <Button type="submit" disabled={createMutation.isPending}>
              {createMutation.isPending ? 'Creating...' : 'Create Destination'}
            </Button>
          </form>
        )}

        <div className="space-y-2">
          {destinations.map((destination: any) => (
            <div key={destination.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <div className="font-medium">{destination.nameKey}</div>
                <div className="text-sm text-gray-600">/{destination.slug}</div>
                {destination.isFeatured && (
                  <Badge className="mt-1" variant="secondary">Featured</Badge>
                )}
              </div>
              <div className="flex space-x-2">
                <Button size="sm" variant="outline">
                  <Edit className="w-3 h-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function AttractionsManagement() {
  const [isCreating, setIsCreating] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState('');
  const [formData, setFormData] = useState({
    destinationId: 0,
    nameKey: '',
    descriptionKey: '',
    imageUrl: '',
    rating: '',
    category: '',
    visitDuration: '',
    entryFee: '',
    openingHours: '',
  });

  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  const { data: destinations = [] } = useQuery({
    queryKey: ['/api/destinations'],
  });

  const { data: attractions = [] } = useQuery({
    queryKey: ['/api/destinations', selectedDestination, 'attractions'],
    enabled: !!selectedDestination,
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch('/api/admin/attractions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to create attraction');
      }
      
      return response.json();
    },
    onSuccess: () => {
      setIsCreating(false);
      setFormData({
        destinationId: 0,
        nameKey: '',
        descriptionKey: '',
        imageUrl: '',
        rating: '',
        category: '',
        visitDuration: '',
        entryFee: '',
        openingHours: '',
      });
      queryClient.invalidateQueries({ queryKey: ['/api/destinations', selectedDestination, 'attractions'] });
      toast({
        title: "Success",
        description: "Attraction created successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDestination) {
      toast({
        title: "Error",
        description: "Please select a destination first",
        variant: "destructive",
      });
      return;
    }
    createMutation.mutate({
      ...formData,
      destinationId: parseInt(selectedDestination),
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <Building className="w-5 h-5 mr-2" />
            Attractions Management
          </CardTitle>
          {selectedDestination && (
            <Button size="sm" onClick={() => setIsCreating(!isCreating)}>
              {isCreating ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <Label>Select Destination</Label>
          <Select value={selectedDestination} onValueChange={setSelectedDestination}>
            <SelectTrigger>
              <SelectValue placeholder="Choose a destination" />
            </SelectTrigger>
            <SelectContent>
              {destinations.map((dest: any) => (
                <SelectItem key={dest.id} value={dest.id.toString()}>
                  {dest.nameKey}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {isCreating && selectedDestination && (
          <form onSubmit={handleSubmit} className="space-y-4 mb-6 p-4 border rounded-lg">
            <div>
              <Label htmlFor="nameKey">Attraction Name</Label>
              <Input
                id="nameKey"
                value={formData.nameKey}
                onChange={(e) => setFormData({ ...formData, nameKey: e.target.value })}
                placeholder="Ben Thanh Market"
                required
              />
            </div>
            <div>
              <Label htmlFor="descriptionKey">Description</Label>
              <Textarea
                id="descriptionKey"
                value={formData.descriptionKey}
                onChange={(e) => setFormData({ ...formData, descriptionKey: e.target.value })}
                placeholder="Historic market in the heart of Ho Chi Minh City..."
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="category">Category</Label>
                <Input
                  id="category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="Market, Museum, Temple"
                />
              </div>
              <div>
                <Label htmlFor="rating">Rating</Label>
                <Input
                  id="rating"
                  value={formData.rating}
                  onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                  placeholder="4.5/5"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="imageUrl">Image URL</Label>
              <Input
                id="imageUrl"
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                placeholder="https://example.com/image.jpg"
              />
            </div>
            <Button type="submit" disabled={createMutation.isPending}>
              {createMutation.isPending ? 'Creating...' : 'Create Attraction'}
            </Button>
          </form>
        )}

        {selectedDestination && attractions.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-medium">Existing Attractions ({attractions.length})</h4>
            {attractions.map((attraction: any) => (
              <div key={attraction.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="font-medium">{attraction.nameKey}</div>
                  <div className="text-sm text-gray-600">{attraction.category} • {attraction.rating}</div>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <Edit className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function RestaurantsManagement() {
  const [isCreating, setIsCreating] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState('');
  const [formData, setFormData] = useState({
    destinationId: 0,
    nameKey: '',
    descriptionKey: '',
    category: '',
    priceRange: '',
    rating: '',
    imageUrl: '',
  });

  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  const { data: destinations = [] } = useQuery({
    queryKey: ['/api/destinations'],
  });

  const { data: restaurants = [] } = useQuery({
    queryKey: ['/api/restaurants'],
    select: (data: any[]) => selectedDestination 
      ? data.filter(r => r.destinationId === parseInt(selectedDestination))
      : data
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch('/api/admin/restaurants', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to create restaurant');
      }
      
      return response.json();
    },
    onSuccess: () => {
      setIsCreating(false);
      setFormData({
        destinationId: 0,
        nameKey: '',
        descriptionKey: '',
        category: '',
        priceRange: '',
        rating: '',
        imageUrl: '',
      });
      queryClient.invalidateQueries({ queryKey: ['/api/restaurants'] });
      toast({
        title: "Success",
        description: "Restaurant created successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDestination) {
      toast({
        title: "Error",
        description: "Please select a destination first",
        variant: "destructive",
      });
      return;
    }
    createMutation.mutate({
      ...formData,
      destinationId: parseInt(selectedDestination),
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <Utensils className="w-5 h-5 mr-2" />
            Restaurants Management
          </CardTitle>
          {selectedDestination && (
            <Button size="sm" onClick={() => setIsCreating(!isCreating)}>
              {isCreating ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <Label>Select Destination</Label>
          <Select value={selectedDestination} onValueChange={setSelectedDestination}>
            <SelectTrigger>
              <SelectValue placeholder="Choose a destination" />
            </SelectTrigger>
            <SelectContent>
              {destinations.map((dest: any) => (
                <SelectItem key={dest.id} value={dest.id.toString()}>
                  {dest.nameKey}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {isCreating && selectedDestination && (
          <form onSubmit={handleSubmit} className="space-y-4 mb-6 p-4 border rounded-lg">
            <div>
              <Label htmlFor="nameKey">Restaurant Name</Label>
              <Input
                id="nameKey"
                value={formData.nameKey}
                onChange={(e) => setFormData({ ...formData, nameKey: e.target.value })}
                placeholder="Pho 2000"
                required
              />
            </div>
            <div>
              <Label htmlFor="descriptionKey">Description</Label>
              <Textarea
                id="descriptionKey"
                value={formData.descriptionKey}
                onChange={(e) => setFormData({ ...formData, descriptionKey: e.target.value })}
                placeholder="Famous pho restaurant serving traditional Vietnamese noodle soup..."
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="category">Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Vietnamese">Vietnamese</SelectItem>
                    <SelectItem value="International">International</SelectItem>
                    <SelectItem value="Street Food">Street Food</SelectItem>
                    <SelectItem value="Fine Dining">Fine Dining</SelectItem>
                    <SelectItem value="Cafe">Cafe</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="priceRange">Price Range</Label>
                <Select
                  value={formData.priceRange}
                  onValueChange={(value) => setFormData({ ...formData, priceRange: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select price range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="$">$ - Budget</SelectItem>
                    <SelectItem value="$$">$$ - Mid-range</SelectItem>
                    <SelectItem value="$$$">$$$ - Upscale</SelectItem>
                    <SelectItem value="$$$$">$$$$ - Fine Dining</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="rating">Rating</Label>
              <Input
                id="rating"
                value={formData.rating}
                onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                placeholder="4.5/5"
              />
            </div>
            <div>
              <Label htmlFor="imageUrl">Image URL</Label>
              <Input
                id="imageUrl"
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                placeholder="https://example.com/image.jpg"
              />
            </div>
            <Button type="submit" disabled={createMutation.isPending}>
              {createMutation.isPending ? 'Creating...' : 'Create Restaurant'}
            </Button>
          </form>
        )}

        {selectedDestination && restaurants.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-medium">Existing Restaurants ({restaurants.length})</h4>
            {restaurants.map((restaurant: any) => (
              <div key={restaurant.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="font-medium">{restaurant.nameKey}</div>
                  <div className="text-sm text-gray-600">{restaurant.category} • {restaurant.priceRange} • {restaurant.rating}</div>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <Edit className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function FestivalsManagement() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Calendar className="w-5 h-5 mr-2" />
          Festivals Management
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Alert>
          <AlertDescription>
            Festival management interface - Manage cultural events and festivals by destination and date.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}

function TransportManagement() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Bus className="w-5 h-5 mr-2" />
          Transport Management
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Alert>
          <AlertDescription>
            Transportation options management - Add and update transport methods, routes, and pricing.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}

function TranslationsManagement() {
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState({
    key: '',
    language: 'en',
    value: '',
  });

  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: translations = [] } = useQuery({
    queryKey: ['/api/translations', selectedLanguage],
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch('/api/admin/translations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to create translation');
      }
      
      return response.json();
    },
    onSuccess: () => {
      setIsCreating(false);
      setFormData({ key: '', language: selectedLanguage, value: '' });
      queryClient.invalidateQueries({ queryKey: ['/api/translations', selectedLanguage] });
      toast({
        title: "Success",
        description: "Translation created successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate({
      ...formData,
      language: selectedLanguage,
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <Globe className="w-5 h-5 mr-2" />
            Translations Management
          </CardTitle>
          <Button size="sm" onClick={() => setIsCreating(!isCreating)}>
            {isCreating ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <Label>Select Language</Label>
          <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">🇺🇸 English</SelectItem>
              <SelectItem value="vi">🇻🇳 Vietnamese</SelectItem>
              <SelectItem value="zh">🇨🇳 Chinese</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {isCreating && (
          <form onSubmit={handleSubmit} className="space-y-4 mb-6 p-4 border rounded-lg">
            <div>
              <Label htmlFor="key">Translation Key</Label>
              <Input
                id="key"
                value={formData.key}
                onChange={(e) => setFormData({ ...formData, key: e.target.value })}
                placeholder="destination.ho_chi_minh_city.name"
                required
              />
            </div>
            <div>
              <Label htmlFor="value">Translation Value</Label>
              <Textarea
                id="value"
                value={formData.value}
                onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                placeholder="Ho Chi Minh City"
                required
              />
            </div>
            <Button type="submit" disabled={createMutation.isPending}>
              {createMutation.isPending ? 'Creating...' : 'Create Translation'}
            </Button>
          </form>
        )}

        <div className="space-y-2">
          <h4 className="font-medium">Existing Translations ({translations.length})</h4>
          <div className="max-h-64 overflow-y-auto space-y-2">
            {translations.map((translation: any) => (
              <div key={translation.key} className="flex items-start justify-between p-3 border rounded-lg">
                <div className="flex-1">
                  <div className="font-mono text-sm text-blue-600">{translation.key}</div>
                  <div className="text-sm mt-1">{translation.value}</div>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <Edit className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ImagesManagement() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Upload className="w-5 h-5 mr-2" />
          Images Management
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Alert>
          <AlertDescription>
            Image asset management - Upload, organize, and manage images for destinations, restaurants, and app content.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}

function UsersManagement() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Users className="w-5 h-5 mr-2" />
          Users Management
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Alert>
          <AlertDescription>
            User management and analytics - View user statistics, premium access status, and payment history.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}