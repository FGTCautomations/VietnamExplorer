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
import { useTranslation } from "@/lib/translationSystem";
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
  const { t } = useTranslation();

  const sections = [
    { id: 'destinations' as ManagementSection, label: t('admin.destinations'), icon: MapPin },
    { id: 'attractions' as ManagementSection, label: t('admin.attractions'), icon: Building },
    { id: 'restaurants' as ManagementSection, label: t('admin.restaurants'), icon: Utensils },
    { id: 'festivals' as ManagementSection, label: t('admin.festivals'), icon: Calendar },
    { id: 'transport' as ManagementSection, label: t('admin.transport'), icon: Bus },
    { id: 'translations' as ManagementSection, label: t('admin.translations'), icon: Globe },
    { id: 'images' as ManagementSection, label: t('admin.images'), icon: Upload },
    { id: 'users' as ManagementSection, label: t('admin.users'), icon: Users },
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
        return <div>{t('admin.select_section')}</div>;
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
          {t('admin.back_to_dashboard')}
        </Button>
        <h2 className="text-xl font-bold text-darkText">{t('admin.content_management')}</h2>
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

  const { data: destinations = [], isLoading } = useQuery<any[]>({
    queryKey: ['/api/destinations'],
  });

  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { t } = useTranslation();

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
        title: t('common.success'),
        description: t('admin.destination_created'),
      });
    },
    onError: (error: Error) => {
      toast({
        title: t('common.error'),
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
  const { t } = useTranslation();
  
  const { data: destinations = [] } = useQuery<any[]>({
    queryKey: ['/api/destinations'],
  });

  const { data: attractions = [] } = useQuery<any[]>({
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
        title: t('common.error'),
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDestination) {
      toast({
        title: t('common.error'),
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
  const { t } = useTranslation();
  
  const { data: destinations = [] } = useQuery<any[]>({
    queryKey: ['/api/destinations'],
  });

  const { data: restaurants = [] } = useQuery<any[]>({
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
        title: t('common.error'),
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDestination) {
      toast({
        title: t('common.error'),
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
  const { t } = useTranslation();

  const { data: translations = [] } = useQuery<any[]>({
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
        title: t('common.error'),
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
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    category: '',
    title: '',
    description: '',
    alt_text: '',
    usage_context: ''
  });
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  // Fetch all app images
  const { data: images = [], isLoading, refetch } = useQuery({
    queryKey: ["/api/app-images", selectedCategory],
    queryFn: async () => {
      const url = selectedCategory === 'all' 
        ? '/api/app-images' 
        : `/api/app-images/${selectedCategory}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch images');
      return response.json();
    },
    retry: false,
  });

  // Upload mutation
  const uploadMutation = useMutation({
    mutationFn: async (imageData: FormData) => {
      const response = await fetch('/api/app-images', {
        method: 'POST',
        body: imageData,
      });
      if (!response.ok) throw new Error('Failed to upload image');
      return response.json();
    },
    onSuccess: () => {
      refetch();
      setIsUploadOpen(false);
      setSelectedFiles([]);
      setUploadForm({
        category: '',
        title: '',
        description: '',
        alt_text: '',
        usage_context: ''
      });
      toast({ title: "Image uploaded successfully" });
    },
    onError: (error: Error) => {
      toast({ title: "Upload failed", description: error.message, variant: "destructive" });
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (imageId: number) => {
      const response = await fetch(`/api/app-images/${imageId}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete image');
      return response.json();
    },
    onSuccess: () => {
      refetch();
      toast({ title: "Image deleted successfully" });
    },
    onError: (error: Error) => {
      toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number, data: any }) => {
      const response = await fetch(`/api/app-images/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`Failed to update image: ${errorData}`);
      }
      return response.json();
    },
    onSuccess: () => {
      refetch();
    },
    onError: (error: Error) => {
      console.error('Update error:', error);
      toast({ title: "Update failed", description: error.message, variant: "destructive" });
    },
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSelectedFiles(Array.from(e.target.files));
    }
  };

  const handleUpload = () => {
    if (selectedFiles.length === 0 || !uploadForm.category || !uploadForm.title) {
      toast({ title: "Please fill in required fields and select files", variant: "destructive" });
      return;
    }

    console.log('Uploading files:', selectedFiles.length);
    selectedFiles.forEach((file, index) => {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('category', uploadForm.category);
      formData.append('title', `${uploadForm.title}${selectedFiles.length > 1 ? ` ${index + 1}` : ''}`);
      formData.append('description', uploadForm.description);
      formData.append('alt_text', uploadForm.alt_text);
      formData.append('usage_context', uploadForm.usage_context);
      
      console.log('Uploading file:', file.name);
      uploadMutation.mutate(formData);
    });
  };

  const handleReplace = async (imageId: number, file: File) => {
    if (!file) {
      toast({ title: "No file selected", variant: "destructive" });
      return;
    }

    console.log('Starting replace for image ID:', imageId);
    console.log('File details:', {
      name: file.name,
      size: file.size,
      type: file.type,
      lastModified: file.lastModified
    });

    const formData = new FormData();
    formData.append('image', file);
    
    // Log FormData contents
    console.log('FormData has image file:', formData.has('image'));
    
    try {
      const response = await fetch(`/api/app-images/${imageId}/replace`, {
        method: 'POST',
        body: formData,
      });
      
      console.log('Replace response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Replace error response:', errorText);
        throw new Error(`Failed to replace image: ${response.status} - ${errorText}`);
      }
      
      const result = await response.json();
      console.log('Replace successful:', result);
      
      // Force complete cache clear and immediate refresh
      queryClient.clear();
      
      toast({ title: "Image replaced successfully", description: `Updated with ${file.name}` });
      
      // Immediate page refresh to show new image
      window.location.reload();
      
      return result;
    } catch (error) {
      console.error('Replace error:', error);
      toast({ 
        title: "Replace failed", 
        description: error instanceof Error ? error.message : "Unknown error occurred", 
        variant: "destructive" 
      });
      throw error;
    }
  };

  const categories = [
    'destinations', 'attractions', 'restaurants', 'festivals', 
    'culture', 'transport', 'food', 'general', 'heroes', 'backgrounds'
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Manage App Images</h3>
        <Button onClick={() => setIsUploadOpen(true)}>
          <Upload className="w-4 h-4 mr-2" />
          Upload Images
        </Button>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={selectedCategory === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setSelectedCategory('all')}
        >
          All Images
        </Button>
        {categories.map(category => (
          <Button
            key={category}
            variant={selectedCategory === category ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedCategory(category)}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </Button>
        ))}
      </div>

      {/* Images Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="animate-pulse">
              <div className="h-48 bg-gray-200 rounded-lg"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {(images as any[]).map((image: any) => (
            <Card key={image.id} className="overflow-hidden">
              <div className="relative h-32">
                <div className="w-full h-full bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center border-2 border-dashed border-gray-300">
                  <img
                    src={image.url || `/uploads/${image.filename}`}
                    alt={image.altText || image.title}
                    className="w-full h-full object-cover rounded"
                    onError={(e) => {
                      // If image fails to load, try fallback URL then show placeholder
                      const target = e.target as HTMLImageElement;
                      if (!target.dataset.fallbackTried) {
                        target.dataset.fallbackTried = 'true';
                        target.src = `/uploads/${image.filename}`;
                        return;
                      }
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = `<div class="flex flex-col items-center justify-center h-full text-gray-500 bg-gradient-to-br from-blue-50 to-green-50 rounded">
                          <div class="text-2xl mb-2">🖼️</div>
                          <span class="text-xs text-center font-medium">${image.title || 'No Image'}</span>
                          <span class="text-xs text-gray-400 uppercase">${image.category}</span>
                          <span class="text-xs text-blue-600 mt-1">${image.usageContext || ''}</span>
                        </div>`;
                      }
                    }}
                  />
                </div>
                <div className="absolute top-1 right-1 flex gap-1">
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => deleteMutation.mutate(image.id)}
                    className="h-6 w-6 p-0"
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-2">
                <div className="space-y-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-medium text-xs truncate flex-1">{image.title}</h4>
                    <Badge variant="outline" className="text-xs ml-1">
                      {image.category}
                    </Badge>
                  </div>
                  {image.usageContext && (
                    <p className="text-xs text-blue-600 truncate">Used: {image.usageContext}</p>
                  )}
                  <p className="text-xs text-gray-500 truncate">{image.url || `/uploads/${image.filename}`}</p>
                  
                  {/* Replace Image */}
                  <div className="pt-2">
                    <input
                      type="file"
                      accept="image/*"
                      id={`replace-${image.id}`}
                      className="hidden"
                      onChange={async (e) => {
                        console.log('Replace file input changed:', e.target.files);
                        if (e.target.files && e.target.files[0]) {
                          const file = e.target.files[0];
                          console.log('Replace selected file:', file.name, file.size, file.type);
                          
                          // Skip file type validation for now to debug
                          console.log('File validation passed for:', file.type);
                          
                          // Show immediate feedback
                          toast({ title: "Starting replace...", description: `Replacing with ${file.name}` });
                          
                          try {
                            await handleReplace(image.id, file);
                          } catch (error) {
                            console.error('Replace failed in onChange:', error);
                          }
                          
                          // Reset input after handling
                          e.target.value = '';
                        } else {
                          console.log('No files selected in replace input');
                        }
                      }}
                    />
                    <label htmlFor={`replace-${image.id}`} className="cursor-pointer block">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full h-6 text-xs bg-blue-50 hover:bg-blue-100 border-blue-200" 
                        type="button"
                        onClick={() => {
                          console.log('Replace button clicked for image ID:', image.id);
                          document.getElementById(`replace-${image.id}`)?.click();
                        }}
                      >
                        <Upload className="w-3 h-3 mr-1" />
                        Replace
                      </Button>
                    </label>
                  </div>

                  {/* Quick Edit */}
                  <div className="grid grid-cols-1 gap-1">
                    <input
                      type="text"
                      placeholder="Title"
                      value={image.title || ''}
                      onChange={(e) => {
                        updateMutation.mutate({
                          id: image.id,
                          data: { title: e.target.value }
                        });
                      }}
                      className="text-xs p-1 border rounded h-6"
                    />
                    <select
                      value={image.category || ''}
                      onChange={(e) => {
                        updateMutation.mutate({
                          id: image.id,
                          data: { category: e.target.value }
                        });
                      }}
                      className="text-xs p-1 border rounded h-6"
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Upload Modal */}
      {isUploadOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Upload New Images</h3>
              <Button variant="outline" size="sm" onClick={() => setIsUploadOpen(false)}>
                ×
              </Button>
            </div>
          
          <div className="space-y-4">
            {/* File Selection */}
            <div>
              <label className="block text-sm font-medium mb-2">Select Images</label>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileSelect}
                className="w-full p-2 border rounded"
              />
              {selectedFiles.length > 0 && (
                <p className="text-sm text-gray-600 mt-1">
                  {selectedFiles.length} file(s) selected
                </p>
              )}
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium mb-2">Category *</label>
              <select
                value={uploadForm.category}
                onChange={(e) => setUploadForm({...uploadForm, category: e.target.value})}
                className="w-full p-2 border rounded"
                required
              >
                <option value="">Select category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
                ))}
              </select>
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm font-medium mb-2">Title *</label>
              <input
                type="text"
                value={uploadForm.title}
                onChange={(e) => setUploadForm({...uploadForm, title: e.target.value})}
                className="w-full p-2 border rounded"
                placeholder="Image title"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                value={uploadForm.description}
                onChange={(e) => setUploadForm({...uploadForm, description: e.target.value})}
                className="w-full p-2 border rounded"
                placeholder="Image description"
                rows={2}
              />
            </div>

            {/* Alt Text */}
            <div>
              <label className="block text-sm font-medium mb-2">Alt Text</label>
              <input
                type="text"
                value={uploadForm.alt_text}
                onChange={(e) => setUploadForm({...uploadForm, alt_text: e.target.value})}
                className="w-full p-2 border rounded"
                placeholder="Alternative text for accessibility"
              />
            </div>

            {/* Usage Context */}
            <div>
              <label className="block text-sm font-medium mb-2">Usage Context</label>
              <input
                type="text"
                value={uploadForm.usage_context}
                onChange={(e) => setUploadForm({...uploadForm, usage_context: e.target.value})}
                className="w-full p-2 border rounded"
                placeholder="Where this image will be used"
              />
            </div>
          </div>

            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setIsUploadOpen(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleUpload}
                disabled={uploadMutation.isPending}
              >
                {uploadMutation.isPending ? 'Uploading...' : 'Upload'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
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