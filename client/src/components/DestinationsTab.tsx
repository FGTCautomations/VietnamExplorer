import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Star, MapPin } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import AdminImageWrapper from "@/components/AdminImageWrapper";
import SaveButton from "@/components/SaveButton";
import { getDestinationImageUrl } from "@/lib/imageUrls";
import { useTranslation } from "@/lib/translationSystem";

export default function DestinationsTab() {
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();
  const { t } = useTranslation();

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
    setLocation(`/destinations/${destination.slug}`);
  };

  // Enhanced destinations using hardcoded URLs
  const mockFeaturedDestinations = [
    {
      id: 1,
      slug: "ho-chi-minh-city",
      nameKey: "Ho Chi Minh City",
      descriptionKey: "Vietnam's bustling economic center with modern skyscrapers, historic landmarks, and vibrant street life.",
      imageUrl: getDestinationImageUrl(1) || "https://images.unsplash.com/photo-1583417319070-4a69db38a482?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
      rating: "4.7",
      attractionCount: 15,
      categories: ["Culture", "History"]
    },
    {
      id: 2,
      slug: "hanoi",
      nameKey: "Hanoi",
      descriptionKey: "Vietnam's capital city blending ancient traditions with French colonial architecture and modern development.",
      imageUrl: getDestinationImageUrl(2) || "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
      rating: "4.8",
      attractionCount: 18,
      categories: ["Historic", "Food"]
    },
    {
      id: 3,
      slug: "hoi-an",
      nameKey: "Hội An",
      descriptionKey: "Ancient trading port with well-preserved architecture, colorful lanterns, and riverside charm.",
      imageUrl: getDestinationImageUrl(3) || "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
      rating: "4.8",
      attractionCount: 12,
      categories: ["Ancient", "Shopping"]
    },
    {
      id: 4,
      slug: "halong-bay",
      nameKey: "Hạ Long Bay",
      descriptionKey: "UNESCO World Heritage site featuring thousands of limestone karsts and emerald waters.",
      imageUrl: getDestinationImageUrl(4) || "https://images.unsplash.com/photo-1528127269322-539801943592?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
      rating: "4.9",
      attractionCount: 8,
      categories: ["Nature", "Cruise"]
    }
  ];

  const mockOtherDestinations = [
    { id: 5, name: "Sapa", slug: "sapa", attractions: 12, imageUrl: getDestinationImageUrl(5) || "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200" },
    { id: 6, name: "Đà Nẵng", slug: "da-nang", attractions: 12, imageUrl: getDestinationImageUrl(6) || "https://images.unsplash.com/photo-1583417319070-4a69db38a482?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200" },
    { id: 7, name: "Huế", slug: "hue", attractions: 12, imageUrl: getDestinationImageUrl(7) || "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200" },
    { id: 8, name: "Phú Quốc", slug: "phu-quoc", attractions: 12, imageUrl: getDestinationImageUrl(8) || "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200" },
    { id: 9, name: "Cần Thơ", slug: "can-tho", attractions: 12, imageUrl: getDestinationImageUrl(9) || "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200" },
    { id: 12, name: "Hải Phòng", slug: "haiphong", attractions: 12, imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200" },
    { id: 13, name: "Biên Hòa", slug: "bien-hoa", attractions: 12, imageUrl: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200" },
    { id: 10, name: "Ninh Bình", slug: "ninh-binh", attractions: 12, imageUrl: getDestinationImageUrl(10) || "https://images.unsplash.com/photo-1528127269322-539801943592?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200" },
  ];

  // Combine all destinations for searching
  const allDestinations = [
    ...mockFeaturedDestinations,
    ...mockOtherDestinations.map(dest => ({
      ...dest,
      nameKey: dest.name,
      descriptionKey: `Explore ${dest.name} with ${dest.attractions} unique attractions`,
      rating: "4.6",
      attractionCount: dest.attractions,
      categories: ["Explore"],
      isFeatured: false
    }))
  ];

  // Vietnamese alternative names mapping
  const vietnameseAlternatives: Record<string, string[]> = {
    "Ho Chi Minh City": ["saigon", "ho chi minh", "hcmc", "sài gòn", "thành phố hồ chí minh"],
    "Da Nang": ["danang", "da nang", "đà nẵng"],
    "Hoi An": ["hoi an", "hội an", "hoian"],
    "Ha Long Bay": ["halong", "ha long", "hạ long", "vịnh hạ long"],
    "Hanoi": ["ha noi", "hà nội", "thủ đô"],
    "Hue": ["huế", "thành phố huế"],
    "Nha Trang": ["nhatrang", "nha trang"],
    "Can Tho": ["cantho", "cần thơ"],
    "Vung Tau": ["vungtau", "vũng tàu"],
    "Mui Ne": ["muine", "mũi né"],
    "Dalat": ["da lat", "đà lạt"],
    "Phu Quoc": ["phuquoc", "phú quốc"]
  };

  // Enhanced search function with Vietnamese alternative names
  const matchesSearch = (destination: any, searchTerm: string): boolean => {
    const searchLower = searchTerm.toLowerCase().trim();
    
    // Direct name match
    const nameMatch = destination.nameKey?.toLowerCase().includes(searchLower);
    const descriptionMatch = destination.descriptionKey?.toLowerCase().includes(searchLower);
    
    // Alternative names match
    const alternatives = vietnameseAlternatives[destination.nameKey] || [];
    const alternativeMatch = alternatives.some(alt => 
      alt.toLowerCase().includes(searchLower) || searchLower.includes(alt.toLowerCase())
    );
    
    return nameMatch || descriptionMatch || alternativeMatch;
  };

  // Filter destinations based on search query with enhanced matching
  const filteredDestinations = allDestinations.filter(dest => 
    matchesSearch(dest, searchQuery)
  );

  // Separate filtered results into featured and regular
  const filteredFeatured = filteredDestinations.filter(dest => 
    mockFeaturedDestinations.some(featured => featured.id === dest.id)
  );
  
  const filteredOther = filteredDestinations.filter(dest => 
    !mockFeaturedDestinations.some(featured => featured.id === dest.id)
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
      {/* Search Input */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input
          type="text"
          placeholder={t('destinations.search_placeholder')}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 pr-4 py-2 w-full border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Search Results or Featured Destinations */}
      {searchQuery ? (
        <div className="mb-6">
          <h3 className="font-bold text-darkText mb-3">🔍 {t('destinations.search_results')} ({filteredDestinations.length})</h3>
          
          <div className="space-y-4">
            {filteredDestinations.map((destination: any) => (
              <Card 
                key={destination.id} 
                className="bg-white shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all transform hover:-translate-y-1 cursor-pointer"
                onClick={() => handleDestinationClick(destination)}
              >
                <div className="relative">
                  <AdminImageWrapper
                    imageId={destination.id}
                    imageUrl={getDestinationImageUrl(destination.id) || destination.imageUrl || destination.image_url}
                    category="destinations"
                  >
                    <img 
                      src={getDestinationImageUrl(destination.id) || destination.imageUrl || destination.image_url} 
                      alt={destination.nameKey}
                      className="w-full h-32 object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200";
                      }}
                    />
                  </AdminImageWrapper>
                  <div className="absolute top-2 right-2">
                    <SaveButton
                      itemType="destination"
                      itemId={destination.id}
                      itemName={destination.nameKey}
                      itemImage={getDestinationImageUrl(destination.id) || destination.imageUrl || destination.image_url}
                      size="sm"
                    />
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-darkText">{destination.nameKey}</h4>
                    <div className="flex items-center">
                      <Star className="text-yellow-400 w-4 h-4 mr-1" />
                      <span className="text-xs font-medium">{destination.rating}</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mb-3">{destination.descriptionKey}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-1">
                      <Badge className="px-2 py-1 text-xs bg-blue-100 text-blue-700">
                        {destination.isFeatured === false ? t('destinations.explore_badge') : t('destinations.featured_badge')}
                      </Badge>
                    </div>
                    <span className="text-xs text-gray-500">{destination.attractionCount || destination.attraction_count} {t('common.attractions')}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* Featured Destinations */}
          <div className="mb-6">
            <h3 className="font-bold text-darkText mb-3">🌟 {t('destinations.featured')}</h3>
            
            <div className="space-y-4">
              {((featuredDestinations as any[]).length > 0 ? (featuredDestinations as any[]) : mockFeaturedDestinations).map((destination: any) => (
                <Card 
                  key={destination.id} 
                  className="bg-white shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all transform hover:-translate-y-1 cursor-pointer"
                  onClick={() => handleDestinationClick(destination)}
                >
                  <div className="relative">
                    <AdminImageWrapper
                      imageId={destination.id}
                      imageUrl={getDestinationImageUrl(destination.id) || destination.imageUrl || destination.image_url}
                      category="destinations"
                    >
                      <img 
                        src={getDestinationImageUrl(destination.id) || destination.imageUrl || destination.image_url} 
                        alt={destination.nameKey}
                        className="w-full h-32 object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200";
                        }}
                      />
                    </AdminImageWrapper>
                    <div className="absolute top-2 right-2">
                      <SaveButton
                        itemType="destination"
                        itemId={destination.id}
                        itemName={destination.nameKey}
                        itemImage={getDestinationImageUrl(destination.id) || destination.imageUrl || destination.image_url}
                        size="sm"
                      />
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-darkText">{destination.nameKey}</h4>
                      <div className="flex items-center">
                        <Star className="text-yellow-400 w-4 h-4 mr-1" />
                        <span className="text-xs font-medium">{destination.rating}</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 mb-3">{destination.descriptionKey}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex space-x-1">
                        <Badge className="px-2 py-1 text-xs bg-blue-100 text-blue-700">
                          {t('destinations.featured_badge')}
                        </Badge>
                      </div>
                      <span className="text-xs text-gray-500">{destination.attractionCount || destination.attraction_count} {t('common.attractions')}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </>
      )}

      {/* All Destinations Grid - Only show when not searching */}
      {!searchQuery && (
        <div className="mb-6">
          <h3 className="font-bold text-darkText mb-3">🗺️ {t('destinations.all')}</h3>
          <div className="grid grid-cols-2 gap-3">
            {mockOtherDestinations.map((destination: any, index: number) => (
              <Card 
                key={destination.id} 
                className="bg-white shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all cursor-pointer"
                onClick={() => handleDestinationClick(destination)}
              >
                <div className="relative">
                  <AdminImageWrapper
                  imageId={destination.id}
                  imageUrl={getDestinationImageUrl(destination.id) || destination.imageUrl}
                  category="destinations"
                  className="h-20 relative overflow-hidden flex items-center justify-center p-4"
                >
                  <div 
                    className="h-20 relative overflow-hidden flex items-center justify-center p-4"
                    style={{
                      backgroundImage: `url(${getDestinationImageUrl(destination.id) || destination.imageUrl})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  >
                    <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                    <h4 className="relative z-10 font-bold text-white text-center text-lg leading-tight drop-shadow-lg">
                      {destination.name}
                    </h4>
                  </div>
                </AdminImageWrapper>
                <div className="absolute top-1 right-1">
                  <SaveButton
                    itemType="destination"
                    itemId={destination.id}
                    itemName={destination.name}
                    itemImage={getDestinationImageUrl(destination.id) || destination.imageUrl}
                    size="sm"
                  />
                </div>
              </div>
              <CardContent className="p-3">
                <p className="text-xs text-gray-600 text-center">{destination.attractions} {t('common.attractions')}</p>
              </CardContent>
            </Card>
          ))}
          </div>
        </div>
      )}
    </div>
  );
}
