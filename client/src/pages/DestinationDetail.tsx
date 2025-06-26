import { useState } from "react";
import { useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Star, MapPin, Clock, DollarSign, Calendar } from "lucide-react";
import { useLocation } from "wouter";
import FestivalModal from "@/components/FestivalModal";
import RestaurantModal from "@/components/RestaurantModal";

const getMonthName = (month: number): string => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months[month - 1] || '';
};

export default function DestinationDetail() {
  const [, params] = useRoute("/destination/:slug");
  const [, setLocation] = useLocation();
  const slug = params?.slug;
  
  // Modal state
  const [selectedFestival, setSelectedFestival] = useState<any>(null);
  const [selectedRestaurant, setSelectedRestaurant] = useState<any>(null);
  const [isFestivalModalOpen, setIsFestivalModalOpen] = useState(false);
  const [isRestaurantModalOpen, setIsRestaurantModalOpen] = useState(false);

  // Fetch destination details
  const { data: destination, isLoading: destinationLoading } = useQuery({
    queryKey: ["/api/destinations", slug],
    enabled: !!slug,
    retry: false,
  });

  // Fetch attractions for this destination
  const { data: attractions = [], isLoading: attractionsLoading } = useQuery({
    queryKey: ["/api/destinations", (destination as any)?.id, "attractions"],
    enabled: !!(destination as any)?.id,
    retry: false,
  });

  // Fetch restaurants for this destination
  const { data: restaurants = [], isLoading: restaurantsLoading } = useQuery({
    queryKey: ["/api/destinations", (destination as any)?.id, "restaurants"],
    enabled: !!(destination as any)?.id,
    retry: false,
  });

  // Fetch user travel period
  const { data: travelPeriod } = useQuery({
    queryKey: ["/api/travel-period"],
    retry: false,
  });

  // Fetch festivals for this destination
  const { data: festivals = [], isLoading: festivalsLoading } = useQuery({
    queryKey: ["/api/destinations", (destination as any)?.id, "festivals"],
    enabled: !!(destination as any)?.id,
    retry: false,
  });

  // Filter festivals based on user's travel period
  const filteredFestivals = (festivals as any[]).filter((festival: any) => {
    if (!travelPeriod || !(travelPeriod as any)?.startDate) return true; // Show all if no travel period set
    
    const travelStartDate = new Date((travelPeriod as any).startDate);
    const travelEndDate = new Date((travelPeriod as any).endDate);
    const travelStartMonth = travelStartDate.getMonth() + 1; // JavaScript months are 0-indexed
    const travelEndMonth = travelEndDate.getMonth() + 1;
    
    // Check if festival overlaps with travel period
    return (festival.startMonth <= travelEndMonth && festival.endMonth >= travelStartMonth);
  });

  // Modal handlers
  const handleFestivalClick = (festival: any) => {
    setSelectedFestival(festival);
    setIsFestivalModalOpen(true);
  };

  const handleRestaurantClick = (restaurant: any) => {
    setSelectedRestaurant(restaurant);
    setIsRestaurantModalOpen(true);
  };

  if (destinationLoading) {
    return (
      <div className="max-w-md mx-auto px-4 py-4">
        <div className="animate-pulse space-y-4">
          <div className="h-48 bg-gray-200 rounded-2xl"></div>
          <div className="h-8 bg-gray-200 rounded"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="max-w-md mx-auto px-4 py-8 text-center">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Destination Not Found</h2>
        <Button onClick={() => setLocation("/")} className="bg-vietnamRed text-white">
          Back to Home
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-4 py-4">
      {/* Header with back button */}
      <div className="flex items-center mb-4">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => setLocation("/")}
          className="mr-2"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <h1 className="text-lg font-bold text-darkText">Destination Details</h1>
      </div>

      {/* Hero Image and Title */}
      <div className="mb-6">
        <img 
          src={destination.imageUrl || destination.image_url} 
          alt={destination.nameKey || destination.name_key}
          className="w-full h-48 object-cover rounded-2xl mb-4"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
          }}
        />
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold text-darkText">{destination.nameKey || destination.name_key}</h2>
          <div className="flex items-center">
            <Star className="text-yellow-400 w-5 h-5 mr-1" />
            <span className="font-medium">{destination.rating}</span>
          </div>
        </div>
        <p className="text-gray-600 mb-4">{destination.descriptionKey || destination.description_key}</p>
        <div className="flex items-center text-sm text-gray-500">
          <MapPin className="w-4 h-4 mr-1" />
          <span>{destination.attractionCount || destination.attraction_count} attractions available</span>
        </div>
      </div>

      {/* Attractions Section */}
      {attractionsLoading ? (
        <div className="mb-6">
          <h3 className="font-bold text-darkText mb-3">🎯 Top Attractions</h3>
          <div className="space-y-3">
            {[1, 2].map(i => (
              <div key={i} className="animate-pulse">
                <div className="h-20 bg-gray-200 rounded-xl"></div>
              </div>
            ))}
          </div>
        </div>
      ) : (attractions as any[]).length > 0 && (
        <div className="mb-6">
          <h3 className="font-bold text-darkText mb-3">🎯 Top Attractions</h3>
          
          {/* Top 2 Attractions */}
          <div className="space-y-3 mb-4">
            {(attractions as any[]).slice(0, 2).map((attraction: any) => (
              <Card 
                key={attraction.id} 
                className="bg-white shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-all"
                onClick={() => setLocation(`/attraction/${attraction.id}`)}
              >
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-darkText">{attraction.nameKey || attraction.name_key}</h4>
                    <div className="flex items-center">
                      <Star className="text-yellow-400 w-4 h-4 mr-1" />
                      <span className="text-xs font-medium">{attraction.rating}</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">{attraction.descriptionKey || attraction.description_key}</p>
                  <div className="flex items-center justify-between">
                    <Badge className="px-2 py-1 text-xs bg-blue-100 text-blue-700">
                      {attraction.category}
                    </Badge>
                    {attraction.price && (
                      <span className="text-xs text-vietnamRed font-medium">{attraction.price}</span>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* All Attractions Dropdown */}
          <div className="mb-4">
            <select 
              className="w-full p-3 border border-gray-200 rounded-xl bg-white text-sm"
              onChange={(e) => {
                if (e.target.value) {
                  setLocation(`/attraction/${e.target.value}`);
                }
              }}
              defaultValue=""
            >
              <option value="" disabled>View all {(attractions as any[]).length} attractions</option>
              {(attractions as any[]).map((attraction: any) => (
                <option key={attraction.id} value={attraction.id}>
                  {attraction.nameKey || attraction.name_key} - {attraction.price || 'Free'}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Festivals Section */}
      {festivalsLoading ? (
        <div className="mb-6">
          <h3 className="font-bold text-darkText mb-3">🎉 Local Festivals</h3>
          <div className="space-y-3">
            {[1, 2].map(i => (
              <div key={i} className="animate-pulse">
                <div className="h-16 bg-gray-200 rounded-xl"></div>
              </div>
            ))}
          </div>
        </div>
      ) : (festivals as any[]).length > 0 && (
        <div className="mb-6">
          <h3 className="font-bold text-darkText mb-3">🎉 Local Festivals</h3>
          <div className="space-y-4">
            {(festivals as any[]).map((festival: any) => (
              <Card 
                key={festival.id} 
                className="bg-white shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleFestivalClick(festival)}
              >
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-darkText">{festival.nameKey}</h4>
                    <Badge className="px-2 py-1 text-xs bg-purple-100 text-purple-700">
                      {festival.category}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-600 mb-3">{festival.descriptionKey}</p>
                  
                  {/* Festival Details */}
                  <div className="space-y-2 mb-3">
                    <div className="flex items-center text-xs text-gray-500">
                      <Calendar className="w-3 h-3 mr-1" />
                      {festival.isLunar ? 
                        festival.lunarDate : 
                        festival.startDay && festival.endDay ? 
                          `${festival.startDay}-${festival.endDay} ${getMonthName(festival.startMonth)} ${new Date().getFullYear()}` :
                          `Month ${festival.startMonth}${festival.endMonth !== festival.startMonth ? `-${festival.endMonth}` : ''}`
                      }
                      {festival.durationDays && ` • ${festival.durationDays} days`}
                    </div>
                    {festival.location && (
                      <div className="flex items-center text-xs text-gray-500">
                        <MapPin className="w-3 h-3 mr-1" />
                        {festival.location}
                      </div>
                    )}
                    {festival.ticketPrice && (
                      <div className="flex items-center text-xs text-vietnamRed font-medium">
                        <span className="mr-1">💰</span>
                        {festival.ticketPrice}
                      </div>
                    )}
                  </div>

                  {/* Cultural Importance */}
                  {festival.culturalImportance && (
                    <div className="mb-3">
                      <p className="text-xs font-medium text-darkText mb-1">Cultural Significance:</p>
                      <p className="text-xs text-gray-600">{festival.culturalImportance}</p>
                    </div>
                  )}

                  {/* Activities */}
                  {festival.activities && (
                    <div className="mb-3">
                      <p className="text-xs font-medium text-darkText mb-1">Activities:</p>
                      <p className="text-xs text-gray-600">{festival.activities}</p>
                    </div>
                  )}

                  {/* Visitor Tips */}
                  {festival.visitorTips && (
                    <div className="mb-3">
                      <p className="text-xs font-medium text-darkText mb-1">💡 Visitor Tips:</p>
                      <p className="text-xs text-gray-600">{festival.visitorTips}</p>
                    </div>
                  )}

                  {/* Best Time to Visit */}
                  {festival.bestTimeToVisit && (
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">Best time: {festival.bestTimeToVisit}</span>
                      {festival.significance && (
                        <span className="text-xs text-vietnamRed">{festival.significance}</span>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Restaurants Section */}
      {restaurantsLoading ? (
        <div className="mb-6">
          <h3 className="font-bold text-darkText mb-3">🍜 Local Restaurants</h3>
          <div className="space-y-3">
            {[1, 2].map(i => (
              <div key={i} className="animate-pulse">
                <div className="h-20 bg-gray-200 rounded-xl"></div>
              </div>
            ))}
          </div>
        </div>
      ) : restaurants.length > 0 && (
        <div className="mb-6">
          <h3 className="font-bold text-darkText mb-3">🍜 Local Restaurants</h3>
          <div className="space-y-4">
            {restaurants.map((restaurant: any) => (
              <Card 
                key={restaurant.id} 
                className="bg-white shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleRestaurantClick(restaurant)}
              >
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-darkText">{restaurant.nameKey || restaurant.name_key}</h4>
                    <div className="flex items-center">
                      <Star className="text-yellow-400 w-4 h-4 mr-1" />
                      <span className="text-xs font-medium">{restaurant.rating}</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mb-3">{restaurant.descriptionKey || restaurant.description_key}</p>
                  
                  {/* Restaurant Details */}
                  <div className="space-y-2 mb-3">
                    {restaurant.address && (
                      <div className="flex items-start text-xs text-gray-500">
                        <MapPin className="w-3 h-3 mr-1 mt-0.5 flex-shrink-0" />
                        <span>{restaurant.address}</span>
                      </div>
                    )}
                    {restaurant.phone && (
                      <div className="flex items-center text-xs text-gray-500">
                        <span className="mr-1">📞</span>
                        {restaurant.phone}
                      </div>
                    )}
                    {restaurant.openingHours && (
                      <div className="flex items-center text-xs text-gray-500">
                        <Clock className="w-3 h-3 mr-1" />
                        {restaurant.openingHours}
                      </div>
                    )}
                  </div>

                  {/* Specialties */}
                  {restaurant.specialties && (
                    <div className="mb-3">
                      <p className="text-xs font-medium text-darkText mb-1">Specialties:</p>
                      <p className="text-xs text-gray-600">{restaurant.specialties}</p>
                    </div>
                  )}

                  {/* Ambiance & Details */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge className="px-2 py-1 text-xs bg-orange-100 text-orange-700">
                      {restaurant.category}
                    </Badge>
                    {restaurant.ambiance && (
                      <Badge variant="outline" className="px-2 py-1 text-xs">
                        {restaurant.ambiance}
                      </Badge>
                    )}
                    {restaurant.reservationRequired && (
                      <Badge variant="outline" className="px-2 py-1 text-xs text-red-600 border-red-200">
                        Reservation Required
                      </Badge>
                    )}
                  </div>

                  {/* Dietary Options */}
                  {restaurant.dietaryOptions && (
                    <div className="mb-3">
                      <p className="text-xs font-medium text-darkText mb-1">Dietary Options:</p>
                      <p className="text-xs text-gray-600">{restaurant.dietaryOptions}</p>
                    </div>
                  )}

                  {/* Amenities */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      {restaurant.wifiAvailable && <span>📶 WiFi</span>}
                      {restaurant.parkingAvailable && <span>🅿️ Parking</span>}
                      {restaurant.averageMealDuration && <span>⏱️ {restaurant.averageMealDuration}min avg</span>}
                    </div>
                    {restaurant.priceRange && (
                      <span className="text-xs text-vietnamRed font-medium">{restaurant.priceRange}</span>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="space-y-3 mt-8">
        <Button 
          className="w-full bg-vietnamRed text-white"
          onClick={() => setLocation("/")}
        >
          Plan Your Visit
        </Button>
        <Button 
          variant="outline" 
          className="w-full"
          onClick={() => setLocation("/")}
        >
          Back to All Destinations
        </Button>
      </div>

      {/* Modals */}
      <FestivalModal
        festival={selectedFestival}
        isOpen={isFestivalModalOpen}
        onClose={() => setIsFestivalModalOpen(false)}
      />
      
      <RestaurantModal
        restaurant={selectedRestaurant}
        isOpen={isRestaurantModalOpen}
        onClose={() => setIsRestaurantModalOpen(false)}
      />
    </div>
  );
}