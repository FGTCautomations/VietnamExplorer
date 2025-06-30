import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Utensils, MapPin, ExternalLink } from "lucide-react";
import RestaurantModal from "./RestaurantModal";
import AdminImageWrapper from "@/components/AdminImageWrapper";
import SaveButton from "@/components/SaveButton";
import { useTranslation } from "@/lib/translationSystem";
import { useRestaurants } from "@/hooks/api/useRestaurants";
import { Formatter } from "@/utils/formatting";
import type { Restaurant } from "@/types";

// Vietnamese street food data
const mockStreetFood = [
  {
    id: 1,
    name: "Bánh Mì",
    description: "Vietnamese baguette sandwich with meat and vegetables",
    price: "15,000 - 30,000 VND",
    imageUrl: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200"
  },
  {
    id: 2,
    name: "Phở",
    description: "Traditional Vietnamese noodle soup with beef or chicken",
    price: "30,000 - 50,000 VND",
    imageUrl: "https://images.unsplash.com/photo-1555126634-323283e090fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200"
  },
  {
    id: 3,
    name: "Bánh Xèo",
    description: "Vietnamese savory crepe with shrimp, pork, and bean sprouts",
    price: "25,000 - 40,000 VND",
    imageUrl: "https://images.unsplash.com/photo-1559847844-5315695e6932?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200"
  },
  {
    id: 4,
    name: "Bánh Tráng Nướng",
    description: "Grilled rice paper with egg, green onions, and chili sauce",
    price: "10,000 - 20,000 VND",
    imageUrl: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200"
  },
  {
    id: 5,
    name: "Cơm Tấm",
    description: "Broken rice with grilled pork, egg, and pickled vegetables",
    price: "35,000 - 55,000 VND",
    imageUrl: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200"
  }
];

