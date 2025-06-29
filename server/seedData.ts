import { storage } from './storage.js';

// Authentic Vietnamese restaurant data for content management
export const vietnameseRestaurants = [
  {
    nameKey: "Pho 2000",
    category: "Vietnamese",
    destinationId: 1, // Ho Chi Minh City
    rating: "4.2",
    priceRange: "30,000 - 80,000 VND",
    address: "1-3 Phan Chu Trinh, Ben Nghe, District 1, Ho Chi Minh City",
    phone: "+84 28 3822 2788",
    descriptionKey: "Famous pho restaurant frequented by President Bill Clinton in 2000",
    specialties: "Pho Bo, Pho Ga, Vietnamese Coffee",
    ambiance: "Traditional street-side pho shop with historical significance"
  },
  {
    nameKey: "Quan An Ngon",
    category: "Vietnamese",
    destinationId: 1, // Ho Chi Minh City
    rating: "4.3",
    priceRange: "50,000 - 150,000 VND",
    address: "138 Nam Ky Khoi Nghia, District 3, Ho Chi Minh City",
    phone: "+84 28 3933 7200",
    descriptionKey: "Multi-cuisine Vietnamese restaurant with street food in elegant setting",
    specialties: "Banh Mi, Bun Bo Hue, Fresh Spring Rolls",
    ambiance: "Upscale restaurant recreating Vietnamese street food experience"
  },
  {
    nameKey: "Bun Cha Hanoi",
    category: "Vietnamese",
    destinationId: 2, // Hanoi
    rating: "4.4",
    priceRange: "40,000 - 90,000 VND",
    address: "67 Hang Quat, Hoan Kiem, Hanoi",
    phone: "+84 24 3828 9506",
    descriptionKey: "Authentic Hanoi-style bun cha grilled pork with noodles",
    specialties: "Bun Cha, Nem Ran, Vietnamese Herbs",
    ambiance: "Traditional Hanoi street food stall atmosphere"
  },
  {
    nameKey: "Green Dragon Water Puppet Theatre Restaurant",
    category: "Vietnamese",
    destinationId: 2, // Hanoi
    rating: "4.1",
    priceRange: "200,000 - 400,000 VND",
    address: "57B Dinh Tien Hoang, Hoan Kiem, Hanoi",
    phone: "+84 24 3824 9494",
    descriptionKey: "Fine dining with traditional water puppet shows",
    specialties: "Imperial Vietnamese Cuisine, Set Menus",
    ambiance: "Cultural dining experience with traditional performances"
  },
  {
    nameKey: "Cao Lau Thanh",
    category: "Vietnamese",
    destinationId: 4, // Hoi An
    rating: "4.5",
    priceRange: "25,000 - 60,000 VND",
    address: "26 Thai Phien, Hoi An Ancient Town",
    phone: "+84 235 3861 366",
    descriptionKey: "Authentic Hoi An cao lau noodles made with local well water",
    specialties: "Cao Lau, White Rose Dumplings, Hoi An Specialties",
    ambiance: "Family-run restaurant in ancient town setting"
  }
];

// Authentic Vietnamese attractions data
export const vietnameseAttractions = [
  {
    nameKey: "Jade Emperor Pagoda",
    category: "Temple",
    destinationId: 1, // Ho Chi Minh City
    descriptionKey: "Ancient Taoist temple filled with statues and incense smoke",
    ticketPrice: "Free",
    openingHours: "Daily 6:00 AM - 6:00 PM",
    address: "73 Mai Thi Luu, District 1, Ho Chi Minh City",
    culturalSignificance: "Built in 1909, dedicated to Jade Emperor supreme Taoist god"
  },
  {
    nameKey: "Cu Chi Tunnels",
    category: "Historical",
    destinationId: 1, // Ho Chi Minh City
    descriptionKey: "Underground tunnel network used during Vietnam War",
    ticketPrice: "110,000 VND",
    openingHours: "Daily 7:00 AM - 5:00 PM",
    address: "Phu Hiep Commune, Cu Chi District, Ho Chi Minh City",
    culturalSignificance: "Historic wartime tunnels showcasing Vietnamese resilience"
  },
  {
    nameKey: "Temple of Literature",
    category: "Temple",
    destinationId: 2, // Hanoi
    descriptionKey: "Vietnam's first university, dedicated to Confucius and literature",
    ticketPrice: "30,000 VND",
    openingHours: "Daily 8:00 AM - 5:00 PM",
    address: "58 Quoc Tu Giam, Dong Da, Hanoi",
    culturalSignificance: "Built in 1070, symbol of education and Confucian values"
  },
  {
    nameKey: "One Pillar Pagoda",
    category: "Temple",
    destinationId: 2, // Hanoi
    descriptionKey: "Historic Buddhist temple built to resemble lotus blossom",
    ticketPrice: "Free",
    openingHours: "Daily 8:00 AM - 5:00 PM",
    address: "Chua Mot Cot, Ba Dinh, Hanoi",
    culturalSignificance: "Built in 1049 by Emperor Ly Thai To, architectural icon"
  },
  {
    nameKey: "Japanese Covered Bridge",
    category: "Historical",
    destinationId: 4, // Hoi An
    descriptionKey: "400-year-old bridge connecting Japanese and Chinese quarters",
    ticketPrice: "120,000 VND (Old Town ticket)",
    openingHours: "Daily 24 hours",
    address: "Chua Cau, Hoi An Ancient Town",
    culturalSignificance: "Symbol of Hoi An, built by Japanese merchants in 1593"
  }
];

