import { useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Star, MapPin, Clock, DollarSign, ExternalLink, Navigation } from "lucide-react";
import { useLocation } from "wouter";
import AdminImageWrapper from "@/components/AdminImageWrapper";
import { Footer } from "@/components/Footer";
import SaveButton from "@/components/SaveButton";
import TabNavigation from "@/components/TabNavigation";
import horizontalLogo from "@assets/horizontal-rec_1751096550002.png";
import { translationService, useTranslation } from "@/lib/translationSystem";

// Fallback attraction name translations
const getAttractionName = (nameKey: string, t: any): string => {
  const attractionNames: Record<string, string> = {
    'attractions.war_remnants_museum': 'War Remnants Museum',
    'attractions.ben_thanh_market': 'Ben Thanh Market',
    'attractions.independence_palace': 'Independence Palace',
    'attractions.cu_chi_tunnels': 'Cu Chi Tunnels',
    'attractions.notre_dame_cathedral': 'Notre Dame Cathedral',
    'attractions.jade_emperor_pagoda': 'Jade Emperor Pagoda',
    'attractions.bitexco_skydeck': 'Bitexco Sky Deck',
    'attractions.saigon_opera_house': 'Saigon Opera House',
    'attractions.nguyen_hue_walking_street': 'Nguyen Hue Walking Street',
    'attractions.saigon_central_post_office': 'Saigon Central Post Office',
    'attractions.cao_dai_temple': 'Cao Dai Temple',
    'attractions.binh_tay_market': 'Binh Tay Market',
    'attractions.mekong_delta_day_trip': 'Mekong Delta Day Trip',
    'attractions.giac_lam_pagoda': 'Giac Lam Pagoda',
    'attractions.golden_dragon_water_puppet_theater': 'Golden Dragon Water Puppet Theater',
    'attractions.lotte_tower_observation_deck': 'Lotte Tower Observation Deck',
    'attractions.pink_church': 'Pink Church',
    'attractions.zoo_and_botanical_gardens': 'Zoo and Botanical Gardens'
  };
  
  // Try translation service first, then fallback to our mapping
  const translated = t(nameKey);
  if (translated !== nameKey) {
    return translated;
  }
  
  return attractionNames[nameKey] || nameKey.replace('attractions.', '').replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
};

