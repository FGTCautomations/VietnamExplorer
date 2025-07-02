import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, ExternalLink, Clock, Phone, Utensils, Loader2 } from "lucide-react";
import { useTranslation } from "@/lib/translationSystem";

interface Restaurant {
  place_id: string;
  name: string;
  rating: number;
  user_ratings_total: number;
  vicinity: string;
  types: string[];
  opening_hours?: {
    open_now: boolean;
  };
  formatted_phone_number?: string;
  website?: string;
  photos?: Array<{
    photo_reference: string;
  }>;
  price_level?: number;
}

interface GoogleMapsRestaurantFinderProps {
  destinationName: string;
  latitude?: number;
  longitude?: number;
}

export default function GoogleMapsRestaurantFinder({ 
  destinationName, 
  latitude, 
  longitude 
}: GoogleMapsRestaurantFinderProps) {
  const { t } = useTranslation();
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchRestaurants = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Ensure we have either coordinates or a valid destination name
      if (!destinationName && (!latitude || !longitude)) {
        throw new Error('No location information available');
      }

      const response = await fetch('/api/google-places/restaurants', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          location: destinationName || 'Vietnam',
          latitude: latitude || undefined,
          longitude: longitude || undefined,
          minRating: 4.3
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to search restaurants');
      }

      const data = await response.json();
      setRestaurants(data.restaurants || []);
      setIsExpanded(true);
    } catch (err) {
      setError(t('restaurants.search_error') || 'Failed to load restaurants. Please try again.');
      console.error('Restaurant search error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const openInGoogleMaps = (restaurant: Restaurant) => {
    const query = encodeURIComponent(`${restaurant.name} ${restaurant.vicinity}`);
    const url = `https://www.google.com/maps/search/?api=1&query=${query}&query_place_id=${restaurant.place_id}`;
    window.open(url, '_blank');
  };

  const openGeneralRestaurantSearch = () => {
    const query = encodeURIComponent(`restaurants near ${destinationName} rating:4.3+`);
    let url = `https://www.google.com/maps/search/?api=1&query=${query}`;
    
    if (latitude && longitude) {
      url += `&center=${latitude},${longitude}`;
    }
    
    window.open(url, '_blank');
  };

  const getPriceLevel = (level?: number): string => {
    if (!level) return 'Budget-friendly';
    switch (level) {
      case 1: return '$';
      case 2: return '$$';
      case 3: return '$$$';
      case 4: return '$$$$';
      default: return 'Budget-friendly';
    }
  };

  const getRestaurantTypes = (types: string[]): string => {
    const relevantTypes = types.filter(type => 
      !['establishment', 'point_of_interest', 'food'].includes(type)
    );
    return relevantTypes.slice(0, 2).map(type => 
      type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
    ).join(', ');
  };

  return (
    <Card className="mb-6">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
          <Utensils className="w-5 h-5 text-blue-600 flex-shrink-0" />
          <span className="truncate">{t('restaurants.find_local')} in {destinationName}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-gray-600 leading-relaxed">
          {t('restaurants.google_description')}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <Button 
            onClick={searchRestaurants}
            disabled={isLoading}
            className="flex-1 h-10 text-sm font-medium"
            size="sm"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                {t('common.loading')}
              </>
            ) : (
              <>
                <Star className="w-4 h-4 mr-2" />
                {t('restaurants.find_top_rated')}
              </>
            )}
          </Button>
          
          <Button 
            variant="outline"
            onClick={openGeneralRestaurantSearch}
            className="flex-shrink-0 h-10 text-sm font-medium px-4"
            size="sm"
          >
            <MapPin className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">{t('restaurants.open_maps')}</span>
            <span className="sm:hidden">{t('restaurants.maps')}</span>
          </Button>
        </div>

        {error && (
          <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">
            {error}
          </div>
        )}

        {isExpanded && restaurants.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-gray-800 text-sm sm:text-base">
                {t('restaurants.top_rated_found')} ({restaurants.length})
              </h4>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-xs sm:text-sm"
              >
                {isExpanded ? t('common.collapse') : t('common.expand')}
              </Button>
            </div>
            
            <div className="grid gap-3">
              {restaurants.slice(0, 6).map((restaurant) => (
                <Card key={restaurant.place_id} className="p-3 sm:p-4">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
                    <div className="flex-1 min-w-0">
                      <h5 className="font-medium text-gray-900 text-sm sm:text-base truncate">
                        {restaurant.name}
                      </h5>
                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-medium ml-1">
                            {restaurant.rating}
                          </span>
                          <span className="text-xs text-gray-500 ml-1">
                            ({restaurant.user_ratings_total})
                          </span>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {getPriceLevel(restaurant.price_level)}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 mt-1 line-clamp-1">
                        {getRestaurantTypes(restaurant.types)}
                      </p>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                        {restaurant.vicinity}
                      </p>
                      <div className="flex items-center gap-3 mt-2">
                        {restaurant.opening_hours?.open_now !== undefined && (
                          <span className={`text-xs flex items-center ${
                            restaurant.opening_hours.open_now 
                              ? 'text-green-600' 
                              : 'text-red-600'
                          }`}>
                            <Clock className="w-3 h-3 mr-1" />
                            {restaurant.opening_hours.open_now 
                              ? t('restaurants.open_now') 
                              : t('restaurants.closed')
                            }
                          </span>
                        )}
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => openInGoogleMaps(restaurant)}
                      className="flex-shrink-0 self-start text-xs sm:text-sm"
                    >
                      <ExternalLink className="w-3 h-3 mr-1" />
                      {t('restaurants.view')}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
            
            {restaurants.length > 6 && (
              <Button 
                variant="outline" 
                onClick={openGeneralRestaurantSearch}
                className="w-full text-sm"
              >
                {t('restaurants.view_all_in_maps')} ({restaurants.length})
              </Button>
            )}
          </div>
        )}

        {isExpanded && restaurants.length === 0 && !isLoading && !error && (
          <div className="text-center py-6 text-gray-500">
            <p className="text-sm mb-3">{t('restaurants.no_results')}</p>
            <Button 
              variant="outline" 
              onClick={openGeneralRestaurantSearch}
              className="text-sm"
              size="sm"
            >
              <MapPin className="w-4 h-4 mr-2" />
              {t('restaurants.search_manually')}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}