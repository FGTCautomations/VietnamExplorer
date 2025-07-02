import { useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Star, MapPin, ExternalLink, Navigation, Clock, DollarSign } from "lucide-react";
import { useLocation } from "wouter";
import { useTranslation } from "@/lib/translations";
import horizontalLogo from "@assets/horizontal_1_1751096550001.png";
import TabNavigation from "@/components/TabNavigation";


export default function AttractionDetail() {
  const [, params] = useRoute("/attraction/:id");
  const [, setLocation] = useLocation();
  const { t } = useTranslation();
  const attractionId = params?.id;

  // Fetch attraction details
  const { data: attraction, isLoading: attractionLoading } = useQuery({
    queryKey: ["/api/attractions", attractionId],
    enabled: !!attractionId,
    retry: false,
  });

  // Fetch destination details for the attraction
  const { data: destination } = useQuery({
    queryKey: ["/api/destinations", (attraction as any)?.destination_id],
    enabled: !!(attraction as any)?.destination_id,
    retry: false,
  });

  const handleGoogleMapsNavigation = () => {
    if (!attraction) return;
    
    const attractionData = attraction as any;
    
    // Use attraction name and destination for navigation
    const destinationName = destination ? (destination as any).name_key : '';
    const query = encodeURIComponent(`${attractionData.name_key?.replace('attractions.', '').replace(/_/g, ' ')} ${destinationName?.replace('destinations.', '').replace(/_/g, ' ')} Vietnam`);
    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;
    window.open(googleMapsUrl, '_blank');
  };

  const handleWebsiteClick = () => {
    if (!attraction) return;
    
    const attractionData = attraction as any;
    if (attractionData.website_url && attractionData.website_url !== '#' && attractionData.website_url !== '') {
      window.open(attractionData.website_url, '_blank');
    }
  };

  const formatAttractionName = (nameKey: string): string => {
    if (!nameKey) return 'Unknown Attraction';
    
    // Remove the "attractions." prefix and convert underscores to spaces
    return nameKey
      .replace('attractions.', '')
      .replace(/_google_.*/, '') // Remove the Google timestamp suffix
      .replace(/_/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase()); // Capitalize first letter of each word
  };

  const formatDescription = (descriptionKey: string, attractionName: string, category: string, rating: number): string => {
    // Generate a basic description based on the attraction data
    let description = `${attractionName} is a popular ${category.toLowerCase()} destination in Vietnam. `;
    
    if (rating >= 4.5) {
      description += `This highly-rated attraction (${rating}/5 stars) offers visitors an exceptional experience. `;
    } else if (rating >= 4.0) {
      description += `With a strong ${rating}/5 star rating, this attraction is well-regarded by visitors. `;
    } else if (rating >= 3.5) {
      description += `This attraction maintains a ${rating}/5 star rating from visitor reviews. `;
    }
    
    if (category === 'Museum') {
      description += 'Explore authentic exhibits and learn about Vietnamese culture and history.';
    } else if (category === 'Religious') {
      description += 'Experience Vietnamese spiritual traditions and architectural heritage.';
    } else if (category === 'Nature') {
      description += 'Enjoy natural beauty and outdoor activities in this scenic location.';
    } else if (category === 'Shopping') {
      description += 'Discover local goods, traditional crafts, and authentic Vietnamese products.';
    } else {
      description += 'A significant landmark offering unique insights into Vietnamese culture.';
    }
    
    return description;
  };

  if (attractionLoading) {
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

  if (!attraction) {
    return (
      <div className="max-w-md mx-auto px-4 py-8 text-center">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Attraction Not Found</h2>
        <Button onClick={() => setLocation("/")} className="bg-blue-600 text-white">
          Back to Home
        </Button>
      </div>
    );
  }

  const attractionData = attraction as any;
  const destinationData = destination as any;
  const attractionName = formatAttractionName(attractionData.name_key);

  return (
    <>
      <div className="max-w-md mx-auto px-4 py-4 min-h-screen">
        {/* Header with logo and back button */}
        <div className="flex items-center justify-between mb-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setLocation(`/destinations/${destinationData?.slug || ''}`)}
            className="mr-2"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <img 
            src={horizontalLogo} 
            alt="Leo Loves Travel" 
            className="h-10 w-auto object-contain"
          />
          <div className="w-8"></div> {/* Spacer for balance */}
        </div>
        
        <div className="mb-4">
          <h1 className="text-lg font-bold text-foreground">Attraction Details</h1>
          {destinationData && (
            <p className="text-xs text-muted-foreground">
              {t(destinationData.name_key) || formatAttractionName(destinationData.name_key)}
            </p>
          )}
        </div>

        {/* Hero Image - Direct from Google Places API */}
        <div className="mb-6">
          <img 
            src={attractionData.image_url} 
            alt={attractionName}
            className="w-full h-48 object-cover rounded-2xl mb-4"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
            }}
          />
        </div>

        {/* Attraction Information */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-2xl font-bold text-gray-900">{attractionName}</h2>
            <div className="flex items-center">
              <Star className="text-yellow-400 w-5 h-5 mr-1" />
              <span className="font-medium">{attractionData.rating}</span>
            </div>
          </div>

          <Badge className="px-3 py-1 text-sm bg-blue-100 text-blue-700 mb-4">
            {attractionData.category}
          </Badge>

          <p className="text-gray-600 mb-6 leading-relaxed">
            {formatDescription(attractionData.description_key, attractionName, attractionData.category, attractionData.rating)}
          </p>

          {/* Google Places Data Cards */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {/* Price Card - From Google Places API */}
            <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
              <CardContent className="p-4 text-center">
                <DollarSign className="w-6 h-6 text-green-600 mx-auto mb-2" />
                <p className="text-xs text-green-700 mb-1">Entry Fee</p>
                <p className="font-bold text-green-800">
                  {attractionData.price || 'Price varies'}
                </p>
              </CardContent>
            </Card>

            {/* Rating Card - From Google Places API */}
            <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
              <CardContent className="p-4 text-center">
                <Star className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
                <p className="text-xs text-yellow-700 mb-1">Google Rating</p>
                <p className="font-bold text-yellow-800">{attractionData.rating}/5</p>
              </CardContent>
            </Card>
          </div>

          {/* Attraction Info */}
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 mb-6">
            <CardContent className="p-4">
              <h3 className="font-semibold text-blue-800 mb-3 flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                Attraction Information
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-blue-700">Category:</span>
                  <span className="text-blue-800 font-medium">{attractionData.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-700">Rating:</span>
                  <span className="text-blue-800 font-medium">{attractionData.rating}/5 stars</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-700">Data Source:</span>
                  <span className="text-blue-800 font-medium">Google Places API</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 mb-20">
          {/* Google Maps Navigation */}
          <Button 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            onClick={handleGoogleMapsNavigation}
          >
            <Navigation className="w-4 h-4 mr-2" />
            Get Directions (Google Maps)
          </Button>

          {/* Official Website - Only show if we have a real website from Google Places */}
          {attractionData.website_url && 
           attractionData.website_url !== '#' && 
           attractionData.website_url !== '' && (
            <Button 
              variant="outline" 
              className="w-full"
              onClick={handleWebsiteClick}
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Visit Official Website
            </Button>
          )}

          {/* Back to Destination */}
          <Button 
            variant="ghost" 
            className="w-full"
            onClick={() => setLocation(`/destinations/${destinationData?.slug || ''}`)}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to {destinationData ? formatAttractionName(destinationData.name_key) : 'Destination'}
          </Button>

          {/* Back to All Destinations */}
          <Button 
            variant="ghost" 
            className="w-full text-gray-500"
            onClick={() => setLocation("/")}
          >
            Back to All Destinations
          </Button>
        </div>
      </div>

      {/* Navigation */}
      <TabNavigation activeTab="destinations" onTabChange={() => {}} />
    </>
  );
}