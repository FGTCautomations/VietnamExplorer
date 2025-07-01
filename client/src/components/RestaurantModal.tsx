import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Clock, Phone, ExternalLink, X, Wifi, Car, Globe, Users, Timer, Utensils } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import AdminImageWrapper from "@/components/AdminImageWrapper";
import SaveButton from "@/components/SaveButton";
import horizontalLogo from "@assets/horizontal-rec_1751096550002.png";
import { useTranslation } from "@/lib/translationSystem";

interface Restaurant {
  id: number;
  nameKey: string;
  descriptionKey: string;
  category: string;
  priceRange?: string;
  rating?: string;
  imageUrl?: string;
  address?: string;
  phone?: string;
  openingHours?: string;
  specialties?: string;
  ambiance?: string;
  dietaryOptions?: string;
  averageMealDuration?: number;
  reservationRequired?: boolean;
  wifiAvailable?: boolean;
  parkingAvailable?: boolean;
  website?: string;
  googleMapsUrl?: string;
}

interface RestaurantModalProps {
  restaurant: Restaurant | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function RestaurantModal({ restaurant, isOpen, onClose }: RestaurantModalProps) {
  const { t } = useTranslation();
  
  // Fetch restaurant images from API - must be called before any conditional returns
  const { data: restaurantImages = [] } = useQuery({
    queryKey: ["/api/app-images", "restaurants"],
    retry: false,
  });
  
  if (!restaurant) return null;

  // Get image URL for restaurant by ID
  const getRestaurantImageUrl = (restaurantId: number) => {
    const image = (restaurantImages as any[]).find((img: any) => img.id === restaurantId + 500); // Offset for restaurant IDs
    return image?.url || '';
  };

  const getGoogleMapsUrl = (restaurant: Restaurant) => {
    // Use stored Google Maps URL if available, otherwise generate from address
    if (restaurant.googleMapsUrl) {
      return restaurant.googleMapsUrl;
    }
    if (restaurant.address) {
      const encodedAddress = encodeURIComponent(restaurant.address);
      return `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
    }
    return null;
  };

  const getPhoneUrl = (phone: string) => {
    return `tel:${phone.replace(/\s+/g, '')}`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-center mb-3">
            <img 
              src={horizontalLogo} 
              alt="Leo Loves Travel" 
              className="h-8 w-auto object-contain"
            />
          </div>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-lg font-bold text-leo-dark pr-8">
              {restaurant.nameKey || restaurant.name_key || 'Restaurant'}
            </DialogTitle>
            <div className="flex items-center space-x-2">
              <SaveButton
                itemType="restaurant"
                itemId={restaurant.id}
                itemName={restaurant.nameKey}
                itemImage={getRestaurantImageUrl(restaurant.id) || restaurant.imageUrl}
                size="sm"
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="h-6 w-6 p-0 hover:bg-leo-accent"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <DialogDescription className="sr-only">
            Restaurant information and details
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Restaurant Image */}
          {restaurant.imageUrl && (
            <div className="w-full h-48 overflow-hidden rounded-lg">
              <AdminImageWrapper
                imageId={restaurant.id + 500} // Offset to avoid conflicts
                imageUrl={getRestaurantImageUrl(restaurant.id) || restaurant.imageUrl}
                category="restaurants"
              >
                <img
                  src={getRestaurantImageUrl(restaurant.id) || restaurant.imageUrl}
                  alt={restaurant.nameKey}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300";
                  }}
                />
              </AdminImageWrapper>
            </div>
          )}

          {/* Rating and Category */}
          <div className="flex items-center justify-between">
            <Badge className="px-3 py-1 text-sm bg-leo-blue/10 text-leo-blue border-leo-blue/20">
              {restaurant.category}
            </Badge>
            {restaurant.rating && (
              <div className="flex items-center">
                <Star className="text-yellow-400 w-4 h-4 mr-1" />
                <span className="text-sm font-medium text-leo-dark">{restaurant.rating}</span>
              </div>
            )}
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground">{restaurant.descriptionKey || restaurant.description_key || 'Restaurant description'}</p>

          {/* Price Range */}
          {restaurant.priceRange && (
            <div className="bg-leo-green/10 border border-leo-green/20 rounded-lg p-3">
              <div className="flex items-center">
                <span className="text-leo-green text-lg mr-2">💰</span>
                <span className="text-sm font-medium text-leo-green">{restaurant.priceRange}</span>
              </div>
            </div>
          )}

          {/* Specialties */}
          {restaurant.specialties && (
            <div className="bg-leo-red/10 border border-leo-red/20 rounded-lg p-3">
              <h4 className="text-sm font-semibold text-leo-red mb-2 flex items-center">
                <Utensils className="w-4 h-4 mr-2" />
                Must-Try Specialties
              </h4>
              <p className="text-sm text-leo-red/80">{restaurant.specialties}</p>
            </div>
          )}

          {/* Contact Information - Only show if any contact info exists */}
          {(restaurant.address || restaurant.phone || restaurant.openingHours || restaurant.website) && (
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-gray-700">Contact Information</h4>
              
              {restaurant.address && (
                <div className="flex items-start space-x-3">
                  <MapPin className="text-gray-500 w-4 h-4 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-1">{restaurant.address}</p>
                    <Button
                      variant="link"
                      size="sm"
                      className="p-0 h-auto text-blue-600 hover:text-blue-800 text-xs"
                      onClick={() => {
                        const mapsUrl = getGoogleMapsUrl(restaurant);
                        if (mapsUrl) window.open(mapsUrl, '_blank');
                      }}
                    >
                      <ExternalLink className="w-3 h-3 mr-1" />
                      View on Maps
                    </Button>
                  </div>
                </div>
              )}

              {restaurant.phone && (
                <div className="flex items-start space-x-3">
                  <Phone className="text-gray-500 w-4 h-4 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-1">{restaurant.phone}</p>
                    <Button
                      variant="link"
                      size="sm"
                      className="p-0 h-auto text-blue-600 hover:text-blue-800 text-xs"
                      onClick={() => window.open(getPhoneUrl(restaurant.phone!), '_blank')}
                    >
                      Call Restaurant
                    </Button>
                  </div>
                </div>
              )}

              {restaurant.openingHours && (
                <div className="flex items-start space-x-3">
                  <Clock className="text-gray-500 w-4 h-4 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">{restaurant.openingHours}</p>
                  </div>
                </div>
              )}

              {restaurant.website && (
                <div className="flex items-start space-x-3">
                  <Globe className="text-gray-500 w-4 h-4 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <Button
                      variant="link"
                      size="sm"
                      className="p-0 h-auto text-blue-600 hover:text-blue-800 text-xs"
                      onClick={() => window.open(restaurant.website!, '_blank')}
                    >
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Visit Website
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Google Maps Location */}
          {restaurant.address && (
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-700 flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                Location & Navigation
              </h4>
              <div className="w-full h-32 bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={`https://maps.googleapis.com/maps/api/staticmap?center=${encodeURIComponent(
                    restaurant.address
                  )}&zoom=15&size=400x150&maptype=roadmap&markers=color:red%7C${encodeURIComponent(
                    restaurant.address
                  )}&key=AIzaSyBj4lT8y3Vm3ZnNJQnEyz_yvM8xQ7uGQwY`}
                  alt={`Map showing location of ${restaurant.nameKey || restaurant.name_key || 'restaurant'}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://via.placeholder.com/400x150/e5e7eb/6b7280?text=Restaurant+Location+Map`;
                  }}
                />
              </div>
              <Button
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => {
                  const mapsUrl = getGoogleMapsUrl(restaurant);
                  if (mapsUrl) window.open(mapsUrl, '_blank');
                }}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Get Directions
              </Button>
            </div>
          )}

          {/* Restaurant Details - Only show if any details exist */}
          {(restaurant.ambiance || restaurant.dietaryOptions || restaurant.averageMealDuration) && (
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-gray-700">Restaurant Details</h4>
              
              {restaurant.ambiance && (
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                  <h5 className="text-sm font-medium text-purple-800 mb-1">Atmosphere</h5>
                  <p className="text-sm text-purple-700">{restaurant.ambiance}</p>
                </div>
              )}

              {restaurant.dietaryOptions && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <h5 className="text-sm font-medium text-blue-800 mb-1">Dietary Options</h5>
                  <p className="text-sm text-blue-700">{restaurant.dietaryOptions}</p>
                </div>
              )}

              {restaurant.averageMealDuration && (
                <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
                  <Timer className="text-gray-500 w-4 h-4" />
                  <span className="text-sm text-gray-700">
                    Average dining time: {restaurant.averageMealDuration} minutes
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Amenities & Services - Only show if any amenities exist */}
          {(restaurant.reservationRequired || restaurant.wifiAvailable || restaurant.parkingAvailable) && (
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-leo-dark">Amenities & Services</h4>
              <div className="flex flex-wrap gap-2">
                {restaurant.reservationRequired && (
                  <Badge className="text-xs bg-leo-red/10 text-leo-red hover:bg-leo-red/20 border-leo-red/20">
                    <Users className="w-3 h-3 mr-1" />
                    Reservations Required
                  </Badge>
                )}
                {restaurant.wifiAvailable && (
                  <Badge className="text-xs bg-leo-green/10 text-leo-green hover:bg-leo-green/20 border-leo-green/20">
                    <Wifi className="w-3 h-3 mr-1" />
                    Free WiFi
                  </Badge>
                )}
                {restaurant.parkingAvailable && (
                  <Badge className="text-xs bg-leo-blue/10 text-leo-blue hover:bg-leo-blue/20 border-leo-blue/20">
                    <Car className="w-3 h-3 mr-1" />
                    Parking Available
                  </Badge>
                )}
              </div>
            </div>
          )}

          {/* Show a note if no additional details are available */}
          {!restaurant.address && !restaurant.phone && !restaurant.openingHours && !restaurant.website && 
           !restaurant.ambiance && !restaurant.dietaryOptions && !restaurant.averageMealDuration &&
           !restaurant.reservationRequired && !restaurant.wifiAvailable && !restaurant.parkingAvailable && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-sm text-yellow-800">
                Additional restaurant details are not available at this time. Please contact the restaurant directly for more information.
              </p>
            </div>
          )}

          {/* Average Meal Duration */}
          {restaurant.averageMealDuration && (
            <div className="flex items-center text-sm text-gray-600">
              <Timer className="w-4 h-4 mr-2" />
              Average meal duration: {restaurant.averageMealDuration} minutes
            </div>
          )}



          {/* Action Buttons */}
          <div className="space-y-2">
            {(restaurant.address || restaurant.googleMapsUrl) && (
              <Button
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => {
                  const mapsUrl = getGoogleMapsUrl(restaurant);
                  if (mapsUrl) window.open(mapsUrl, '_blank');
                }}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                View on Google Maps
              </Button>
            )}

            {restaurant.phone && (
              <Button
                variant="outline"
                className="w-full"
                onClick={() => window.open(getPhoneUrl(restaurant.phone!), '_self')}
              >
                <Phone className="w-4 h-4 mr-2" />
                Call Restaurant
              </Button>
            )}
            
            {restaurant.website && (
              <Button
                variant="outline"
                className="w-full"
                onClick={() => window.open(restaurant.website!, '_blank')}
              >
                <Globe className="w-4 h-4 mr-2" />
                Visit Website
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}