export default function FoodTab() {
  const [selectedRestaurant, setSelectedRestaurant] = useState<any>(null);
  const { t } = useTranslation();

  // Use mock food images for now - will be replaced with proper API integration
  const foodImages: any[] = [];

  // Get image URL for food item by ID
  const getFoodImageUrl = (foodId: number) => {
    const image = (foodImages as any[]).find((img: any) => img.id === foodId + 10); // Offset for food IDs
    return image?.url || mockStreetFood.find(f => f.id === foodId)?.imageUrl || '';
  };
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch restaurants
  const { data: allRestaurants = [], isLoading } = useRestaurants();

  // Get top 10 highest-rated restaurants based on Google ratings
  const topRestaurants = allRestaurants
    .filter((restaurant: Restaurant) => restaurant.rating && parseFloat(String(restaurant.rating)) > 0)
    .sort((a: Restaurant, b: Restaurant) => {
      const getRatingScore = (restaurant: Restaurant) => {
        return parseFloat(String(restaurant.rating || '0')) || 0;
      };
      return getRatingScore(b) - getRatingScore(a);
    })
    .slice(0, 10);

  const getGoogleMapsUrl = (address: string) => {
    if (!address) return null;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  };

  const handleRestaurantClick = (restaurant: Restaurant) => {
    setSelectedRestaurant(restaurant);
    setIsModalOpen(true);
  };

  const getRatingDisplay = (restaurant: Restaurant) => {
    const rating = Formatter.rating(restaurant.rating);
    
    if (rating && rating > 0) {
      return `${rating}/5`;
    }
    return null;
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      "Street Food": "bg-orange-100 text-orange-700",
      "Fine Dining": "bg-purple-100 text-purple-700",
      "Traditional": "bg-green-100 text-green-700",
      "International": "bg-blue-100 text-blue-700",
      "Cafe": "bg-yellow-100 text-yellow-700",
    };
    return colors[category] || "bg-gray-100 text-gray-700";
  };

  if (isLoading) {
    return (
      <div className="max-w-md mx-auto px-4 py-4">
        <div className="animate-pulse space-y-4">
          <div className="h-32 bg-gray-200 rounded-2xl"></div>
          <div className="h-24 bg-gray-200 rounded-xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-4 py-4">
      <Card className="bg-white shadow-sm border border-gray-100 mb-4">
        <CardContent className="p-4">
          <h3 className="font-bold text-darkText mb-3 flex items-center">
            <Utensils className="text-primary w-5 h-5 mr-2" />
            Vietnamese Cuisine
          </h3>
          
          {/* Street Food Must-Try */}
          <div className="mb-6">
            <h4 className="font-semibold text-darkText mb-3">Street Food Must-Try</h4>
            
            <div className="space-y-3">
              {mockStreetFood.map((food) => (
                <div key={food.id} className="flex items-center space-x-3 p-3 border border-gray-100 rounded-xl hover:shadow-sm transition-shadow">
                  <AdminImageWrapper
                    imageId={food.id + 100} // Offset to avoid conflicts
                    imageUrl={getFoodImageUrl(food.id) || food.imageUrl}
                    category="food"
                  >
                    <img 
                      src={getFoodImageUrl(food.id) || food.imageUrl} 
                      alt={food.name}
                      className="w-16 h-16 rounded-lg object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100";
                      }}
                    />
                  </AdminImageWrapper>
                  <div className="flex-1">
                    <h5 className="font-medium text-darkText">{food.name}</h5>
                    <p className="text-xs text-gray-600">{food.description}</p>
                    <p className="text-sm font-medium text-primary mt-1">{food.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Restaurants */}
          <div className="space-y-3">
            <h4 className="font-semibold text-darkText">{t('food.top_restaurants')}</h4>
            
            {topRestaurants.map((restaurant) => (
              <div 
                key={restaurant.id} 
                className="p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer relative"
                onClick={() => handleRestaurantClick(restaurant)}
              >
                <div className="absolute top-2 right-2" onClick={(e) => e.stopPropagation()}>
                  <SaveButton
                    itemType="restaurant"
                    itemId={restaurant.id}
                    itemName={restaurant.nameKey}
                    itemImage={restaurant.imageUrl}
                    size="sm"
                  />
                </div>
                <div className="flex items-center justify-between mb-2 pr-8">
                  <span className="font-medium text-darkText">{restaurant.nameKey}</span>
                  {getRatingDisplay(restaurant) && (
                    <div className="flex items-center">
                      <Star className="text-yellow-400 w-4 h-4 mr-1" />
                      <span className="text-xs font-medium">{getRatingDisplay(restaurant)}</span>
                    </div>
                  )}
                </div>
                <p className="text-xs text-gray-600 mb-2">{restaurant.description}</p>
                <Badge className={`text-xs ${getCategoryColor('Vietnamese')}`}>
                  {t('restaurant.category.vietnamese')}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Food Culture Tips */}
      <Card className="bg-white shadow-sm border border-gray-100 mb-4">
        <CardContent className="p-4">
          <h3 className="font-bold text-darkText mb-3">{t('food.dining_culture')}</h3>
          
          <div className="space-y-3 text-sm">
            <div className="p-3 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-800 mb-1">{t('food.street_food_etiquette')}</h4>
              <p className="text-blue-700">{t('food.street_food_tip')}</p>
            </div>
            
            <div className="p-3 bg-green-50 rounded-lg">
              <h4 className="font-medium text-green-800 mb-1">{t('food.chopstick_tips')}</h4>
              <p className="text-green-700">{t('food.chopstick_tip')}</p>
            </div>
            
            <div className="p-3 bg-yellow-50 rounded-lg">
              <h4 className="font-medium text-yellow-800 mb-1">{t('food.payment')}</h4>
              <p className="text-yellow-700">{t('food.payment_tip')}</p>
            </div>
            
            <div className="p-3 bg-purple-50 rounded-lg">
              <h4 className="font-medium text-purple-800 mb-1">{t('food.best_times')}</h4>
              <p className="text-purple-700">{t('food.best_times_tip')}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Restaurant Modal */}
      {selectedRestaurant && (
        <RestaurantModal
          restaurant={selectedRestaurant}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedRestaurant(null);
          }}
        />
      )}
    </div>
  );
}
