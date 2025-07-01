interface GooglePlacePhoto {
  photo_reference: string;
  height: number;
  width: number;
}

interface GooglePlace {
  place_id: string;
  name: string;
  rating: number;
  user_ratings_total: number;
  vicinity: string;
  formatted_address: string;
  photos?: GooglePlacePhoto[];
  types: string[];
  price_level?: number;
  website?: string;
  url: string;
  opening_hours?: {
    open_now: boolean;
    weekday_text: string[];
  };
  business_status?: string;
}

interface GooglePlaceDetails {
  place_id: string;
  name: string;
  formatted_address: string;
  website?: string;
  url: string;
  opening_hours?: {
    open_now: boolean;
    weekday_text: string[];
  };
  formatted_phone_number?: string;
  international_phone_number?: string;
  rating: number;
  user_ratings_total: number;
  price_level?: number;
  business_status?: string;
  types: string[];
  photos?: GooglePlacePhoto[];
  ticket_pricing?: {
    adult_price?: string;
    student_price?: string;
    child_price?: string;
    general_admission?: string;
  };
}

interface GooglePlacesResponse {
  results: GooglePlace[];
  status: string;
  next_page_token?: string;
}

class GooglePlacesService {
  private apiKey: string;
  private baseUrl = 'https://maps.googleapis.com/maps/api/place';

  constructor() {
    this.apiKey = process.env.GOOGLE_PLACES_API_KEY || '';
    if (!this.apiKey) {
      console.warn('Google Places API key not found');
    }
  }

