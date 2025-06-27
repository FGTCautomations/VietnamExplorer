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
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 2,
    filename: "destinations-hanoi.jpg",
    originalName: "hanoi.jpg", 
    url: "https://images.unsplash.com/photo-1509463382043-47c8b04fa8a9?auto=format&fit=crop&w=800&q=80",
    category: "destinations",
    title: "Hanoi Street Scene",
    description: "Traditional street in Hanoi",
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2025-06-27')
  },
  {
    id: 3,
    filename: "destinations-hochiminh.jpg",
    originalName: "hochiminh.jpg",
    url: "https://images.unsplash.com/photo-1583417267826-aebc4d1542e1?auto=format&fit=crop&w=800&q=80",
    category: "destinations", 
    title: "Ho Chi Minh City",
    description: "Modern skyline of Ho Chi Minh City",
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 4,
    filename: "destinations-hoian.jpg",
    originalName: "hoian.jpg",
    url: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=800&q=80",
    category: "destinations",
    title: "Hoi An Ancient Town",
    description: "Lantern-lit streets of Hoi An",
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 5,
    filename: "destinations-halongbay.jpg",
    originalName: "halongbay.jpg",
    url: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80",
    category: "destinations",
    title: "Ha Long Bay",
    description: "Limestone karsts in Ha Long Bay",
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 6,
    filename: "food-pho.jpg",
    originalName: "pho.jpg",
    url: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=800&q=80",
    category: "food",
    title: "Traditional Vietnamese Pho",
    description: "Authentic pho bowl with herbs",
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 7,
    filename: "food-banhmi.jpg",
    originalName: "banhmi.jpg",
    url: "https://images.unsplash.com/photo-1567126966532-0dc14d3b7ad3?auto=format&fit=crop&w=800&q=80",
    category: "food",
    title: "Vietnamese Banh Mi",
    description: "Fresh banh mi sandwich",
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 8,
    filename: "restaurants-street.jpg",
    originalName: "streetfood.jpg",
    url: "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&w=800&q=80",
    category: "restaurants",
    title: "Street Food Scene",
    description: "Vibrant Vietnamese street food",
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 9,
    filename: "festivals-tet.jpg",
    originalName: "tet.jpg",
    url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80",
    category: "festivals",
    title: "Tet Lunar New Year",
    description: "Traditional Tet celebration",
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 10,
    filename: "festivals-lantern.jpg",
    originalName: "lantern.jpg", 
    url: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=800&q=80",
    category: "festivals",
    title: "Lantern Festival",
    description: "Colorful lantern celebrations",
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 11,
    filename: "transport-motorbike.jpg", 
    originalName: "motorbike.jpg",
    url: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=800&q=80",
    category: "transport",
    title: "Vietnamese Motorbike Culture",
    description: "Motorbikes in Vietnam traffic",
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 12,
    filename: "transport-boat.jpg",
    originalName: "boat.jpg",
    url: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80",
    category: "transport",
    title: "Mekong Delta Boat",
    description: "Traditional boat on Mekong Delta",
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 13,
    filename: "culture-temple.jpg",
    originalName: "temple.jpg",
    url: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=80",
    category: "culture",
    title: "Vietnamese Temple",
    description: "Traditional Vietnamese temple architecture",
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 14,
    filename: "culture-market.jpg",
    originalName: "market.jpg",
    url: "https://images.unsplash.com/photo-1578769419571-8e85d4e52b18?auto=format&fit=crop&w=800&q=80",
    category: "culture",
    title: "Vietnamese Market",
    description: "Bustling local market scene",
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 15,
    filename: "photos-album.jpg",
    originalName: "album.jpg",
    url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
    category: "photos",
    title: "Travel Photo Album",
    description: "Travel memories and photos",
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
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