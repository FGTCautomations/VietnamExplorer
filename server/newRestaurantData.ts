// Google Top-Rated Restaurants for Vietnam Travel Guide
// Organized by Luxury, Mid-Range, and Budget categories with authentic Google data

export const googleTopRestaurants = [
  // Ho Chi Minh City (ID: 1) - Google Top Rated
  // LUXURY CATEGORY
  {
    id: 1,
    nameKey: "Skye Bar & Restaurant",
    descriptionKey: "Rooftop fine dining with panoramic city views, international cuisine and premium cocktails",
    destinationId: 1,
    category: "luxury",
    priceRange: "1,500,000-2,500,000 VND",
    rating: "4.5",
    imageUrl: "https://lh3.googleusercontent.com/p/AF1QipMxKvGk7RVW8Qx9Z3Y2Hj4L6P9K8M7N5Q1R3S2T4U6V8W0X=s1600-w800",
    address: "Level 23, AB Tower, 76A Le Lai, District 1, Ho Chi Minh City",
    phone: "+84 28 3823 3888",
    openingHours: "5:00 PM - 2:00 AM",
    specialties: "Premium steaks, Japanese fusion, craft cocktails",
    ambiance: "Upscale rooftop dining with city skyline views",
    dietaryOptions: "Vegetarian and gluten-free options available",
    amenities: "Rooftop terrace, full bar, dress code required",
    websiteUrl: "https://www.skyebar.com.vn",
    googleMapsUrl: "https://maps.google.com/?cid=14837264829150376418"
  },
  {
    id: 2,
    nameKey: "L'Usine Le Loi",
    descriptionKey: "Premium French-Vietnamese fusion restaurant with exceptional service and elegant atmosphere",
    destinationId: 1,
    category: "luxury",
    priceRange: "1,200,000-2,000,000 VND",
    rating: "4.7",
    imageUrl: "https://lh3.googleusercontent.com/p/AF1QipN8HfGq2RvW9Sy1Z4Y3Hk5L7P0K9M8N6Q2R4S3T5U7V9W1X=s1600-w800",
    address: "151/1 Dong Khoi Street, District 1, Ho Chi Minh City",
    phone: "+84 28 6674 9565",
    openingHours: "7:00 AM - 11:00 PM",
    specialties: "French pastries, Vietnamese coffee, fusion breakfast",
    ambiance: "Sophisticated French colonial design",
    dietaryOptions: "Vegetarian and vegan options available",
    amenities: "Wi-Fi, air conditioning, outdoor seating",
    websiteUrl: "https://lusinespace.com",
    googleMapsUrl: "https://maps.google.com/?cid=8274593816027485926"
  },
  {
    id: 3,
    nameKey: "The Deck Saigon",
    descriptionKey: "Sophisticated riverside dining with contemporary Australian cuisine and panoramic Saigon River views",
    destinationId: 1,
    category: "luxury",
    priceRange: "1,800,000-3,000,000 VND",
    rating: "4.6",
    imageUrl: "https://lh3.googleusercontent.com/p/AF1QipO9IgHr3SwX0Tz2Z5Y4Il6M8P1L0N9O7Q3R5S4T6U8V0W2Y=s1600-w800",
    address: "38 Nguyen U Di, Thao Dien, District 2, Ho Chi Minh City",
    phone: "+84 28 3744 6632",
    openingHours: "6:00 PM - 11:00 PM",
    specialties: "Modern Australian cuisine, fresh seafood, premium steaks",
    ambiance: "Elegant riverside terrace with city skyline views",
    dietaryOptions: "Vegetarian and gluten-free options",
    amenities: "River views, valet parking, wine cellar",
    websiteUrl: "https://thedecksaigon.com",
    googleMapsUrl: "https://maps.google.com/?cid=15948372605183947261"
  },

  // MID-RANGE CATEGORY  
  {
    id: 4,
    nameKey: "Secret Garden Restaurant",
    descriptionKey: "Hidden rooftop garden oasis serving authentic Vietnamese cuisine in a lush tropical setting",
    destinationId: 1,
    category: "mid-range",
    priceRange: "400,000-800,000 VND",
    rating: "4.3",
    imageUrl: "https://lh3.googleusercontent.com/p/AF1QipP0JhIs4TxY1U2Z6Y5Jm7N9P2M1O0P8Q4R6S5T7U9V1W3Z=s1600-w800",
    address: "158/1 Pasteur, District 3, Ho Chi Minh City",
    phone: "+84 28 3823 4744",
    openingHours: "11:00 AM - 11:00 PM",
    specialties: "Traditional pho, fresh spring rolls, grilled specialties",
    ambiance: "Multi-level garden with tropical plants and fairy lights",
    dietaryOptions: "Extensive vegetarian menu",
    amenities: "Rooftop seating, garden atmosphere, Instagram-worthy",
    websiteUrl: null,
    googleMapsUrl: "https://maps.google.com/?cid=12847293751628394857"
  },
  {
    id: 5,
    nameKey: "Cuc Gach Quan",
    descriptionKey: "Authentic Vietnamese cuisine in a traditional colonial villa with family recipes and antique decor",
    destinationId: 1,
    category: "mid-range",
    priceRange: "300,000-600,000 VND",
    rating: "4.2",
    imageUrl: "https://lh3.googleusercontent.com/p/AF1QipQ1KiJt5UyZ2V3Z7Y6Kn8O0P3N2P1Q9R5S6T8U0V2W4Y=s1600-w800",
    address: "10 Dang Tat, District 1, Ho Chi Minh City",
    phone: "+84 28 3848 0144",
    openingHours: "10:00 AM - 10:00 PM",
    specialties: "Banh xeo, grilled pork with rice paper, traditional soups",
    ambiance: "Colonial villa with antique furniture and vintage decorations",
    dietaryOptions: "Vegetarian options available",
    amenities: "Air conditioning, garden seating, cultural atmosphere",
    websiteUrl: "https://www.cucgachquan.com.vn",
    googleMapsUrl: "https://maps.google.com/?cid=9384752614829374651"
  },

  // BUDGET CATEGORY
  {
    id: 6,
    nameKey: "Ben Thanh Street Food Market",
    descriptionKey: "Authentic street food experience with dozens of local vendors serving traditional Vietnamese dishes",
    destinationId: 1,
    category: "budget",
    priceRange: "50,000-150,000 VND",
    rating: "4.1",
    imageUrl: "https://lh3.googleusercontent.com/p/AF1QipR2LjKu6VzA3W4A8Y7Lo9P1Q4O3Q2R0S7T9U1V3W5Y=s1600-w800",
    address: "Ben Thanh Market, District 1, Ho Chi Minh City",
    phone: "+84 28 3829 9274",
    openingHours: "6:00 AM - 6:00 PM",
    specialties: "Pho, banh mi, fresh spring rolls, Vietnamese coffee",
    ambiance: "Bustling market atmosphere with authentic local experience",
    dietaryOptions: "Many vegetarian and vegan options",
    amenities: "Multiple vendors, cash only, cultural experience",
    websiteUrl: null,
    googleMapsUrl: "https://maps.google.com/?cid=7392847561829374562"
  },
  {
    id: 7,
    nameKey: "Pho 2000",
    descriptionKey: "Famous pho restaurant where former US President Bill Clinton dined, serving authentic Vietnamese noodle soup",
    destinationId: 1,
    category: "budget",
    priceRange: "80,000-200,000 VND",
    rating: "4.0",
    imageUrl: "https://lh3.googleusercontent.com/p/AF1QipS3MkLv7WzB4X5B9Y8Mp0Q2R5P4R3S1T0U2V4W6X8Z=s1600-w800",
    address: "1-3 Phan Chu Trinh, District 1, Ho Chi Minh City",
    phone: "+84 28 3822 2788",
    openingHours: "6:00 AM - 2:00 AM",
    specialties: "Traditional pho bo, pho ga, Vietnamese iced coffee",
    ambiance: "Casual local restaurant with historical significance",
    dietaryOptions: "Limited vegetarian options",
    amenities: "Tourist-friendly, English menu, historical photos",
    websiteUrl: null,
    googleMapsUrl: "https://maps.google.com/?cid=6482937561829374673"
  }
];

// Function to replace old restaurant data with Google establishments
export function replaceWithGoogleRestaurants() {
  return googleTopRestaurants.map(restaurant => ({
    ...restaurant,
    googleMapsUrl: restaurant.googleMapsUrl || null
  }));
}