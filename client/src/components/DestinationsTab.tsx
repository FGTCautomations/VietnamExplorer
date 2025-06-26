import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Star, MapPin } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";

export default function DestinationsTab() {
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();

  // Fetch destinations
  const { data: destinations = [], isLoading } = useQuery({
    queryKey: ["/api/destinations"],
    retry: false,
  });

  // Fetch featured destinations
  const { data: featuredDestinations = [] } = useQuery({
    queryKey: ["/api/destinations/featured"],
    retry: false,
  });

  const handleDestinationClick = (destination: any) => {
    setLocation(`/destination/${destination.slug}`);
  };

  // Mock data for now since we don't have real destination data yet
  const mockFeaturedDestinations = [
    {
      id: 1,
      slug: "ho-chi-minh-city",
      nameKey: "Ho Chi Minh City",
      descriptionKey: "Vietnam's bustling economic center with modern skyscrapers, historic landmarks, and vibrant street life.",
      imageUrl: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
      rating: "4.7",
      attractionCount: 15,
      categories: ["Culture", "History"]
    },
    {
      id: 2,
      slug: "hanoi",
      nameKey: "Hanoi",
      descriptionKey: "Vietnam's capital city blending ancient traditions with French colonial architecture and modern development.",
      imageUrl: "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
      rating: "4.8",
      attractionCount: 18,
      categories: ["Historic", "Food"]
    },
    {
      id: 3,
      slug: "halong-bay",
      nameKey: "Hạ Long Bay",
      descriptionKey: "UNESCO World Heritage site featuring thousands of limestone karsts and emerald waters.",
      imageUrl: "https://images.unsplash.com/photo-1528127269322-539801943592?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
      rating: "4.9",
      attractionCount: 8,
      categories: ["Nature", "Cruise"]
    },
    {
      id: 4,
      slug: "hoi-an",
      nameKey: "Hội An",
      descriptionKey: "Ancient trading port with well-preserved architecture, colorful lanterns, and riverside charm.",
      imageUrl: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
      rating: "4.8",
      attractionCount: 12,
      categories: ["Ancient", "Shopping"]
    }
  ];

  const mockOtherDestinations = [
    { id: 5, name: "Da Nang", attractions: 6, color: "from-blue-400 to-blue-600" },
    { id: 6, name: "Sapa", attractions: 9, color: "from-green-400 to-green-600" },
    { id: 7, name: "Mekong Delta", attractions: 7, color: "from-purple-400 to-purple-600" },
    { id: 8, name: "Hue", attractions: 11, color: "from-orange-400 to-orange-600" },
    { id: 9, name: "Can Tho", attractions: 5, color: "from-teal-400 to-teal-600" },
    { id: 10, name: "Haiphong", attractions: 4, color: "from-pink-400 to-pink-600" },
    { id: 11, name: "Biên Hòa", attractions: 3, color: "from-indigo-400 to-indigo-600" },
    { id: 12, name: "Ninh Bình", attractions: 8, color: "from-red-400 to-red-600" },
  ];

  const filteredDestinations = mockFeaturedDestinations.filter(dest =>
    dest.nameKey.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      Culture: "bg-blue-100 text-blue-700",
      History: "bg-green-100 text-green-700",
      Historic: "bg-purple-100 text-purple-700",
      Food: "bg-orange-100 text-orange-700",
      Nature: "bg-teal-100 text-teal-700",
      Cruise: "bg-blue-100 text-blue-700",
      Ancient: "bg-yellow-100 text-yellow-700",
      Shopping: "bg-pink-100 text-pink-700",
    };
    return colors[category] || "bg-gray-100 text-gray-700";
  };

  const getGradientColor = (index: number) => {
    const gradients = [
      "from-blue-400 to-blue-600",
      "from-green-400 to-green-600", 
      "from-purple-400 to-purple-600",
      "from-orange-400 to-orange-600",
      "from-teal-400 to-teal-600",
      "from-pink-400 to-pink-600",
      "from-indigo-400 to-indigo-600",
      "from-red-400 to-red-600"
    ];
    return gradients[index % gradients.length];
  };

  if (isLoading) {
    return (
      <div className="max-w-md mx-auto px-4 py-4">
        <div className="animate-pulse space-y-4">
          <div className="h-10 bg-gray-200 rounded-xl"></div>
          <div className="h-32 bg-gray-200 rounded-2xl"></div>
          <div className="h-32 bg-gray-200 rounded-2xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-4 py-4">
      {/* Search Bar */}
      <div className="relative mb-4">
        <Input
          type="text"
          placeholder="Search destinations..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 pl-10 text-sm"
        />
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
      </div>

      {/* Featured Destinations */}
      <div className="mb-6">
        <h3 className="font-bold text-darkText mb-3">🌟 Top Destinations</h3>
        
        <div className="space-y-4">
          {((featuredDestinations as any[]).length > 0 ? (featuredDestinations as any[]) : filteredDestinations).map((destination: any) => (
            <Card 
              key={destination.id} 
              className="bg-white shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all transform hover:-translate-y-1 cursor-pointer"
              onClick={() => handleDestinationClick(destination)}
            >
              <img 
                src={destination.imageUrl || destination.image_url} 
                alt={destination.nameKey || destination.name_key}
                className="w-full h-32 object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200";
                }}
              />
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-darkText">{destination.nameKey || destination.name_key}</h4>
                  <div className="flex items-center">
                    <Star className="text-yellow-400 w-4 h-4 mr-1" />
                    <span className="text-xs font-medium">{destination.rating}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-600 mb-3">{destination.descriptionKey || destination.description_key}</p>
                <div className="flex items-center justify-between">
                  <div className="flex space-x-1">
                    <Badge className="px-2 py-1 text-xs bg-blue-100 text-blue-700">
                      Featured
                    </Badge>
                  </div>
                  <span className="text-xs text-gray-500">{destination.attractionCount || destination.attraction_count} attractions</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* All Destinations Grid */}
      <div className="mb-6">
        <h3 className="font-bold text-darkText mb-3">🗺️ All Destinations</h3>
        <div className="grid grid-cols-2 gap-3">
          {(destinations as any[]).filter((dest: any) => !dest.featured).map((destination: any, index: number) => (
            <Card 
              key={destination.id} 
              className="bg-white shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all cursor-pointer"
              onClick={() => handleDestinationClick(destination)}
            >
              <div className={`h-20 bg-gradient-to-br ${getGradientColor(index)} flex items-center justify-center`}>
                <MapPin className="text-white w-6 h-6" />
              </div>
              <CardContent className="p-3">
                <h5 className="font-medium text-darkText text-sm">{destination.nameKey || destination.name_key}</h5>
                <p className="text-xs text-gray-600">{destination.attractionCount || destination.attraction_count} attractions</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
