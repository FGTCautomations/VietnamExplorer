import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Clock, Phone, ExternalLink, X, Wifi, Car, Globe, Users, Timer, Utensils } from "lucide-react";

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
}

interface RestaurantModalProps {
  restaurant: Restaurant | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function RestaurantModal({ restaurant, isOpen, onClose }: RestaurantModalProps) {
  if (!restaurant) return null;

  const getGoogleMapsUrl = (address: string) => {
    const encodedAddress = encodeURIComponent(address);
    return `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
  };

  const getPhoneUrl = (phone: string) => {
    return `tel:${phone.replace(/\s+/g, '')}`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-lg font-bold text-darkText pr-8">
              {restaurant.nameKey}
            </DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-6 w-6 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <DialogDescription className="sr-only">
            Detailed restaurant information including menu, contact details, hours, amenities, and location.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Restaurant Image */}
          {restaurant.imageUrl && (
            <div className="w-full h-48 overflow-hidden rounded-lg">
              <img
                src={restaurant.imageUrl}
                alt={restaurant.nameKey}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300";
                }}
              />
            </div>
          )}

          {/* Rating and Category */}
          <div className="flex items-center justify-between">
            <Badge className="px-3 py-1 text-sm bg-orange-100 text-orange-700">
              {restaurant.category}
            </Badge>
            {restaurant.rating && (
              <div className="flex items-center">
                <Star className="text-yellow-400 w-4 h-4 mr-1" />
                <span className="text-sm font-medium">{restaurant.rating}</span>
              </div>
            )}
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600">{restaurant.descriptionKey}</p>

          {/* Contact Information */}
          <div className="space-y-3">
            {restaurant.address && (
              <div className="flex items-start text-sm text-gray-600">
                <MapPin className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                <span className="flex-1">{restaurant.address}</span>
              </div>
            )}

            {restaurant.phone && (
              <div className="flex items-center text-sm text-gray-600">
                <Phone className="w-4 h-4 mr-2" />
                <a href={getPhoneUrl(restaurant.phone)} className="text-blue-600 hover:underline">
                  {restaurant.phone}
                </a>
              </div>
            )}

            {restaurant.openingHours && (
              <div className="flex items-center text-sm text-gray-600">
                <Clock className="w-4 h-4 mr-2" />
                {restaurant.openingHours}
              </div>
            )}

            {restaurant.priceRange && (
              <div className="flex items-center text-sm text-vietnamRed font-medium">
                <span className="mr-2">💰</span>
                {restaurant.priceRange}
              </div>
            )}
          </div>

          {/* Specialties */}
          {restaurant.specialties && (
            <div>
              <h4 className="font-semibold text-darkText mb-2">Specialties</h4>
              <p className="text-sm text-gray-600">{restaurant.specialties}</p>
            </div>
          )}

          {/* Ambiance & Features */}
          <div className="space-y-3">
            {restaurant.ambiance && (
              <div>
                <h4 className="font-semibold text-darkText mb-2">Ambiance</h4>
                <Badge variant="outline" className="px-2 py-1 text-sm">
                  {restaurant.ambiance}
                </Badge>
              </div>
            )}

            {/* Amenities */}
            <div className="flex flex-wrap gap-2">
              {restaurant.reservationRequired && (
                <Badge variant="outline" className="px-2 py-1 text-xs text-red-600 border-red-200">
                  Reservation Required
                </Badge>
              )}
              {restaurant.wifiAvailable && (
                <Badge variant="outline" className="px-2 py-1 text-xs">
                  <Wifi className="w-3 h-3 mr-1" />
                  WiFi
                </Badge>
              )}
              {restaurant.parkingAvailable && (
                <Badge variant="outline" className="px-2 py-1 text-xs">
                  <Car className="w-3 h-3 mr-1" />
                  Parking
                </Badge>
              )}
              {restaurant.averageMealDuration && (
                <Badge variant="outline" className="px-2 py-1 text-xs">
                  ⏱️ {restaurant.averageMealDuration}min avg
                </Badge>
              )}
            </div>
          </div>

          {/* Dietary Options */}
          {restaurant.dietaryOptions && (
            <div>
              <h4 className="font-semibold text-darkText mb-2 flex items-center">
                <Utensils className="w-4 h-4 mr-2" />
                Dietary Options
              </h4>
              <p className="text-sm text-gray-600">{restaurant.dietaryOptions}</p>
            </div>
          )}

          {/* Website */}
          {restaurant.website && (
            <div className="flex items-center text-sm text-gray-600">
              <Globe className="w-4 h-4 mr-2" />
              <a href={restaurant.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                Visit Website
              </a>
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
            {restaurant.address && (
              <Button
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => window.open(getGoogleMapsUrl(restaurant.address!), '_blank')}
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