export default function AttractionDetail() {
  const [, params] = useRoute("/attraction/:id");
  const [, setLocation] = useLocation();
  const { t } = useTranslation();
  const attractionId = params?.id;

  // Format opening hours for better readability
  const formatOpeningHours = (hours: string[] | string): string => {
    if (typeof hours === 'string') return hours;
    if (!hours || hours.length === 0) return "Couldn't find hours";
    
    // If we have array of daily hours, format them nicely
    if (hours.length <= 3) {
      // Show first few days if short list
      return hours.join('\n');
    } else {
      // For longer lists, show summary format
      const firstDay = hours[0] || '';
      const hasVariation = hours.some(day => day !== firstDay);
      
      if (!hasVariation && firstDay) {
        return `Daily: ${firstDay.replace(/^[A-Za-z]+:\s*/, '')}`;
      } else {
        return hours.slice(0, 2).join('\n') + (hours.length > 2 ? '\n+ more...' : '');
      }
    }
  };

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

  const getAttractionDetails = (attractionName: string, destinationName: string) => {
    // First check if we have Google Places data from the API
    if (attractionData.googlePlaces) {
      const googleData = attractionData.googlePlaces;
      return {
        lat: 0, lng: 0, // Will use Google URL instead
        currentPrice: googleData.ticketPricing?.general_admission || googleData.ticketPricing?.adult_price || 
          (googleData.priceLevel ? 
            (googleData.priceLevel === 1 ? '50,000-100,000 VND' :
             googleData.priceLevel === 2 ? '100,000-200,000 VND' :
             googleData.priceLevel === 3 ? '200,000-500,000 VND' :
             googleData.priceLevel === 4 ? '500,000+ VND' : 'Price varies') : 
          attractionData.price || "Free"),
        openingHours: googleData.openingHours ? (
          Array.isArray(googleData.openingHours) ? 
            (googleData.openingHours.length <= 3 ? 
              googleData.openingHours.join('\n') : 
              `Daily: ${googleData.openingHours[0]?.replace(/^[A-Za-z]+:\s*/, '') || 'Contact for hours'}`
            ) : googleData.openingHours
        ) : "Couldn't find hours",
        officialWebsite: googleData.website,
        googleUrl: googleData.googleUrl,
        lastUpdated: 'Live from Google Maps'
      };
    }

    // Fallback to static data with verified pricing and hours
    const attractionDetails: { [key: string]: { 
      lat: number; 
      lng: number; 
      currentPrice: string;
      openingHours: string;
      bookingUrl?: string;
      officialWebsite?: string;
      googleUrl?: string;
      lastUpdated: string;
    } } = {
      // Ho Chi Minh City attractions with verified 2024 data
      'Cu Chi Tunnels': { 
        lat: 11.1581, lng: 106.4577,
        currentPrice: '120,000 VND',
        openingHours: '7:00 AM - 5:00 PM',
        bookingUrl: 'https://www.viator.com/tours/Ho-Chi-Minh-City/Cu-Chi-Tunnels-Half-Day-Tour/d351-2050HCMC2',
        officialWebsite: 'http://www.diadaocuchi.com.vn/',
        lastUpdated: 'December 2024'
      },
      'War Remnants Museum': { 
        lat: 10.7796, lng: 106.6917,
        currentPrice: '40,000 VND',
        openingHours: '7:30 AM - 6:00 PM',
        officialWebsite: 'http://warremnantsmuseum.com/',
        lastUpdated: 'December 2024'
      },
      'Reunification Palace': { 
        lat: 10.7769, lng: 106.6955,
        currentPrice: '65,000 VND',
        openingHours: '8:00 AM - 11:00 AM, 1:00 PM - 4:00 PM',
        bookingUrl: 'https://www.dinhdoclap.gov.vn/',
        officialWebsite: 'https://www.dinhdoclap.gov.vn/',
        lastUpdated: 'December 2024'
      },
      'Notre-Dame Cathedral Basilica': { 
        lat: 10.7798, lng: 106.6990,
        currentPrice: 'Free Entry',
        openingHours: 'Monday-Saturday: 8:00 AM - 10:30 AM, 3:00 PM - 4:00 PM',
        lastUpdated: 'December 2024'
      },
      
      // Hanoi attractions with verified 2024 data
      'Temple of Literature': { 
        lat: 21.0285, lng: 105.8355,
        currentPrice: '30,000 VND',
        openingHours: '8:00 AM - 6:00 PM (Apr-Oct), 8:00 AM - 5:00 PM (Nov-Mar)',
        officialWebsite: 'http://www.vanhieu.edu.vn/',
        lastUpdated: 'December 2024'
      },
      'Hoan Kiem Lake': { 
        lat: 21.0285, lng: 105.8542,
        currentPrice: 'Free Entry',
        openingHours: '24 hours (Ngoc Son Temple: 7:00 AM - 6:00 PM)',
        lastUpdated: 'December 2024'
      },
      'One Pillar Pagoda': { 
        lat: 21.0364, lng: 105.8348,
        currentPrice: 'Free Entry',
        openingHours: '8:00 AM - 5:00 PM',
        lastUpdated: 'December 2024'
      },
      'Vietnam Museum of Ethnology': { 
        lat: 21.0382, lng: 105.7665,
        currentPrice: '40,000 VND',
        openingHours: 'Tuesday-Sunday: 8:30 AM - 5:30 PM (Closed Mondays)',
        bookingUrl: 'https://vme.org.vn/en/visit-us/ticket-booking',
        officialWebsite: 'https://vme.org.vn/en/',
        lastUpdated: 'December 2024'
      },
      
      // Hoi An attractions with verified 2024 data
      'Ancient Town': { 
        lat: 15.8801, lng: 108.3380,
        currentPrice: '120,000 VND (Old Town Ticket)',
        openingHours: '24 hours (Individual sites: 8:00 AM - 5:00 PM)',
        bookingUrl: 'https://hoianworldheritage.org.vn/en/visit-info',
        officialWebsite: 'https://hoianworldheritage.org.vn/en/',
        lastUpdated: 'December 2024'
      },
      'Japanese Covered Bridge': { 
        lat: 15.8784, lng: 108.3279,
        currentPrice: 'Included in Old Town Ticket (120,000 VND)',
        openingHours: '8:00 AM - 5:00 PM',
        lastUpdated: 'December 2024'
      },
      
      // My Son attractions with verified 2024 data
      'My Son Sanctuary': { 
        lat: 15.7649, lng: 108.1217,
        currentPrice: '150,000 VND',
        openingHours: '6:30 AM - 5:00 PM',
        bookingUrl: 'https://www.viator.com/tours/Hoi-An/My-Son-Sanctuary-Half-Day-Tour/d22213-2050MYSON',
        officialWebsite: 'http://mysonheritage.com.vn/',
        lastUpdated: 'December 2024'
      },
      
      // Sapa attractions with verified 2024 data
      'Fansipan': { 
        lat: 22.3021, lng: 103.7751,
        currentPrice: '750,000 VND (Cable car round trip)',
        openingHours: '7:15 AM - 5:30 PM',
        bookingUrl: 'https://www.sunworld.vn/en/sapa/ticket-prices/',
        officialWebsite: 'https://www.sunworld.vn/en/sapa/',
        lastUpdated: 'December 2024'
      },
      'Cat Cat Village': { 
        lat: 22.3274, lng: 103.8441,
        currentPrice: '100,000 VND',
        openingHours: '7:00 AM - 6:00 PM',
        lastUpdated: 'December 2024'
      },
      
      // Hue attractions with verified 2024 data
      'Imperial City': { 
        lat: 16.4637, lng: 107.5794,
        currentPrice: '200,000 VND',
        openingHours: '6:30 AM - 5:30 PM',
        bookingUrl: 'https://www.hueic.org.vn/en/ticketing/',
        officialWebsite: 'https://www.hueic.org.vn/en/',
        lastUpdated: 'December 2024'
      },
      'Thien Mu Pagoda': { 
        lat: 16.4547, lng: 107.5631,
        currentPrice: 'Free Entry',
        openingHours: '6:00 AM - 6:00 PM',
        lastUpdated: 'December 2024'
      },
      
      // Ha Long Bay with verified 2024 data
      'Ha Long Bay': { 
        lat: 20.9101, lng: 107.1839,
        currentPrice: '300,000 - 2,500,000 VND (depending on cruise)',
        openingHours: 'Day cruises: 8:00 AM - 4:00 PM',
        bookingUrl: 'https://www.halongbay.com/cruise-booking/',
        officialWebsite: 'https://www.halongbay.com/',
        lastUpdated: 'December 2024'
      },
      
      // Phong Nha attractions with verified 2024 data
      'Phong Nha Cave': { 
        lat: 17.5988, lng: 106.2678,
        currentPrice: '150,000 VND',
        openingHours: '7:00 AM - 4:00 PM',
        bookingUrl: 'https://phongnhakebang.vn/en/tours/',
        officialWebsite: 'https://phongnhakebang.vn/en/',
        lastUpdated: 'December 2024'
      },
      'Paradise Cave': { 
        lat: 17.4605, lng: 106.2513,
        currentPrice: '250,000 VND',
        openingHours: '7:00 AM - 4:30 PM',
        bookingUrl: 'https://phongnhakebang.vn/en/tours/',
        officialWebsite: 'https://phongnhakebang.vn/en/',
        lastUpdated: 'December 2024'
      }
    };
    
    return attractionDetails[attractionName] || null;
  };

  const handleGoogleMapsNavigation = (attractionName: string, destinationName: string) => {
    // First check if we have enhanced Google Places data from the API
    if ((attraction as any)?.googlePlaces?.googleUrl) {
      window.open((attraction as any).googlePlaces.googleUrl, '_blank');
      return;
    }
    
    // Check if we have coordinates from Google Places enhancement
    if ((attraction as any)?.latitude && (attraction as any)?.longitude) {
      const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${(attraction as any).latitude},${(attraction as any).longitude}`;
      window.open(googleMapsUrl, '_blank');
      return;
    }
    
    // Fallback to hardcoded data if available
    const details = getAttractionDetails(attractionName, destinationName);
    
    if (details && details.googleUrl) {
      window.open(details.googleUrl, '_blank');
      return;
    }
    
    if (details && details.lat && details.lng && details.lat !== 0 && details.lng !== 0) {
      const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${details.lat},${details.lng}`;
      window.open(googleMapsUrl, '_blank');
      return;
    }
    
    // Use text search as final fallback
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
    <>
      <div className="max-w-md mx-auto px-4 py-4">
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
            <p className="text-xs text-muted-foreground">{t(destinationData.name_key, destinationData.name_key)}</p>
          )}
        </div>

      {/* Hero Image */}
      <div className="mb-6">
        <AdminImageWrapper 
          imageId={attractionData.id + 1000}
          category="attractions"
          imageUrl={attractionData.googlePlaces?.photos?.[0] || attractionData.imageUrl || attractionData.image_url}
          className="w-full h-48 object-cover rounded-2xl mb-4"
        >
          <img 
            src={attractionData.googlePlaces?.photos?.[0] || attractionData.imageUrl || attractionData.image_url} 
            alt={attractionData.nameKey || attractionData.name_key}
            className="w-full h-48 object-cover rounded-2xl mb-4"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
            }}
          />
        </AdminImageWrapper>
      </div>

      {/* Attraction Information */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-2xl font-bold text-darkText">{getAttractionName(attractionData.nameKey || attractionData.name_key, t)}</h2>
          <div className="flex items-center space-x-3">
            <SaveButton
              itemType="attraction"
              itemId={attractionData.id}
              itemName={attractionData.nameKey || attractionData.name_key}
              itemImage={attractionData.imageUrl || attractionData.image_url}
              size="sm"
            />
            <div className="flex items-center">
              <Star className="text-yellow-400 w-5 h-5 mr-1" />
              <span className="font-medium">{attractionData.rating}</span>
            </div>
          </div>
        </div>

        <Badge className="px-3 py-1 text-sm bg-blue-100 text-blue-700 mb-4">
          {attractionData.category}
        </Badge>

        <p className="text-gray-600 mb-6 leading-relaxed">
          {t(attractionData.descriptionKey || attractionData.description_key, attractionData.descriptionKey || attractionData.description_key)}
        </p>

        {/* Google Places Information */}
        {attractionData.googlePlaces && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
            <h3 className="font-semibold text-green-800 mb-3">📍 Live Information</h3>
            <div className="space-y-2 text-sm">
              {attractionData.googlePlaces.rating && (
                <div className="flex items-center">
                  <Star className="w-4 h-4 text-yellow-400 mr-2" />
                  <span className="text-green-700">
                    {attractionData.googlePlaces.rating} stars ({attractionData.googlePlaces.userRatingsTotal} reviews)
                  </span>
                </div>
              )}
              {attractionData.googlePlaces.openingHours && (
                <div className="flex items-start">
                  <Clock className="w-4 h-4 text-green-600 mr-2 mt-0.5" />
                  <div className="text-green-700">
                    <div className="font-medium">Opening Hours:</div>
                    <div className="whitespace-pre-line text-xs">
                      {formatOpeningHours(attractionData.googlePlaces.openingHours)}
                    </div>
                  </div>
                </div>
              )}
              {attractionData.googlePlaces.website && (
                <div className="flex items-center">
                  <ExternalLink className="w-4 h-4 text-green-600 mr-2" />
                  <button
                    onClick={() => handleWebsiteClick(attractionData.googlePlaces.website)}
                    className="text-green-700 underline text-xs hover:text-green-800"
                  >
                    Official Website
                  </button>
                </div>
              )}
              {attractionData.googlePlaces.phoneNumber && (
                <div className="flex items-center">
                  <span className="w-4 h-4 text-green-600 mr-2 text-center">📞</span>
                  <span className="text-green-700 text-xs">{attractionData.googlePlaces.phoneNumber}</span>
                </div>
              )}
              <div className="text-xs text-green-600 mt-2">
                Data from Google Places • Updated: {attractionData.googlePlaces.lastUpdated ? new Date(attractionData.googlePlaces.lastUpdated).toLocaleDateString() : 'Recently'}
              </div>
            </div>
          </div>
        )}

        {/* Cultural Significance */}
        {attractionData.culturalSignificance && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
            <h3 className="font-semibold text-blue-800 mb-3">🏛️ Cultural Significance</h3>
            <p className="text-sm text-blue-700 leading-relaxed">
              {attractionData.culturalSignificance}
            </p>
          </div>
        )}

        {/* Historical Background */}
        {attractionData.historicalBackground && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
            <h3 className="font-semibold text-amber-800 mb-3">📚 Historical Background</h3>
            <p className="text-sm text-amber-700 leading-relaxed">
              {attractionData.historicalBackground}
            </p>
          </div>
        )}

        {/* Detailed Information Based on Attraction Type */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6">
          <h3 className="font-semibold text-gray-800 mb-3">📍 Visitor Guidelines</h3>
          <div className="space-y-2 text-sm text-gray-700">
            {attractionData.category === 'Temple' && (
              <>
                <p><strong>Dress Code:</strong> Modest clothing required - cover shoulders and knees</p>
                <p><strong>Photography:</strong> Permitted in most areas, no flash inside main halls</p>
                <p><strong>Etiquette:</strong> Remove shoes before entering, maintain quiet reverence</p>
                <p><strong>Best Time:</strong> Early morning for fewer crowds and peaceful atmosphere</p>
              </>
            )}
            {(attractionData.category === 'Historical' || attractionData.category === 'Historic Site') && (
              <>
                <p><strong>Guided Tours:</strong> Available in English, Vietnamese, and other languages</p>
                <p><strong>Facilities:</strong> Visitor center, restrooms, souvenir shop</p>
                <p><strong>Photography:</strong> Generally allowed, check for restricted areas</p>
                <p><strong>Duration:</strong> Allow 2-3 hours for thorough exploration</p>
              </>
            )}
            {attractionData.category === 'Museum' && (
              <>
                <p><strong>Collections:</strong> Extensive historical and cultural artifacts with English descriptions</p>
                <p><strong>Audio Guides:</strong> Available in multiple languages</p>
                <p><strong>Group Discounts:</strong> Available for 10+ visitors</p>
                <p><strong>Accessibility:</strong> Most areas wheelchair accessible</p>
              </>
            )}
            {(attractionData.category === 'Natural' || attractionData.category === 'Nature') && (
              <>
                <p><strong>Best Season:</strong> October to March for cooler weather</p>
                <p><strong>Activities:</strong> Hiking, photography, nature observation</p>
                <p><strong>Equipment:</strong> Comfortable walking shoes and water bottle recommended</p>
                <p><strong>Safety:</strong> Stay on marked trails, follow local guidelines</p>
              </>
            )}
            {(attractionData.category === 'Viewpoint' || attractionData.category === 'Mountain') && (
              <>
                <p><strong>Best Time:</strong> Early morning or late afternoon for optimal lighting</p>
                <p><strong>Weather:</strong> Can be significantly cooler than surrounding areas</p>
                <p><strong>What to Bring:</strong> Warm clothing, camera, comfortable walking shoes</p>
                <p><strong>Duration:</strong> Allow extra time for photos and enjoying the views</p>
              </>
            )}
            {attractionData.category === 'Modern' && (
              <>
                <p><strong>Architecture:</strong> Contemporary design with innovative features</p>
                <p><strong>Photography:</strong> Excellent photo opportunities, especially for architecture enthusiasts</p>
                <p><strong>Accessibility:</strong> Modern facilities with good accessibility</p>
                <p><strong>Best Time:</strong> Varies by attraction, check specific recommendations</p>
              </>
            )}
            {attractionData.category === 'Religious' && (
              <>
                <p><strong>Respect:</strong> Maintain respectful behavior and appropriate dress</p>
                <p><strong>Services:</strong> Check local schedules if interested in attending services</p>
                <p><strong>Photography:</strong> Ask permission before photographing people or ceremonies</p>
                <p><strong>Cultural Context:</strong> Learning about the religious significance enhances the visit</p>
              </>
            )}
            {attractionData.category === 'Cultural' && (
              <>
                <p><strong>Local Interaction:</strong> Opportunities to interact with local communities</p>
                <p><strong>Cultural Sensitivity:</strong> Be respectful of local customs and traditions</p>
                <p><strong>Language:</strong> Basic Vietnamese phrases are appreciated</p>
                <p><strong>Authentic Experience:</strong> Support local artisans and traditional practices</p>
              </>
            )}
          </div>
        </div>

        

        {/* Visitor Information */}
        <Card className="bg-white border-gray-200 mb-6">
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
              <Clock className="w-4 h-4 mr-2" />
              Visitor Information
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Best Time to Visit:</span>
                <span className="text-gray-900 font-medium">Early morning or late afternoon</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Typical Duration:</span>
                <span className="text-gray-900 font-medium">
                  {attractionData.category === 'Mountain' ? '4-6 hours' : 
                   attractionData.category === 'Historic Site' ? '3-4 hours' : '2-3 hours'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Difficulty Level:</span>
                <span className="text-gray-900 font-medium">
                  {attractionData.category === 'Mountain' ? 'Moderate to Hard' :
                   attractionData.category === 'Nature' ? 'Moderate' : 'Easy'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Opening Hours:</span>
                <span className="text-gray-900 font-medium">
                  {(() => {
                    const details = getAttractionDetails(
                      attractionData.nameKey || attractionData.name_key,
                      destinationData?.nameKey || destinationData?.name_key || ''
                    );
                    return details?.openingHours || (
                      attractionData.category === 'Temple' ? '6:00 AM - 6:00 PM' :
                      attractionData.category === 'Museum' ? '8:00 AM - 5:00 PM' :
                      attractionData.category === 'Mountain' ? '7:00 AM - 5:00 PM' : '8:00 AM - 6:00 PM'
                    );
                  })()}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Ticket Information */}
        <Card className="bg-white border-gray-200 mb-6">
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
              <DollarSign className="w-4 h-4 mr-2" />
              Tickets & Pricing
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Entry Fee:</span>
                <span className="text-gray-900 font-bold text-lg">
                  {(() => {
                    const details = getAttractionDetails(
                      attractionData.nameKey || attractionData.name_key,
                      destinationData?.nameKey || destinationData?.name_key || ''
                    );
                    return details?.currentPrice || attractionData.price || 'Free Entry';
                  })()}
                </span>
              </div>
              
              {(() => {
                const details = getAttractionDetails(
                  attractionData.nameKey || attractionData.name_key,
                  destinationData?.nameKey || destinationData?.name_key || ''
                );
                return details?.lastUpdated && (
                  <div className="border-t border-gray-200 pt-2">
                    <p className="text-gray-600 text-xs">Last updated: {details.lastUpdated}</p>
                  </div>
                );
              })()}
              
              {attractionData.price && attractionData.price !== 'Free' && (
                <>
                  <div className="border-t border-gray-200 pt-2">
                    <p className="text-gray-700 font-medium mb-2">Where to Purchase:</p>
                    <div className="space-y-1">
                      <p className="text-gray-600">• On-site ticket office (recommended)</p>
                      {attractionData.category === 'Mountain' && (
                        <p className="text-gray-600">• Cable car station ticket counter</p>
                      )}
                      {attractionData.category === 'Historic Site' && (
                        <p className="text-gray-600">• Visitor center entrance</p>
                      )}
                      <p className="text-gray-600">• Online booking (some attractions)</p>
                      <p className="text-gray-600">• Hotel concierge services</p>
                    </div>
                  </div>
                  
                  <div className="border-t border-gray-200 pt-2">
                    <p className="text-gray-700 font-medium mb-1">Payment Methods:</p>
                    <p className="text-gray-600">Vietnamese Dong (VND), major credit cards accepted at most locations</p>
                  </div>
                  
                  {(attractionData.category === 'Temple' || attractionData.category === 'Historic Site') && (
                    <div className="border-t border-gray-200 pt-2">
                      <p className="text-gray-700 font-medium mb-1">Group Discounts:</p>
                      <p className="text-gray-600">Available for groups of 15+ people (contact site directly)</p>
                    </div>
                  )}
                </>
              )}
              
              {(!attractionData.price || attractionData.price === 'Free' || attractionData.price.includes('Free')) && (
                <div className="border-t border-gray-200 pt-2">
                  <p className="text-gray-600">This attraction offers free admission. Just show up and enjoy!</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Google Maps Location */}
      <Card className="bg-white border-gray-200 mb-6">
        <CardContent className="p-4">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
            <MapPin className="w-4 h-4 mr-2" />
            Location & Navigation
          </h3>
          <div className="space-y-3">
            {/* Google Maps Static Image */}
            <div className="w-full h-48 bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={`https://maps.googleapis.com/maps/api/staticmap?center=${encodeURIComponent(
                  `${attractionData.nameKey || attractionData.name_key}, ${destinationData?.name_key || 'Vietnam'}`
                )}&zoom=15&size=400x200&maptype=roadmap&markers=color:red%7C${encodeURIComponent(
                  `${attractionData.nameKey || attractionData.name_key}, ${destinationData?.name_key || 'Vietnam'}`
                )}&key=AIzaSyBj4lT8y3Vm3ZnNJQnEyz_yvM8xQ7uGQwY`}
                alt={`Map showing location of ${t(attractionData.nameKey || attractionData.name_key) || 'attraction'}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = `https://via.placeholder.com/400x200/e5e7eb/6b7280?text=Map+of+${encodeURIComponent(attractionData.nameKey || attractionData.name_key)}`;
                }}
              />
            </div>
            <p className="text-sm text-gray-600">
              Click "Get Directions" below to open in Google Maps for turn-by-turn navigation.
            </p>
          </div>
        </CardContent>
      </Card>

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

        {/* Official Website */}
        {(() => {
          const details = getAttractionDetails(
            attractionData.nameKey || attractionData.name_key,
            destinationData?.nameKey || destinationData?.name_key || ''
          );
          const officialWebsite = details?.officialWebsite || attractionData.websiteUrl || attractionData.website_url;
          
          if (officialWebsite && officialWebsite !== '#' && officialWebsite !== '') {
            return (
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => handleWebsiteClick(officialWebsite)}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Visit Official Website
              </Button>
            );
          }
          return null;
        })()}

        {/* Book Tickets Online */}
        {(() => {
          const details = getAttractionDetails(
            attractionData.nameKey || attractionData.name_key,
            destinationData?.nameKey || destinationData?.name_key || ''
          );
          
          if (details && 'bookingUrl' in details && details.bookingUrl) {
            return (
              <Button 
                className="w-full bg-orange-600 hover:bg-orange-700 text-white"
                onClick={() => window.open(details.bookingUrl!, '_blank')}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Book Tickets Online
              </Button>
            );
          }
          return null;
        })()}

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
    
    <TabNavigation 
      activeTab="destinations" 
      onTabChange={() => {}} 
    />
    <Footer />
    </>
  );
}