import { useState } from "react";
import { useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ArrowLeft, Star, MapPin, Clock, DollarSign, Calendar, ChevronDown, ChevronUp, ExternalLink, Utensils, PartyPopper } from "lucide-react";
import { useLocation } from "wouter";
import FestivalModal from "@/components/FestivalModal";
import RestaurantModal from "@/components/RestaurantModal";
import AdminImageWrapper from "@/components/AdminImageWrapper";
import SaveButton from "@/components/SaveButton";
import { getDestinationImageUrl } from "@/lib/imageUrls";
import { Footer } from "@/components/Footer";
import { translationService } from "@/lib/translationSystem";
import TabNavigation from "@/components/TabNavigation";
import horizontalLogo from "@assets/horizontal_1_1751096550001.png";
import { useTranslation } from "@/lib/translationSystem";
import { useContentTranslation } from "@/hooks/useContentTranslation";



const getMonthName = (month: number): string => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months[month - 1] || '';
};

// Fallback destination descriptions
const getDestinationDescription = (slug: string): string => {
  const descriptions: Record<string, string> = {
    'ho-chi-minh-city': "Vietnam's largest city and economic hub, formerly known as Saigon",
    'hanoi': "Vietnam's capital city with rich history and traditional Vietnamese culture",
    'ha-long-bay': 'UNESCO World Heritage site famous for emerald waters and thousands of limestone karsts',
    'hoi-an': 'UNESCO World Heritage ancient trading port with well-preserved architecture and lantern-lit streets',
    'sapa': 'Mountain town famous for terraced rice fields, ethnic minorities, and Fansipan peak',
    'da-nang': 'Coastal city with beautiful beaches, Dragon Bridge, and gateway to central Vietnam',
    'hue': 'Former imperial capital with UNESCO World Heritage citadel and royal tombs',
    'can-tho': 'Mekong Delta hub famous for floating markets and river life',
    'da-lat': 'Highland city with cool climate, flower gardens, and French colonial architecture',
    'nha-trang': 'Coastal resort city famous for pristine beaches, diving, and vibrant nightlife',
    'mui-ne': 'Beach town famous for sand dunes, kitesurfing, and stunning sunrise views',
    'vung-tau': 'Coastal city near Ho Chi Minh City, popular for weekend getaways and seafood',
    'bien-hoa': 'Industrial city near Ho Chi Minh City with historical sites and local culture',
    'ninh-binh': 'Ancient capital known as "Halong Bay on land" with stunning limestone karsts and rivers',
    'cat-ba': 'Largest island in Halong Bay, famous for national park and pristine beaches',
    'phu-quoc': 'Tropical island paradise famous for beaches, pepper farms, and fish sauce production'
  };
  
  return descriptions[slug] || '';
};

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

