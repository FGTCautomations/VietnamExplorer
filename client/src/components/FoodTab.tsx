import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Utensils } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

export default function FoodTab() {
  // Fetch restaurants
  const { data: restaurants = [], isLoading } = useQuery({
    queryKey: ["/api/restaurants"],
    retry: false,
  });

  // Mock food data with authentic Vietnamese dishes
  const mockStreetFood = [
    {
      id: 1,
      name: "Phở",
      description: "Traditional noodle soup",
      price: "₫50,000 - ₫80,000",
      imageUrl: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      category: "Soup"
    },
    {
      id: 2,
      name: "Bánh Mì",
      description: "Vietnamese sandwich",
      price: "₫20,000 - ₫40,000",
      imageUrl: "https://images.unsplash.com/photo-1552611052-33e04de081de?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      category: "Sandwich"
    },
    {
      id: 3,
      name: "Gỏi Cuốn",
      description: "Fresh spring rolls",
      price: "₫30,000 - ₫60,000",
      imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      category: "Appetizer"
    },
    {
      id: 4,
      name: "Bún Chả",
      description: "Grilled pork with vermicelli",
      price: "₫60,000 - ₫90,000",
      imageUrl: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      category: "Main Course"
    }
  ];

  const mockRestaurants = [
    {
      id: 1,
      name: "Ben Thanh Market",
      description: "Ho Chi Minh City • Food court with authentic local dishes",
      rating: 4.5,
      category: "Street Food",
      city: "Ho Chi Minh City"
    },
    {
      id: 2,
      name: "Green Tangerine",
      description: "Hanoi • French-Vietnamese fusion in colonial villa",
      rating: 4.7,
      category: "Fine Dining",
      city: "Hanoi"
    },
    {
      id: 3,
      name: "Madame Hiên",
      description: "Hanoi • Traditional Vietnamese in beautiful setting",
      rating: 4.6,
      category: "Traditional",
      city: "Hanoi"
    },
    {
      id: 4,
      name: "The Deck Saigon",
      description: "Ho Chi Minh City • Riverside dining with city views",
      rating: 4.4,
      category: "International",
      city: "Ho Chi Minh City"
    }
  ];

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
                  <img 
                    src={food.imageUrl} 
                    alt={food.name}
                    className="w-16 h-16 rounded-lg object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100";
                    }}
                  />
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
            <h4 className="font-semibold text-darkText">Top Restaurants</h4>
            
            {mockRestaurants.map((restaurant) => (
              <div key={restaurant.id} className="p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-darkText">{restaurant.name}</span>
                  <div className="flex items-center">
                    <Star className="text-yellow-400 w-4 h-4 mr-1" />
                    <span className="text-xs font-medium">{restaurant.rating}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-600 mb-2">{restaurant.description}</p>
                <Badge className={`text-xs ${getCategoryColor(restaurant.category)}`}>
                  {restaurant.category}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Food Culture Tips */}
      <Card className="bg-white shadow-sm border border-gray-100 mb-4">
        <CardContent className="p-4">
          <h3 className="font-bold text-darkText mb-3">🍽️ Dining Culture</h3>
          
          <div className="space-y-3 text-sm">
            <div className="p-3 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-800 mb-1">Street Food Etiquette</h4>
              <p className="text-blue-700">Sit on low plastic stools and eat quickly. It's normal to share tables with strangers.</p>
            </div>
            
            <div className="p-3 bg-green-50 rounded-lg">
              <h4 className="font-medium text-green-800 mb-1">Chopstick Tips</h4>
              <p className="text-green-700">Never stick chopsticks upright in rice. Use spoon and chopsticks together for soup dishes.</p>
            </div>
            
            <div className="p-3 bg-yellow-50 rounded-lg">
              <h4 className="font-medium text-yellow-800 mb-1">Payment</h4>
              <p className="text-yellow-700">Many street food vendors only accept cash. Tipping is not required but appreciated.</p>
            </div>
            
            <div className="p-3 bg-purple-50 rounded-lg">
              <h4 className="font-medium text-purple-800 mb-1">Best Times</h4>
              <p className="text-purple-700">Street food is freshest in morning and evening. Avoid lunch rush for better service.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
