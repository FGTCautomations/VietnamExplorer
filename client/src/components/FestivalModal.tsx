import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Clock, ExternalLink, X, Camera } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import AdminImageWrapper from "@/components/AdminImageWrapper";
import SaveButton from "@/components/SaveButton";
import { useTranslation } from "@/lib/translationSystem";

const getMonthName = (month: number): string => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months[month - 1] || '';
};

interface Festival {
  id: number;
  name_key: string;
  description_key: string;
  start_month: number;
  end_month: number;
  start_day?: number;
  end_day?: number;
  is_lunar?: boolean;
  lunar_date?: string;
  category?: string;
  image_url?: string;
  significance?: string;
  location?: string;
  duration?: string;
  ticket_price?: string;
  visitor_tips?: string;
  cultural_importance?: string;
  activities?: string;
}

interface FestivalModalProps {
  festival: Festival | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function FestivalModal({ festival, isOpen, onClose }: FestivalModalProps) {
  const { t } = useTranslation();
  
  // Fetch festival images from API
  const { data: festivalImages = [] } = useQuery({
    queryKey: ["/api/app-images", "festivals"],
    retry: false,
  });

  if (!festival) return null;

  // Get image URL for festival by ID
  const getFestivalImageUrl = (festivalId: number) => {
    const image = (festivalImages as any[]).find((img: any) => img.id === festivalId + 400); // Offset for festival IDs
    return image?.url || '';
  };

  const getGoogleMapsUrl = (location: string) => {
    const encodedLocation = encodeURIComponent(location);
    return `https://www.google.com/maps/search/?api=1&query=${encodedLocation}`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-lg font-bold text-darkText pr-8">
              {t(festival.name_key || 'Festival', festival.name_key || 'Festival')}
            </DialogTitle>
            <div className="flex items-center space-x-2">
              <SaveButton
                itemType="festival"
                itemId={festival.id}
                itemName={festival.name_key}
                itemImage={getFestivalImageUrl(festival.id) || festival.image_url}
                size="sm"
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="h-6 w-6 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <DialogDescription className="sr-only">
            Detailed information about {festival.name_key} including dates, location, cultural significance, and visitor information.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Festival Image */}
          {festival.image_url && (
            <div className="w-full h-48 overflow-hidden rounded-lg">
              <AdminImageWrapper
                imageId={festival.id + 400} // Offset to avoid conflicts
                imageUrl={getFestivalImageUrl(festival.id) || festival.image_url}
                category="festivals"
              >
                <img
                  src={getFestivalImageUrl(festival.id) || festival.image_url}
                  alt={t(festival.name_key || 'Festival', festival.name_key || 'Festival')}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300";
                  }}
                />
              </AdminImageWrapper>
            </div>
          )}

          {/* Festival Category */}
          <Badge className="px-3 py-1 text-sm bg-purple-100 text-purple-700">
            {festival.category}
          </Badge>

          {/* Description */}
          <p className="text-sm text-gray-600 leading-relaxed">{t(festival.description_key || 'Festival description', festival.description_key || 'Festival description')}</p>
          
          {/* What is this festival for */}
          {festival.significance && (
            <div className="bg-purple-50 p-3 rounded-lg">
              <h4 className="font-semibold text-purple-800 mb-1">What is this festival for?</h4>
              <p className="text-sm text-purple-700">{festival.significance}</p>
            </div>
          )}

          {/* Festival Details */}
          <div className="space-y-3">
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="w-4 h-4 mr-2" />
              {festival.is_lunar ? 
                festival.lunar_date : 
                festival.start_day && festival.end_day ? 
                  `${festival.start_day}-${festival.end_day} ${getMonthName(festival.start_month)} ${new Date().getFullYear()}` :
                  `Month ${festival.start_month}${festival.end_month !== festival.start_month ? `-${festival.end_month}` : ''}`
              }
              {festival.duration && ` • ${festival.duration}`}
            </div>

            {festival.location && (
              <div className="flex items-start text-sm text-gray-600">
                <MapPin className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                <span className="flex-1">{festival.location}</span>
              </div>
            )}

            {festival.ticket_price && (
              <div className="flex items-center text-sm text-vietnamRed font-medium">
                <span className="mr-2">💰</span>
                {festival.ticket_price}
              </div>
            )}


          </div>

          {/* Cultural Importance */}
          {festival.cultural_importance && (
            <div>
              <h4 className="font-semibold text-darkText mb-2">Cultural Significance</h4>
              <p className="text-sm text-gray-600">{festival.cultural_importance}</p>
            </div>
          )}

          {/* Activities */}
          {festival.activities && (
            <div>
              <h4 className="font-semibold text-darkText mb-2">Activities</h4>
              <p className="text-sm text-gray-600">{festival.activities}</p>
            </div>
          )}

          {/* Visitor Tips */}
          {festival.visitor_tips && (
            <div>
              <h4 className="font-semibold text-darkText mb-2">💡 Visitor Tips</h4>
              <p className="text-sm text-gray-600">{festival.visitor_tips}</p>
            </div>
          )}

          {/* Festival Photos */}
          <div className="space-y-3">
            <h4 className="font-semibold text-darkText flex items-center">
              <Camera className="w-4 h-4 mr-2" />
              Festival Gallery
            </h4>
            <div className="w-full h-32 bg-gray-100 rounded-lg overflow-hidden">
              <AdminImageWrapper 
                imageId={festival.id + 400} 
                imageUrl={getFestivalImageUrl(festival.id) || festival.image_url || "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80"}
                category="festivals"
                className="w-full h-full"
              >
                <img
                  src={getFestivalImageUrl(festival.id) || festival.image_url || "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80"}
                  alt={`View of ${t(festival.name_key || 'festival', festival.name_key || 'festival')} celebration`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80";
                  }}
                />
              </AdminImageWrapper>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}