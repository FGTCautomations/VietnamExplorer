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

  const getLocationCoordinates = (attractionName: string, destinationName: string) => {
    // Enhanced location mapping with specific coordinates for major Vietnamese attractions
    const locationMap: { [key: string]: { lat: number; lng: number; placeId?: string } } = {
      // Ho Chi Minh City attractions
      'Cu Chi Tunnels': { lat: 11.1581, lng: 106.4577 },
      'Reunification Palace': { lat: 10.7769, lng: 106.6955 },
      'War Remnants Museum': { lat: 10.7796, lng: 106.6917 },
      'Notre-Dame Cathedral Basilica': { lat: 10.7798, lng: 106.6990 },
      
      // Hanoi attractions
      'Temple of Literature': { lat: 21.0285, lng: 105.8355 },
      'Hoan Kiem Lake': { lat: 21.0285, lng: 105.8542 },
      'One Pillar Pagoda': { lat: 21.0364, lng: 105.8348 },
      'Vietnam Museum of Ethnology': { lat: 21.0382, lng: 105.7665 },
      
      // Hoi An attractions
      'Ancient Town': { lat: 15.8801, lng: 108.3380 },
      'Japanese Covered Bridge': { lat: 15.8784, lng: 108.3279 },
      
      // My Son attractions
      'My Son Sanctuary': { lat: 15.7649, lng: 108.1217 },
      
      // Sapa attractions
      'Fansipan': { lat: 22.3021, lng: 103.7751 },
      'Cat Cat Village': { lat: 22.3274, lng: 103.8441 },
      
      // Hue attractions
      'Imperial City': { lat: 16.4637, lng: 107.5794 },
      'Thien Mu Pagoda': { lat: 16.4547, lng: 107.5631 },
      
      // Ha Long Bay
      'Ha Long Bay': { lat: 20.9101, lng: 107.1839 },
      
      // Phong Nha attractions
      'Phong Nha Cave': { lat: 17.5988, lng: 106.2678 },
      'Paradise Cave': { lat: 17.4605, lng: 106.2513 }
    };
    
    return locationMap[attractionName] || null;
  };

  const handleGoogleMapsNavigation = (attractionName: string, destinationName: string) => {
    const coordinates = getLocationCoordinates(attractionName, destinationName);
    
    if (coordinates) {
      // Use specific coordinates for more accurate location
      const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${coordinates.lat},${coordinates.lng}`;
      window.open(googleMapsUrl, '_blank');
    } else {
      // Fallback to text search
      const query = encodeURIComponent(`${attractionName}, ${destinationName}, Vietnam`);
      const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;
      window.open(googleMapsUrl, '_blank');
    }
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

        {/* Detailed Information Based on Attraction Type */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
          <h3 className="font-semibold text-amber-800 mb-3">📍 Attraction Details</h3>
          <div className="space-y-2 text-sm text-amber-700">
            {attractionData.category === 'Temple' && (
              <>
                <p><strong>Architecture:</strong> Traditional Vietnamese Buddhist architecture with intricate woodcarvings and ancient artifacts</p>
                <p><strong>Cultural Significance:</strong> Important religious site for Vietnamese Buddhism and local worship</p>
                <p><strong>Dress Code:</strong> Modest clothing required - cover shoulders and knees</p>
                <p><strong>Photography:</strong> Permitted in most areas, no flash inside main halls</p>
              </>
            )}
            {attractionData.category === 'Historic Site' && (
              <>
                <p><strong>Historical Period:</strong> {attractionData.nameKey?.includes('Cu Chi') ? 'Vietnam War era (1960s-1970s)' : 'Ancient Vietnamese civilization'}</p>
                <p><strong>UNESCO Status:</strong> {attractionData.nameKey?.includes('My Son') ? 'World Heritage Site since 1999' : 'Nationally protected monument'}</p>
                <p><strong>Guided Tours:</strong> Available in English, Vietnamese, and other languages</p>
                <p><strong>Facilities:</strong> Visitor center, restrooms, souvenir shop</p>
              </>
            )}
            {attractionData.category === 'Museum' && (
              <>
                <p><strong>Collections:</strong> Vietnamese history, culture, and artifacts spanning centuries</p>
                <p><strong>Exhibitions:</strong> Permanent and rotating displays with English descriptions</p>
                <p><strong>Audio Guides:</strong> Available in multiple languages</p>
                <p><strong>Group Discounts:</strong> Available for 10+ visitors</p>
              </>
            )}
            {attractionData.category === 'Nature' && (
              <>
                <p><strong>Best Season:</strong> October to March for cooler weather</p>
                <p><strong>Activities:</strong> Hiking, photography, nature observation</p>
                <p><strong>Equipment:</strong> Comfortable walking shoes recommended</p>
                <p><strong>Safety:</strong> Stay on marked trails, carry water</p>
              </>
            )}
            {attractionData.category === 'Mountain' && (
              <>
                <p><strong>Elevation:</strong> {attractionData.nameKey?.includes('Fansipan') ? '3,147 meters - highest peak in Vietnam' : 'Significant elevation with scenic views'}</p>
                <p><strong>Cable Car:</strong> Modern cable car system with panoramic views</p>
                <p><strong>Weather:</strong> Can be 10-15°C cooler than surrounding areas</p>
                <p><strong>What to Bring:</strong> Warm clothing, camera, comfortable shoes</p>
              </>
            )}
          </div>
        </div>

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
                <span className="text-orange-800 font-medium">
                  {attractionData.category === 'Mountain' ? '4-6 hours' : 
                   attractionData.category === 'Historic Site' ? '3-4 hours' : '2-3 hours'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-orange-700">Difficulty Level:</span>
                <span className="text-orange-800 font-medium">
                  {attractionData.category === 'Mountain' ? 'Moderate to Hard' :
                   attractionData.category === 'Nature' ? 'Moderate' : 'Easy'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-orange-700">Opening Hours:</span>
                <span className="text-orange-800 font-medium">
                  {attractionData.category === 'Temple' ? '6:00 AM - 6:00 PM' :
                   attractionData.category === 'Museum' ? '8:00 AM - 5:00 PM' :
                   attractionData.category === 'Mountain' ? '7:00 AM - 5:00 PM' : '8:00 AM - 6:00 PM'}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Ticket Information */}
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200 mb-6">
          <CardContent className="p-4">
            <h3 className="font-semibold text-green-800 mb-3 flex items-center">
              <DollarSign className="w-4 h-4 mr-2" />
              Tickets & Pricing
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-green-700">Entry Fee:</span>
                <span className="text-green-800 font-bold text-lg">
                  {attractionData.price || 'Free Entry'}
                </span>
              </div>
              
              {attractionData.price && attractionData.price !== 'Free' && (
                <>
                  <div className="border-t border-green-200 pt-2">
                    <p className="text-green-700 font-medium mb-2">Where to Purchase:</p>
                    <div className="space-y-1">
                      <p className="text-green-600">• On-site ticket office (recommended)</p>
                      {attractionData.category === 'Mountain' && (
                        <p className="text-green-600">• Cable car station ticket counter</p>
                      )}
                      {attractionData.category === 'Historic Site' && (
                        <p className="text-green-600">• Visitor center entrance</p>
                      )}
                      <p className="text-green-600">• Online booking (some attractions)</p>
                      <p className="text-green-600">• Hotel concierge services</p>
                    </div>
                  </div>
                  
                  <div className="border-t border-green-200 pt-2">
                    <p className="text-green-700 font-medium mb-1">Payment Methods:</p>
                    <p className="text-green-600">Vietnamese Dong (VND), major credit cards accepted at most locations</p>
                  </div>
                  
                  {(attractionData.category === 'Temple' || attractionData.category === 'Historic Site') && (
                    <div className="border-t border-green-200 pt-2">
                      <p className="text-green-700 font-medium mb-1">Group Discounts:</p>
                      <p className="text-green-600">Available for groups of 15+ people (contact site directly)</p>
                    </div>
                  )}
                </>
              )}
              
              {(!attractionData.price || attractionData.price === 'Free' || attractionData.price.includes('Free')) && (
                <div className="border-t border-green-200 pt-2">
                  <p className="text-green-600">This attraction offers free admission. Just show up and enjoy!</p>
                </div>
              )}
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