  async searchRestaurants(city: string, latitude?: number, longitude?: number): Promise<GooglePlace[]> {
    if (!this.apiKey) {
      console.log('No Google Places API key, skipping restaurant search');
      return [];
    }

    try {
      let query = `restaurants in ${city}, Vietnam`;
      let url = `${this.baseUrl}/textsearch/json?query=${encodeURIComponent(query)}&key=${this.apiKey}`;

      // Use location bias if coordinates are provided
      if (latitude && longitude) {
        url += `&location=${latitude},${longitude}&radius=10000`;
      }

      const response = await fetch(url);
      const data: GooglePlacesResponse = await response.json();

      if (data.status !== 'OK') {
        console.error('Google Places API error:', data.status);
        return [];
      }

      // Filter for restaurants only and get top rated ones
      return data.results
        .filter(place => 
          place.rating >= 4.0 && 
          place.user_ratings_total >= 50 &&
          place.types.some(type => 
            ['restaurant', 'food', 'meal_takeaway', 'meal_delivery'].includes(type)
          )
        )
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 10);

    } catch (error) {
      console.error('Error fetching Google Places data:', error);
      return [];
    }
  }

  async getPlaceDetails(placeId: string): Promise<GooglePlaceDetails | null> {
    if (!this.apiKey) return null;

    try {
      const fields = 'place_id,name,formatted_address,website,url,opening_hours,formatted_phone_number,international_phone_number,rating,user_ratings_total,price_level,business_status,types,editorial_summary,reviews';
      const url = `${this.baseUrl}/details/json?place_id=${placeId}&fields=${fields}&key=${this.apiKey}`;
      const response = await fetch(url);
      const data = await response.json();

      if (data.status === 'OK') {
        const place = data.result;
        
        // Try to extract ticket pricing from reviews and editorial summary
        const ticketPricing = this.extractTicketPricing(place);
        
        return {
          ...place,
          ticket_pricing: ticketPricing
        };
      }
      return null;
    } catch (error) {
      console.error('Error fetching place details:', error);
      return null;
    }
  }

  private extractTicketPricing(place: any): { adult_price?: string; student_price?: string; child_price?: string; general_admission?: string; } | undefined {
    try {
      const pricePatterns = [
        /ticket[s]?\s*:?\s*(\d+[,.]?\d*)\s*(vnd|dong|₫)/gi,
        /admission[s]?\s*:?\s*(\d+[,.]?\d*)\s*(vnd|dong|₫)/gi,
        /entry[s]?\s*:?\s*(\d+[,.]?\d*)\s*(vnd|dong|₫)/gi,
        /adult[s]?\s*:?\s*(\d+[,.]?\d*)\s*(vnd|dong|₫)/gi,
        /student[s]?\s*:?\s*(\d+[,.]?\d*)\s*(vnd|dong|₫)/gi,
        /child[ren]*\s*:?\s*(\d+[,.]?\d*)\s*(vnd|dong|₫)/gi
      ];

      let extractedPricing: any = {};
      
      // Check editorial summary
      if (place.editorial_summary?.overview) {
        const text = place.editorial_summary.overview;
        
        pricePatterns.forEach(pattern => {
          const matches = [...text.matchAll(pattern)];
          matches.forEach(match => {
            const price = `${match[1].replace(',', '.')} ${match[2].toUpperCase()}`;
            
            if (pattern.source.includes('adult')) {
              extractedPricing.adult_price = price;
            } else if (pattern.source.includes('student')) {
              extractedPricing.student_price = price;
            } else if (pattern.source.includes('child')) {
              extractedPricing.child_price = price;
            } else {
              extractedPricing.general_admission = price;
            }
          });
        });
      }

      // Check recent reviews for pricing mentions
      if (place.reviews && place.reviews.length > 0) {
        const recentReviews = place.reviews.slice(0, 5); // Check first 5 reviews
        
        recentReviews.forEach((review: any) => {
          if (review.text) {
            pricePatterns.forEach(pattern => {
              const matches = [...review.text.matchAll(pattern)];
              matches.forEach(match => {
                const price = `${match[1].replace(',', '.')} ${match[2].toUpperCase()}`;
                
                if (pattern.source.includes('adult') && !extractedPricing.adult_price) {
                  extractedPricing.adult_price = price;
                } else if (pattern.source.includes('student') && !extractedPricing.student_price) {
                  extractedPricing.student_price = price;
                } else if (pattern.source.includes('child') && !extractedPricing.child_price) {
                  extractedPricing.child_price = price;
                } else if (!extractedPricing.general_admission) {
                  extractedPricing.general_admission = price;
                }
              });
            });
          }
        });
      }

      return Object.keys(extractedPricing).length > 0 ? extractedPricing : undefined;
    } catch (error) {
      console.error('Error extracting ticket pricing:', error);
      return undefined;
    }
  }

  async searchAttractions(attractionName: string, city: string): Promise<GooglePlaceDetails | null> {
    if (!this.apiKey) {
      console.log('No Google Places API key, skipping attraction search');
      return null;
    }

    try {
      // Search for the specific attraction with location context
      const query = `${attractionName} ${city} Vietnam tourist attraction`;
      const searchUrl = `${this.baseUrl}/textsearch/json?query=${encodeURIComponent(query)}&key=${this.apiKey}`;
      
      const response = await fetch(searchUrl);
      const data: GooglePlacesResponse = await response.json();

      if (data.status === 'OK' && data.results.length > 0) {
        // Get the first (most relevant) result and fetch detailed information
        const place = data.results[0];
        const details = await this.getPlaceDetails(place.place_id);
        
        if (details) {
          console.log(`Found Google Places data for ${attractionName}: ${details.website ? 'has website' : 'no website'}, ${details.opening_hours ? 'has hours' : 'no hours'}`);
        }
        
        return details;
      }
      
      console.log(`No Google Places results found for ${attractionName} in ${city}`);
      return null;
    } catch (error) {
      console.error('Error searching for attraction:', error);
      return null;
    }
  }

  getPhotoUrl(photoReference: string, maxWidth: number = 400): string {
    if (!this.apiKey) return '';
    return `${this.baseUrl}/photo?maxwidth=${maxWidth}&photoreference=${photoReference}&key=${this.apiKey}`;
  }

  async enhanceAttractionWithGoogleData(attraction: any): Promise<any> {
    try {
      const googleData = await this.searchAttractions(attraction.nameKey, attraction.destinationName || "Vietnam");
      
      if (googleData) {
        const photoUrl = googleData.photos && googleData.photos[0] 
          ? this.getPhotoUrl(googleData.photos[0].photo_reference, 800)
          : attraction.imageUrl;

        return {
          ...attraction,
          googlePlaces: {
            placeId: googleData.place_id,
            rating: googleData.rating,
            userRatingsTotal: googleData.user_ratings_total,
            phoneNumber: googleData.formatted_phone_number || googleData.international_phone_number,
            website: googleData.website,
            openingHours: googleData.opening_hours?.weekday_text,
            googleUrl: googleData.url,
            isOpenNow: googleData.opening_hours?.open_now,
            businessStatus: googleData.business_status,
            photos: googleData.photos ? googleData.photos.slice(0, 3).map(photo => this.getPhotoUrl(photo.photo_reference, 800)) : [],
            lastUpdated: new Date().toISOString(),
            ticketPricing: googleData.ticket_pricing
          },
          imageUrl: photoUrl // Use authentic Google photo as main image
        };
      }
      
      return attraction;
    } catch (error) {
      console.error('Error enhancing attraction with Google data:', error);
      return attraction;
    }
  }

  async searchNearbyAttractions(latitude: number, longitude: number, radius: number = 5000): Promise<GooglePlace[]> {
    if (!this.apiKey) return [];
    
    try {
      const response = await fetch(
        `${this.baseUrl}/nearbysearch/json?location=${latitude},${longitude}&radius=${radius}&type=tourist_attraction&key=${this.apiKey}`
      );
      
      if (!response.ok) {
        throw new Error(`Google Places API error: ${response.status}`);
      }
      
      const data: GooglePlacesResponse = await response.json();
      return data.results || [];
    } catch (error) {
      console.error('Error searching nearby attractions:', error);
      return [];
    }
  }

  convertToAttraction(place: GooglePlace, destinationId: number, index: number): any {
    const photoUrl = place.photos && place.photos[0] 
      ? this.getPhotoUrl(place.photos[0].photo_reference, 800)
      : '';

    return {
      id: 1000 + index, // Use high IDs to avoid conflicts
      nameKey: place.name,
      descriptionKey: `Authentic ${place.types?.join(', ') || 'attraction'} in Vietnam`,
      destinationId,
      category: this.determineAttractionCategory(place.types || []),
      rating: place.rating?.toString() || "4.0",
      imageUrl: photoUrl,
      googlePlaceId: place.place_id,
      googleMapsUrl: place.url,
      googleRating: place.rating,
      googleReviewCount: place.user_ratings_total,
      businessStatus: place.business_status,
      isOpenNow: place.opening_hours?.open_now,
      priceLevel: place.price_level,
      vicinity: place.vicinity,
      types: place.types,
      createdAt: new Date(),
      sourceType: 'google_places'
    };
  }

  private determineAttractionCategory(types: string[]): string {
    const categoryMap: { [key: string]: string } = {
      'museum': 'Museum',
      'place_of_worship': 'Temple',
      'tourist_attraction': 'Attraction',
      'park': 'Park',
      'amusement_park': 'Theme Park',
      'zoo': 'Zoo',
      'aquarium': 'Aquarium',
      'art_gallery': 'Gallery',
      'natural_feature': 'Natural',
      'point_of_interest': 'POI'
    };

    for (const type of types) {
      if (categoryMap[type]) {
        return categoryMap[type];
      }
    }
    return 'Attraction';
  }

  // Convert Google Place to our restaurant format
  convertToRestaurant(place: GooglePlace, destinationId: number, index: number): any {
    const priceRange = place.price_level ? '$'.repeat(place.price_level) : '$$';
    const imageUrl = place.photos && place.photos[0] 
      ? this.getPhotoUrl(place.photos[0].photo_reference)
      : '';

    return {
      id: 1000 + index, // High ID to avoid conflicts
      nameKey: place.name,
      descriptionKey: `Authentic ${place.name} in ${place.vicinity || 'Vietnam'}. Rated ${place.rating}/5 by ${place.user_ratings_total} Google users.`,
      destinationId,
      category: 'Vietnamese',
      priceRange,
      rating: place.rating.toString(),
      imageUrl,
      address: place.formatted_address || place.vicinity,
      phone: '',
      hours: '',
      specialties: 'Vietnamese cuisine',
      ambiance: 'Local restaurant',
      dietaryOptions: 'Traditional Vietnamese',
      amenities: 'Dine-in',
      googleMapsUrl: place.url || `https://www.google.com/maps/place/?q=place_id:${place.place_id}`,
      website: place.website || null,
      websiteUrl: place.website || null,
      createdAt: null,
      averageMealDuration: null,
      reservationRequired: null,
      wifiAvailable: null,
      parkingAvailable: null,
      acceptsCreditCards: null
    };
  }
}

export const googlePlacesService = new GooglePlacesService();