import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import type { SavedItem } from "@shared/schema";
import { 
  Heart, 
  MapPin, 
  Star, 
  Calendar, 
  PartyPopper, 
  Utensils, 
  Camera,
  ArrowLeft,
  Trash2
} from "lucide-react";
import { Footer } from "@/components/Footer";
import horizontalLogo from "@assets/horizontal_1_1751096550001.png";
import { useTranslation } from "@/lib/translationSystem";

export default function Saved() {
  const [, setLocation] = useLocation();
  const { t } = useTranslation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch all saved items
  const { data: savedItems = [], isLoading } = useQuery<SavedItem[]>({
    queryKey: ['/api/saved-items'],
    retry: false,
  });

  // Remove item mutation
  const removeMutation = useMutation({
    mutationFn: async ({ itemType, itemId }: { itemType: string; itemId: number }) => {
      const response = await apiRequest('DELETE', `/api/saved-items/${itemType}/${itemId}`);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Item removed from saved list",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/saved-items'] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to remove item. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleRemoveItem = (itemType: string, itemId: number) => {
    removeMutation.mutate({ itemType, itemId });
  };

  const groupedItems = {
    destinations: savedItems.filter(item => item.itemType === 'destination'),
    attractions: savedItems.filter(item => item.itemType === 'attraction'),
    festivals: savedItems.filter(item => item.itemType === 'festival'),
    restaurants: savedItems.filter(item => item.itemType === 'restaurant'),
  };

  if (isLoading) {
    return (
      <div className="max-w-md mx-auto px-4 py-4">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded"></div>
          <div className="h-48 bg-gray-200 rounded-2xl"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-4 py-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setLocation("/")}
          className="p-2"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <img 
          src={horizontalLogo} 
          alt="Leo Loves Travel" 
          className="h-8"
        />
        <div className="w-9" />
      </div>

      {/* Page Title */}
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          <Heart className="w-6 h-6 inline mr-2 text-red-500" />
          Saved Items
        </h1>
        <p className="text-gray-600">Your favorite places and experiences</p>
      </div>

      {savedItems.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">No saved items yet</h3>
            <p className="text-gray-500 mb-4">Start exploring and save your favorite destinations, attractions, festivals, and restaurants!</p>
            <Button onClick={() => setLocation("/")} className="bg-blue-600 hover:bg-blue-700">
              Explore Vietnam
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-6">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="destinations">
              <MapPin className="w-4 h-4" />
            </TabsTrigger>
            <TabsTrigger value="attractions">
              <Camera className="w-4 h-4" />
            </TabsTrigger>
            <TabsTrigger value="festivals">
              <PartyPopper className="w-4 h-4" />
            </TabsTrigger>
            <TabsTrigger value="restaurants">
              <Utensils className="w-4 h-4" />
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {savedItems.map((item: any) => (
              <SavedItemCard
                key={`${item.itemType}-${item.itemId}`}
                item={item}
                onRemove={handleRemoveItem}
                isRemoving={removeMutation.isPending}
              />
            ))}
          </TabsContent>

          <TabsContent value="destinations" className="space-y-4">
            {groupedItems.destinations.map((item: any) => (
              <SavedItemCard
                key={`${item.itemType}-${item.itemId}`}
                item={item}
                onRemove={handleRemoveItem}
                isRemoving={removeMutation.isPending}
              />
            ))}
            {groupedItems.destinations.length === 0 && (
              <p className="text-gray-500 text-center py-8">No saved destinations</p>
            )}
          </TabsContent>

          <TabsContent value="attractions" className="space-y-4">
            {groupedItems.attractions.map((item: any) => (
              <SavedItemCard
                key={`${item.itemType}-${item.itemId}`}
                item={item}
                onRemove={handleRemoveItem}
                isRemoving={removeMutation.isPending}
              />
            ))}
            {groupedItems.attractions.length === 0 && (
              <p className="text-gray-500 text-center py-8">No saved attractions</p>
            )}
          </TabsContent>

          <TabsContent value="festivals" className="space-y-4">
            {groupedItems.festivals.map((item: any) => (
              <SavedItemCard
                key={`${item.itemType}-${item.itemId}`}
                item={item}
                onRemove={handleRemoveItem}
                isRemoving={removeMutation.isPending}
              />
            ))}
            {groupedItems.festivals.length === 0 && (
              <p className="text-gray-500 text-center py-8">No saved festivals</p>
            )}
          </TabsContent>

          <TabsContent value="restaurants" className="space-y-4">
            {groupedItems.restaurants.map((item: any) => (
              <SavedItemCard
                key={`${item.itemType}-${item.itemId}`}
                item={item}
                onRemove={handleRemoveItem}
                isRemoving={removeMutation.isPending}
              />
            ))}
            {groupedItems.restaurants.length === 0 && (
              <p className="text-gray-500 text-center py-8">No saved restaurants</p>
            )}
          </TabsContent>
        </Tabs>
      )}

      <Footer />
    </div>
  );
}

interface SavedItemCardProps {
  item: any;
  onRemove: (itemType: string, itemId: number) => void;
  isRemoving: boolean;
}

function SavedItemCard({ item, onRemove, isRemoving }: SavedItemCardProps) {
  const [, setLocation] = useLocation();

  const getItemIcon = (itemType: string) => {
    switch (itemType) {
      case 'destination':
        return <MapPin className="w-5 h-5 text-blue-600" />;
      case 'attraction':
        return <Camera className="w-5 h-5 text-green-600" />;
      case 'festival':
        return <PartyPopper className="w-5 h-5 text-purple-600" />;
      case 'restaurant':
        return <Utensils className="w-5 h-5 text-orange-600" />;
      default:
        return <Heart className="w-5 h-5 text-red-500" />;
    }
  };

  const getItemBadgeColor = (itemType: string) => {
    switch (itemType) {
      case 'destination':
        return 'bg-blue-100 text-blue-800';
      case 'attraction':
        return 'bg-green-100 text-green-800';
      case 'festival':
        return 'bg-purple-100 text-purple-800';
      case 'restaurant':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleCardClick = () => {
    if (item.itemType === 'destination') {
      setLocation(`/destination/${item.itemId}`);
    } else if (item.itemType === 'attraction') {
      setLocation(`/attraction/${item.itemId}`);
    }
    // For festivals and restaurants, they open in modals from their parent pages
  };

  return (
    <Card 
      className="hover:shadow-md transition-shadow cursor-pointer"
      onClick={handleCardClick}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3 flex-1">
            <div className="mt-1">
              {getItemIcon(item.itemType)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <h3 className="font-semibold text-gray-900 truncate">
                  {item.itemName}
                </h3>
                <Badge className={`text-xs ${getItemBadgeColor(item.itemType)}`}>
                  {item.itemType}
                </Badge>
              </div>
              {item.itemImage && (
                <div className="w-full h-24 bg-gray-200 rounded-lg mb-2 overflow-hidden">
                  <img 
                    src={item.itemImage} 
                    alt={item.itemName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Hide broken images
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                </div>
              )}
              <p className="text-sm text-gray-500">
                Saved on {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : new Date().toLocaleDateString()}
              </p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onRemove(item.itemType, item.itemId);
            }}
            disabled={isRemoving}
            className="text-red-500 hover:text-red-700 hover:bg-red-50 ml-2"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}