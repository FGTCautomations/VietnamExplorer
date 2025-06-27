import { useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Star, MapPin, Clock, DollarSign, ExternalLink, Navigation } from "lucide-react";
import { useLocation } from "wouter";
import AdminImageWrapper from "@/components/AdminImageWrapper";

export default function AttractionDetail() {
  const [, params] = useRoute("/attraction/:id");
  const [, setLocation] = useLocation();
  const attractionId = params?.id;

  // Fetch attraction details
  const { data: attraction, isLoading: attractionLoading } = useQuery({
    queryKey: ["/api/attractions", attractionId],
    enabled: !!attractionId,
    retry: false,
  });

  // Fetch destination details for the attraction
  const { data: destination } = useQuery({
    queryKey: ["/api/destinations", (attraction as any)?.destinationId],
    enabled: !!(attraction as any)?.destinationId,
    retry: false,
  });

  // Fetch attraction images from API
  const { data: attractionImages = [] } = useQuery({
    queryKey: ["/api/app-images", "attractions"],
    retry: false,
  });

  // Get image URL for attraction by ID
  const getAttractionImageUrl = (attractionId: number) => {
    const image = (attractionImages as any[]).find((img: any) => img.id === attractionId + 1000); // Offset for attraction IDs
    return image?.url || '';
  };

  const handleGoogleMapsNavigation = (attractionName: string, destinationName: string) => {
    const query = encodeURIComponent(`${attractionName}, ${destinationName}, Vietnam`);
    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;
    window.open(googleMapsUrl, '_blank');
  };

  const handleWebsiteClick = (url: string) => {
    if (url && url !== '#') {
      window.open(url, '_blank');
    }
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
        <Button onClick={() => setLocation("/")} className="bg-vietnamRed text-white">
          Back to Home
        </Button>
      </div>
    );
  }

  const attractionData = attraction as any;
  const destinationData = destination as any;

  return (
    <div className="max-w-md mx-auto px-4 py-4">
      {/* Header with back button */}
      <div className="flex items-center mb-4">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => setLocation(`/destinations/${destinationData?.slug || ''}`)}
          className="mr-2"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="flex-1">
          <h1 className="text-lg font-bold text-darkText">Attraction Details</h1>
          {destinationData && (
            <p className="text-xs text-gray-500">{destinationData.nameKey || destinationData.name_key}</p>
          )}
        </div>
      </div>

      {/* Hero Image */}
      <div className="mb-6">
        <img 
          src={attractionData.imageUrl || attractionData.image_url} 
          alt={attractionData.nameKey || attractionData.name_key}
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
          <h2 className="text-2xl font-bold text-darkText">{attractionData.nameKey || attractionData.name_key}</h2>
          <div className="flex items-center">
            <Star className="text-yellow-400 w-5 h-5 mr-1" />
            <span className="font-medium">{attractionData.rating}</span>
          </div>
        </div>

        <Badge className="px-3 py-1 text-sm bg-blue-100 text-blue-700 mb-4">
          {attractionData.category}
        </Badge>

        <p className="text-gray-600 mb-6 leading-relaxed">
          {attractionData.descriptionKey || attractionData.description_key}
        </p>

        {/* Key Information Cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {/* Price Card */}
          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardContent className="p-4 text-center">
              <DollarSign className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <p className="text-xs text-green-700 mb-1">Entry Fee</p>
              <p className="font-bold text-green-800">
                {attractionData.price || 'Free Entry'}
              </p>
            </CardContent>
          </Card>

          {/* Category Card */}
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-4 text-center">
              <MapPin className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <p className="text-xs text-blue-700 mb-1">Category</p>
              <p className="font-bold text-blue-800">{attractionData.category}</p>
            </CardContent>
          </Card>
        </div>

        {/* Visitor Information */}
        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 mb-6">
          <CardContent className="p-4">
            <h3 className="font-semibold text-orange-800 mb-3 flex items-center">
              <Clock className="w-4 h-4 mr-2" />
              Visitor Information
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-orange-700">Best Time to Visit:</span>
                <span className="text-orange-800 font-medium">Early morning or late afternoon</span>
              </div>
              <div className="flex justify-between">
                <span className="text-orange-700">Typical Duration:</span>
                <span className="text-orange-800 font-medium">2-4 hours</span>
              </div>
              <div className="flex justify-between">
                <span className="text-orange-700">Difficulty Level:</span>
                <span className="text-orange-800 font-medium">
                  {attractionData.category === 'Nature' ? 'Moderate' : 'Easy'}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        {/* Google Maps Navigation */}
        <Button 
          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          onClick={() => handleGoogleMapsNavigation(
            attractionData.nameKey || attractionData.name_key,
            destinationData?.nameKey || destinationData?.name_key || ''
          )}
        >
          <Navigation className="w-4 h-4 mr-2" />
          Get Directions (Google Maps)
        </Button>

        {/* Website Link - Only show if there's a real official website */}
        {(attractionData.websiteUrl || attractionData.website_url) && 
         (attractionData.websiteUrl || attractionData.website_url) !== '#' && 
         (attractionData.websiteUrl || attractionData.website_url) !== '' && 
         !(attractionData.websiteUrl || attractionData.website_url).includes('vietnamtourism.gov.vn') ? (
          <Button 
            variant="outline" 
            className="w-full"
            onClick={() => handleWebsiteClick(attractionData.websiteUrl || attractionData.website_url)}
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Visit Official Website
          </Button>
        ) : (
          <Button 
            variant="outline" 
            className="w-full"
            onClick={() => {
              const searchQuery = encodeURIComponent(`${attractionData.nameKey || attractionData.name_key} Vietnam official website`);
              window.open(`https://www.google.com/search?q=${searchQuery}`, '_blank');
            }}
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Search Online for More Info
          </Button>
        )}

        {/* Back to Destination */}
        <Button 
          variant="ghost" 
          className="w-full"
          onClick={() => setLocation(`/destinations/${destinationData?.slug || ''}`)}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to {destinationData?.nameKey || destinationData?.name_key}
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
  );
}