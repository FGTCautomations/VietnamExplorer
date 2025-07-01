import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import AdminImageWrapper from "@/components/AdminImageWrapper";
import SaveButton from "@/components/SaveButton";
import { getDestinationImageUrl } from "@/lib/imageUrls";
import { useTranslation } from "@/lib/translationSystem";

// Fallback destination names
const getDestinationName = (nameKey: string, t: any): string => {
  if (!nameKey) return 'Unknown Destination';
  
  const names: Record<string, string> = {
    'destinations.ho_chi_minh_city': 'Ho Chi Minh City',
    'destinations.hanoi': 'Hanoi',
    'destinations.ha_long_bay': 'Ha Long Bay',
    'destinations.hoi_an': 'Hoi An',
    'destinations.sapa': 'Sapa',
    'destinations.da_nang': 'Da Nang',
    'destinations.hue': 'Hue',
    'destinations.can_tho': 'Can Tho',
    'destinations.da_lat': 'Da Lat',
    'destinations.nha_trang': 'Nha Trang',
    'destinations.mui_ne': 'Mui Ne',
    'destinations.vung_tau': 'Vung Tau',
    'destinations.bien_hoa': 'Bien Hoa',
    'destinations.ninh_binh': 'Ninh Binh',
    'destinations.cat_ba': 'Cat Ba',
    'destinations.phu_quoc': 'Phu Quoc'
  };
  
  // Try translation service first, then fallback to our mapping
  const translated = t(nameKey);
  if (translated !== nameKey) {
    return translated;
  }
  
  return names[nameKey] || nameKey.replace('destinations.', '').replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
};

// Fallback destination descriptions
const getDestinationDescription = (descriptionKey: string, t: any): string => {
  if (!descriptionKey) return 'No description available';
  const descriptions: Record<string, string> = {
    'destinations.ho_chi_minh_city_description': "Vietnam's largest city and economic hub, formerly known as Saigon",
    'destinations.hanoi_description': "Vietnam's capital city with rich history and traditional Vietnamese culture",
    'destinations.ha_long_bay_description': 'UNESCO World Heritage site famous for emerald waters and thousands of limestone karsts',
    'destinations.hoi_an_description': 'UNESCO World Heritage ancient trading port with well-preserved architecture and lantern-lit streets',
    'destinations.sapa_description': 'Mountain town famous for terraced rice fields, ethnic minorities, and Fansipan peak',
    'destinations.da_nang_description': 'Coastal city with beautiful beaches, Dragon Bridge, and gateway to central Vietnam',
    'destinations.hue_description': 'Former imperial capital with UNESCO World Heritage citadel and royal tombs',
    'destinations.can_tho_description': 'Mekong Delta hub famous for floating markets and river life',
    'destinations.da_lat_description': 'Highland city with cool climate, flower gardens, and French colonial architecture',
    'destinations.nha_trang_description': 'Coastal resort city famous for pristine beaches, diving, and vibrant nightlife',
    'destinations.mui_ne_description': 'Beach town famous for sand dunes, kitesurfing, and stunning sunrise views',
    'destinations.vung_tau_description': 'Coastal city near Ho Chi Minh City, popular for weekend getaways and seafood',
    'destinations.bien_hoa_description': 'Industrial city near Ho Chi Minh City with historical sites and local culture',
    'destinations.ninh_binh_description': 'Ancient capital known as "Halong Bay on land" with stunning limestone karsts and rivers',
    'destinations.cat_ba_description': 'Largest island in Halong Bay, famous for national park and pristine beaches',
    'destinations.phu_quoc_description': 'Tropical island paradise famous for beaches, pepper farms, and fish sauce production'
  };
  
  // Try translation service first, then fallback to our mapping
  const translated = t(descriptionKey);
  if (translated !== descriptionKey) {
    return translated;
  }
  
  return descriptions[descriptionKey] || descriptionKey.replace('destinations.', '').replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
};

export default function DestinationsTab() {
  const [, setLocation] = useLocation();
  const { t, language } = useTranslation();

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
  // Fetch attraction counts for all destinations
  const { data: attractionCounts = {} } = useQuery({
    queryKey: ["/api/destinations/attraction-counts"],
    retry: false,
  });

  // Enrich destinations with real attraction counts and uploaded images
  const enrichedDestinations = (destinations as any[])?.map((dest: any) => ({
    ...dest,
    imageUrl: getDestinationImageUrl(dest.id) || dest.imageUrl || dest.image_url,
    attractionCount: (attractionCounts as any)[dest.id] || 0,
    rating: dest.rating || "4.6"
  })) || [];

  const enrichedFeaturedDestinations = (featuredDestinations as any[])?.map((dest: any) => ({
    ...dest,
    imageUrl: getDestinationImageUrl(dest.id) || dest.imageUrl || dest.image_url,
    attractionCount: (attractionCounts as any)[dest.id] || 0,
    rating: dest.rating || "4.7"
  })) || [];

  const enrichedOtherDestinations = enrichedDestinations.filter((dest: any) => 
    !(featuredDestinations as any[])?.some((featured: any) => featured.id === dest.id)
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
      {/* Featured Destinations */}
      <div className="mb-6">
        <h3 className="font-bold text-darkText mb-3">🌟 {t('destinations.featured')}</h3>
        
        <div className="space-y-4">
          {enrichedFeaturedDestinations.map((destination: any) => (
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
                    itemName={getDestinationName(destination.name_key, t)}
                    itemImage={getDestinationImageUrl(destination.id) || destination.imageUrl || destination.image_url}
                    size="sm"
                  />
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-darkText">{getDestinationName(destination.name_key, t)}</h4>
                  <div className="flex items-center">
                    <Star className="text-yellow-400 w-4 h-4 mr-1" />
                    <span className="text-xs font-medium">{destination.rating}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-600 mb-3">{getDestinationDescription(destination.description_key, t)}</p>
                <div className="flex items-center justify-between">
                  <div className="flex space-x-1">
                    <Badge className="px-2 py-1 text-xs bg-blue-100 text-blue-700">
                      {t('destinations.featured_badge')}
                    </Badge>
                  </div>
                  <span className="text-xs text-gray-500">{attractionCounts?.[destination.id] || destination.attractionCount || destination.attraction_count || 0} {t('common.attractions')}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* All Destinations Grid */}
      <div className="mb-6">
        <h3 className="font-bold text-darkText mb-3">🗺️ {t('destinations.all')}</h3>
        <div className="grid grid-cols-2 gap-3">
          {enrichedOtherDestinations.map((destination: any, index: number) => (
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
                      {getDestinationName(destination.name_key, t)}
                    </h4>
                  </div>
                </AdminImageWrapper>
                <div className="absolute top-1 right-1">
                  <SaveButton
                    itemType="destination"
                    itemId={destination.id}
                    itemName={getDestinationName(destination.name_key, t)}
                    itemImage={getDestinationImageUrl(destination.id) || destination.imageUrl}
                    size="sm"
                  />
                </div>
              </div>
              <CardContent className="p-3">
                <p className="text-xs text-gray-600 text-center">{attractionCounts?.[destination.id] || destination.attractionCount || destination.attraction_count || 0} {t('common.attractions')}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
