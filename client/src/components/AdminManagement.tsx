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

  const createMutation = useMutation({
    mutationFn: (data: any) => apiRequest('/api/admin/destinations', { method: 'POST', body: data }),
    onSuccess: () => {
      setIsCreating(false);
      setFormData({ slug: '', nameKey: '', descriptionKey: '', imageUrl: '', attractionCount: 0, isFeatured: false });
      useQueryClient().invalidateQueries({ queryKey: ['/api/destinations'] });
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
  
  const { data: destinations = [] } = useQuery({
    queryKey: ['/api/destinations'],
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Building className="w-5 h-5 mr-2" />
          Attractions Management
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Alert>
          <AlertDescription>
            Attractions management - Select a destination to view and manage its attractions.
          </AlertDescription>
        </Alert>
        
        <div className="mt-4">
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
      </CardContent>
    </Card>
  );
}

function RestaurantsManagement() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Utensils className="w-5 h-5 mr-2" />
          Restaurants Management
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Alert>
          <AlertDescription>
            Restaurant management interface - Add, edit, and organize restaurants by destination.
          </AlertDescription>
        </Alert>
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
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Globe className="w-5 h-5 mr-2" />
          Translations Management
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Alert>
          <AlertDescription>
            Multi-language translation management - Add and update translations for English, Vietnamese, and Chinese.
          </AlertDescription>
        </Alert>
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