// Static fallback data for when database is unavailable
export const fallbackDestinations = [
  {
    id: 1,
    nameKey: "Ho Chi Minh City",
    descriptionKey: "Vietnam's largest city and economic hub, formerly known as Saigon",
    slug: "ho-chi-minh-city",
    imageUrl: "https://images.unsplash.com/photo-1583417267826-aebc4d1542e1?auto=format&fit=crop&w=800&q=80",
    category: "city",
    isFeatured: true,
    bestTimeToVisit: "December to April",
    averageTemperature: "27°C",
    timeZone: "GMT+7",
    currency: "VND",
    language: "Vietnamese",
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 2,
    nameKey: "Hanoi",
    descriptionKey: "The capital city of Vietnam, rich in history and culture",
    slug: "hanoi",
    imageUrl: "https://images.unsplash.com/photo-1509463382043-47c8b04fa8a9?auto=format&fit=crop&w=800&q=80",
    category: "city",
    isFeatured: true,
    bestTimeToVisit: "September to November",
    averageTemperature: "24°C",
    timeZone: "GMT+7",
    currency: "VND",
    language: "Vietnamese",
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 3,
    nameKey: "Hoi An",
    descriptionKey: "Ancient trading port with well-preserved architecture and lantern-lit streets",
    slug: "hoi-an",
    imageUrl: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=800&q=80",
    category: "cultural",
    isFeatured: true,
    bestTimeToVisit: "February to August",
    averageTemperature: "26°C",
    timeZone: "GMT+7",
    currency: "VND",
    language: "Vietnamese",
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 4,
    nameKey: "Ha Long Bay",
    descriptionKey: "UNESCO World Heritage site with stunning limestone karsts",
    slug: "ha-long-bay",
    imageUrl: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80",
    category: "nature",
    isFeatured: true,
    bestTimeToVisit: "October to December",
    averageTemperature: "23°C",
    timeZone: "GMT+7",
    currency: "VND",
    language: "Vietnamese",
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  }
];

export const fallbackRestaurants = [
  {
    id: 1,
    nameKey: "Pho 2000",
    descriptionKey: "Famous pho restaurant in Ho Chi Minh City",
    destinationId: 1,
    imageUrl: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=800&q=80",
    category: "Vietnamese",
    priceRange: "budget",
    rating: 4.5,
    address: "1-3 Phan Chu Trinh, Ben Nghe, District 1, Ho Chi Minh City",
    phone: "+84 28 3822 2788",
    hours: "6:00 AM - 10:00 PM",
    specialties: "Pho Bo, Pho Ga",
    ambiance: "casual",
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  }
];

export const fallbackAppImages = [
  {
    id: 1,
    filename: "hero-vietnam.jpg",
    originalName: "hero-vietnam.jpg",
    url: "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=80",
    category: "hero",
    title: "Vietnam Hero Image",
    description: "Beautiful landscape of Vietnam",
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 2,
    filename: "1751015223956-hanoi.jpg",
    originalName: "hanoi.jpg", 
    url: "https://wakwpailldteitdgxina.supabase.co/storage/v1/object/public/vietnam-travel-images/1751015223956-hanoi.jpg",
    category: "destinations",
    title: "Hanoi Street Scene",
    description: "Traditional street in Hanoi",
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2025-06-27')
  }
];

export const fallbackTransportOptions = [
  {
    id: 1,
    nameKey: "Grab",
    descriptionKey: "Popular ride-hailing service in Vietnam",
    type: "rideshare",
    priceRange: "budget",
    imageUrl: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=800&q=80",
    availability: "nationwide",
    bookingMethod: "app",
    estimatedCost: "50,000-200,000 VND",
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  }
];