// Authentic Vietnamese festivals data
export const vietnameseFestivals = [
  {
    nameKey: "Tet Nguyen Dan",
    startMonth: 1,
    endMonth: 2,
    destinationId: 1, // Ho Chi Minh City
    descriptionKey: "Vietnamese New Year celebration, most important holiday",
    startDate: "January 29",
    endDate: "February 2",
    location: "Citywide celebrations",
    ticketPrice: "Free",
    duration: "5 days",
    culturalImportance: "Family reunions, ancestor worship, fresh start symbolism",
    activities: "Dragon dances, fireworks, traditional foods, temple visits"
  },
  {
    nameKey: "Mid-Autumn Festival",
    startMonth: 9,
    endMonth: 9,
    destinationId: 1, // Ho Chi Minh City
    descriptionKey: "Children's festival with lanterns and moon cake celebrations",
    startDate: "September 17",
    endDate: "September 17",
    location: "Parks and family homes citywide",
    ticketPrice: "Free",
    duration: "1 day",
    culturalImportance: "Children's festival celebrating harvest and family unity",
    activities: "Lantern parades, moon cake sharing, lion dances"
  },
  {
    nameKey: "Hanoi Liberation Day",
    startMonth: 10,
    endMonth: 10,
    destinationId: 2, // Hanoi
    descriptionKey: "Commemoration of Hanoi's liberation from French colonial rule",
    startDate: "October 10",
    endDate: "October 10",
    location: "Ba Dinh Square and city center",
    ticketPrice: "Free",
    duration: "1 day",
    culturalImportance: "National pride and historical remembrance",
    activities: "Military parades, cultural performances, flag ceremonies"
  },
  {
    nameKey: "Hoi An Lantern Festival",
    startMonth: 1,
    endMonth: 12,
    destinationId: 4, // Hoi An
    descriptionKey: "Monthly full moon festival with colorful lanterns",
    startDate: "14th day of lunar month",
    endDate: "14th day of lunar month",
    location: "Hoi An Ancient Town",
    ticketPrice: "Free",
    duration: "1 evening",
    culturalImportance: "Buddhist traditions and community celebration",
    activities: "Lantern releases, traditional music, local food vendors"
  }
];

export async function seedContentData() {
  try {
    console.log('Seeding authentic Vietnamese content data...');
    
    // Seed restaurants
    for (const restaurant of vietnameseRestaurants) {
      try {
        await storage.createRestaurant(restaurant);
        console.log(`✓ Added restaurant: ${restaurant.nameKey}`);
      } catch (error: any) {
        console.log(`Restaurant ${restaurant.nameKey} already exists or error:`, error?.message || error);
      }
    }
    
    // Seed attractions
    for (const attraction of vietnameseAttractions) {
      try {
        await storage.createAttraction(attraction);
        console.log(`✓ Added attraction: ${attraction.nameKey}`);
      } catch (error: any) {
        console.log(`Attraction ${attraction.nameKey} already exists or error:`, error?.message || error);
      }
    }
    
    // Seed festivals
    for (const festival of vietnameseFestivals) {
      try {
        await storage.createFestival(festival);
        console.log(`✓ Added festival: ${festival.nameKey}`);
      } catch (error: any) {
        console.log(`Festival ${festival.nameKey} already exists or error:`, error?.message || error);
      }
    }
    
    console.log('✓ Content seeding completed successfully');
    
  } catch (error) {
    console.error('Error seeding content data:', error);
  }
}