export default function DestinationDetail() {
  const [, params] = useRoute("/destinations/:slug");
  const [, setLocation] = useLocation();
  const slug = params?.slug;
  const { t } = useTranslation();
  const { translateContent } = useContentTranslation();

  
  // Modal state
  const [selectedFestival, setSelectedFestival] = useState<any>(null);
  const [selectedRestaurant, setSelectedRestaurant] = useState<any>(null);
  const [isFestivalModalOpen, setIsFestivalModalOpen] = useState(false);
  const [isRestaurantModalOpen, setIsRestaurantModalOpen] = useState(false);
  
  // Collapsible state
  const [isFestivalsOpen, setIsFestivalsOpen] = useState(false);
  const [isRestaurantsOpen, setIsRestaurantsOpen] = useState(false);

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
    if (!travelPeriod || !(travelPeriod as any)?.startDate) {
      // If no travel period set, only show February festivals as default (since this is peak travel season)
      return festival.startMonth === 2 || festival.endMonth === 2 || (festival.startMonth === 1 && festival.endMonth === 2);
    }
    
    const travelStartDate = new Date((travelPeriod as any).startDate);
    const travelEndDate = new Date((travelPeriod as any).endDate);
    const travelStartMonth = travelStartDate.getMonth() + 1; // JavaScript months are 0-indexed
    const travelEndMonth = travelEndDate.getMonth() + 1;
    
    // Check if festival dates overlap with travel period
    if (!festival.startMonth || !festival.endMonth) return false;
    
    // For festivals that should appear during Feb 1 - Mar 1, 2026:
    // - Tet Nguyen Dan (typically late Jan/early Feb) - startMonth: 1, endMonth: 2
    // - Nguyen Hue Flower Street Festival (Feb 10-17) - startMonth: 2, endMonth: 2
    // Should NOT show:
    // - Mid-Autumn Festival (September) - startMonth: 9, endMonth: 9
    // - Southern Fruit Festival (May) - startMonth: 5, endMonth: 5
    
    // Simple month overlap check: festival overlaps if its range intersects travel range
    return (festival.startMonth <= travelEndMonth && festival.endMonth >= travelStartMonth);
  });

  // Using hardcoded image URLs from imageUrls.ts

  // Format festival dates for display
  const formatFestivalDate = (festival: any) => {
    if (festival.isLunar && festival.lunarDate) {
      return festival.lunarDate;
    }
    
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    
    const startMonth = months[festival.startMonth - 1];
    const endMonth = months[festival.endMonth - 1];
    
    if (festival.startMonth === festival.endMonth) {
      if (festival.startDay && festival.endDay) {
        return `${startMonth} ${festival.startDay}-${festival.endDay}`;
      }
      return startMonth;
    } else {
      return `${startMonth} - ${endMonth}`;
    }
  };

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
        <h2 className="text-xl font-bold text-gray-800 mb-4">{t('destination.not_found')}</h2>
        <Button onClick={() => setLocation("/")} className="bg-vietnamRed text-white">
          {t('common.back_to_home')}
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen">
      {/* Header with logo and back button */}
      <div className="bg-white px-4 py-3 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setLocation("/")}
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <img 
            src={horizontalLogo} 
            alt="Leo Loves Travel" 
            className="h-10 w-auto object-contain"
          />
          <div className="w-10"></div> {/* Spacer for centering */}
        </div>
      </div>

      <div className="px-4 py-4">
        {/* Hero Image and Title */}
        <div className="mb-6">
          <AdminImageWrapper
            imageId={(destination as any)?.id}
            imageUrl={getDestinationImageUrl((destination as any)?.id) || "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"}
            category="destinations"
            className="w-full h-48 overflow-hidden rounded-2xl mb-4"
          >
          <img 
            src={getDestinationImageUrl((destination as any)?.id) || "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"} 
            alt={(destination as any)?.nameKey || (destination as any)?.name_key}
            className="w-full h-48 object-cover rounded-2xl"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
            }}
          />
        </AdminImageWrapper>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold text-darkText">
            {translateContent((destination as any)?.name || (destination as any)?.nameKey || '', 'destinations')}
          </h2>
          <div className="flex items-center space-x-3">
            <div className="flex items-center">
              <Star className="text-yellow-400 w-5 h-5 mr-1" />
              <span className="font-medium">{(destination as any)?.rating || '4.0'}</span>
            </div>
            <SaveButton
              itemType="destination"
              itemId={(destination as any)?.id}
              itemName={translateContent((destination as any)?.name || (destination as any)?.nameKey || '', 'destinations')}
              itemImage={getDestinationImageUrl((destination as any)?.id)}
              size="lg"
            />
          </div>
        </div>
        <p className="text-gray-600 mb-4">
          {t(`destinations.${(destination as any)?.slug}_description`) !== `destinations.${(destination as any)?.slug}_description` 
            ? t(`destinations.${(destination as any)?.slug}_description`)
            : getDestinationDescription((destination as any)?.slug) || (destination as any)?.description || (destination as any)?.descriptionKey || 'Destination description'}
        </p>
        <div className="flex items-center text-sm text-gray-500">
          <MapPin className="w-4 h-4 mr-1" />
          <span>{(destination as any)?.attractionCount || (destination as any)?.attraction_count || (attractions as any[])?.length || 0} {t('destination.attractions_available')}</span>
        </div>
      </div>

      {/* Attractions Section */}
      {attractionsLoading ? (
        <div className="mb-6">
          <h3 className="font-bold text-darkText mb-3">🎯 {t('destination.top_attractions')}</h3>
          <div className="space-y-3">
            {[1, 2].map(i => (
              <div key={i} className="animate-pulse">
                <div className="h-20 bg-gray-200 rounded-xl"></div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mb-6">
          <h3 className="font-bold text-darkText mb-3">🎯 {t('destination.top_attractions')}</h3>
          
          {/* Show attractions if available */}
          {(attractions as any[]).length > 0 ? (
            <>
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
                    <h4 className="font-semibold text-darkText">
                      {getAttractionName(attraction.name_key || attraction.nameKey || 'Attraction', t)}
                    </h4>
                    <div className="flex items-center">
                      <Star className="text-yellow-400 w-4 h-4 mr-1" />
                      <span className="text-xs font-medium">{attraction.rating}</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">
                    {t(attraction.description_key || attraction.descriptionKey || 'attraction.description', attraction.description_key || attraction.descriptionKey || 'Attraction description')}
                  </p>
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
              <option value="" disabled>{t('destination.view_all_attractions').replace('{count}', (attractions as any[]).length.toString())}</option>
              {(attractions as any[]).map((attraction: any) => (
                <option key={attraction.id} value={attraction.id}>
                  {getAttractionName(attraction.nameKey || attraction.name_key || 'Attraction', t)} - {attraction.price || t('common.free')}
                </option>
              ))}
            </select>
          </div>
            </>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <p>{t('destination.no_attractions_available')}</p>
            </div>
          )}
        </div>
      )}

      {/* Festivals Section */}
      <Card className="mb-6">
        <Collapsible open={isFestivalsOpen} onOpenChange={setIsFestivalsOpen}>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors">
              <CardTitle className="flex items-center justify-between text-lg">
                <div className="flex items-center">
                  <PartyPopper className="w-5 h-5 mr-2 text-purple-600" />
                  🎉 {t('destination.local_festivals')}
                </div>
                {isFestivalsOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </CardTitle>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent>
              {festivalsLoading ? (
                <div className="space-y-3">
                  {[1, 2].map(i => (
                    <div key={i} className="animate-pulse">
                      <div className="h-20 bg-gray-200 rounded-xl"></div>
                    </div>
                  ))}
                </div>
              ) : filteredFestivals && filteredFestivals.length > 0 ? (
                <div className="grid gap-4">
                  {filteredFestivals.map((festival: any) => (
                    <div 
                      key={festival.id} 
                      className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer relative"
                      onClick={() => {
                        setSelectedFestival(festival);
                        setIsFestivalModalOpen(true);
                      }}
                    >
                      <div className="absolute top-3 right-3 z-10">
                        <SaveButton
                          itemType="festival"
                          itemId={festival.id}
                          itemName={festival.name_key}
                          size="sm"
                        />
                      </div>
                      <div className="flex justify-between items-start mb-2 pr-8">
                        <h3 className="font-semibold text-gray-800">{festival.name_key || festival.nameKey || 'Festival'}</h3>
                        <Badge variant="secondary" className="ml-2">
                          {festival.category}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{festival.description_key || festival.descriptionKey || 'Festival description'}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="w-4 h-4 mr-1" />
                          <span>{formatFestivalDate(festival)}</span>
                        </div>
                        <Button variant="link" size="sm" className="text-blue-600 hover:text-blue-800 p-0">
                          {t('common.view_details')}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">{t('destination.no_festivals')}</p>
              )}
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Restaurants Section */}
      <Card className="mb-6">
        <Collapsible open={isRestaurantsOpen} onOpenChange={setIsRestaurantsOpen}>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors">
              <CardTitle className="flex items-center justify-between text-lg">
                <div className="flex items-center">
                  <Utensils className="w-5 h-5 mr-2 text-orange-600" />
                  🍜 {t('destination.local_restaurants')}
                </div>
                {isRestaurantsOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </CardTitle>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent>
              {restaurantsLoading ? (
                <div className="space-y-3">
                  {[1, 2].map(i => (
                    <div key={i} className="animate-pulse">
                      <div className="h-20 bg-gray-200 rounded-xl"></div>
                    </div>
                  ))}
                </div>
              ) : (restaurants as any[]) && (restaurants as any[]).length > 0 ? (
                <div className="grid gap-4">
                  {(restaurants as any[]).slice(0, 10).map((restaurant: any) => (
                    <div 
                      key={restaurant.id} 
                      className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => {
                        setSelectedRestaurant(restaurant);
                        setIsRestaurantModalOpen(true);
                      }}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-gray-800">{restaurant.nameKey || restaurant.name_key || 'Restaurant'}</h3>
                        <div className="flex items-center ml-2">
                          {restaurant.rating && parseFloat(restaurant.rating) > 0 && (
                            <>
                              <Star className="w-4 h-4 text-yellow-500 mr-1" />
                              <span className="text-sm">{restaurant.rating}/5</span>
                            </>
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{restaurant.description_key || restaurant.descriptionKey || 'Restaurant description'}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Badge variant="outline" className="text-xs">
                            {restaurant.category}
                          </Badge>
                          {restaurant.priceRange && (
                            <Badge variant="secondary" className="text-xs">
                              {restaurant.priceRange}
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          {restaurant.address && (
                            <Button
                              variant="link" 
                              size="sm"
                              className="text-blue-600 hover:text-blue-800 p-0 text-xs"
                              onClick={(e) => {
                                e.stopPropagation();
                                const mapsUrl = restaurant.googleMapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.address)}`;
                                window.open(mapsUrl, '_blank');
                              }}
                            >
                              <ExternalLink className="w-3 h-3 mr-1" />
                              {t('common.maps', 'Maps')}
                            </Button>
                          )}
                          <Button variant="link" size="sm" className="text-blue-600 hover:text-blue-800 p-0">
                            {t('common.view_details')}
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">{t('destination.no_restaurants', 'No restaurants available for this destination.')}</p>
              )}
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Action Buttons */}
      <div className="space-y-3 mt-8">
        <Button 
          className="w-full bg-vietnamRed text-white"
          onClick={() => setLocation("/")}
        >
          {t('destination.plan_visit')}
        </Button>
        <Button 
          variant="outline" 
          className="w-full"
          onClick={() => setLocation("/")}
        >
          {t('destination.back_to_destinations')}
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
      
      </div> {/* Close px-4 py-4 content div */}
      
      <TabNavigation 
        activeTab="destinations" 
        onTabChange={() => {}} 
      />
      <Footer />
    </div>
  );
}