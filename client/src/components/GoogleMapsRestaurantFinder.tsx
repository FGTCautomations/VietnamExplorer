import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Utensils } from "lucide-react";
import { useTranslation } from "@/lib/translationSystem";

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

  const openGeneralRestaurantSearch = () => {
    const query = encodeURIComponent(`restaurants near ${destinationName} rating:4.3+`);
    let url = `https://www.google.com/maps/search/?api=1&query=${query}`;
    
    if (latitude && longitude) {
      url += `&center=${latitude},${longitude}`;
    }
    
    window.open(url, '_blank');
  };

  return (
    <Card className="mb-6">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
          <Utensils className="w-5 h-5 text-blue-600 flex-shrink-0" />
          <span className="truncate">{t('restaurants.find_local', 'Find Local Restaurants')} in {destinationName}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-gray-600 leading-relaxed">
          {t('restaurants.google_description', 'Discover authentic Vietnamese restaurants with high ratings using Google Maps. Find the best local dining experiences with verified reviews and directions.')}
        </p>
        
        <div className="flex justify-center">
          <Button 
            variant="outline"
            onClick={openGeneralRestaurantSearch}
            className="h-10 text-sm font-medium px-6"
            size="sm"
          >
            <MapPin className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">{t('restaurants.open_maps', 'Open Maps')}</span>
            <span className="sm:hidden">{t('restaurants.maps', 'Maps')}</span>
          </Button>
        </div>


      </CardContent>
    </Card>
  );
}