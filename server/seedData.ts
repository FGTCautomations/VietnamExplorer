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
  },

  // Additional HO CHI MINH CITY Museums
  {
    nameKey: "Ho Chi Minh City Museum",
    category: "Museum",
    destinationId: 1,
    descriptionKey: "City's main historical museum housed in former Gia Long Palace showcasing Saigon's evolution",
    ticketPrice: "30,000 VND",
    openingHours: "Daily 8:00 AM - 5:00 PM",
    address: "65 Ly Tu Trong, District 1, Ho Chi Minh City",
    culturalSignificance: "Built in 1885 during French colonial period, chronicles transformation from fishing village to modern metropolis",
    historicalBackground: "Neoclassical building served as French Governor's residence. Collections span from ancient Funan Kingdom artifacts to revolutionary period displays and modern city development."
  },
  {
    nameKey: "Fine Arts Museum",
    category: "Museum",
    destinationId: 1,
    descriptionKey: "Premier art museum featuring traditional and contemporary Vietnamese art spanning 2000 years",
    ticketPrice: "30,000 VND",
    openingHours: "Tuesday-Sunday 9:00 AM - 5:00 PM",
    address: "97A Pho Duc Chinh, District 1, Ho Chi Minh City",
    culturalSignificance: "Houses largest collection of Vietnamese art from ancient Cham sculptures to contemporary paintings, lacquerware, and ceramics",
    historicalBackground: "Built in 1929 as French colonial mansion, converted to museum in 1991. Features ancient Dong Son bronze drums and modern revolutionary art across three floors."
  },
  {
    nameKey: "Museum of Vietnamese History",
    category: "Museum",
    destinationId: 1,
    descriptionKey: "Comprehensive museum covering Vietnam's history from prehistoric times through French period",
    ticketPrice: "30,000 VND",
    openingHours: "Daily 8:00 AM - 11:30 AM, 1:30 PM - 5:00 PM",
    address: "2 Nguyen Binh Khiem, District 1, Ho Chi Minh City",
    culturalSignificance: "Built in 1929 in traditional Vietnamese architecture, chronicles 300,000 years of civilization including ancient Oc Eo culture",
    historicalBackground: "Designed by Delaval in fusion Vietnamese-French style. Features Bronze Age artifacts, Cham sculptures, imperial court items, and ethnographic displays of 54 ethnic groups."
  },

  // HO CHI MINH CITY Viewpoints
  {
    nameKey: "Skydeck at Bitexco Financial Tower",
    category: "Viewpoint",
    destinationId: 1,
    descriptionKey: "360-degree panoramic views of Ho Chi Minh City from 49th floor of iconic lotus-shaped tower",
    ticketPrice: "200,000 VND",
    openingHours: "Daily 9:30 AM - 9:30 PM",
    address: "36 Ho Tung Mau, Ben Nghe Ward, District 1",
    culturalSignificance: "At 262 meters, symbolizes modern Vietnam's economic growth and architectural ambition",
    historicalBackground: "Completed in 2010, designed to resemble lotus bud. Was tallest building in Vietnam until 2011, offers views of Saigon River and urban sprawl."
  },
  {
    nameKey: "Nguyen Hue Walking Street",
    category: "Historical",
    destinationId: 1,
    descriptionKey: "Pedestrian boulevard connecting city landmarks with evening illumination and cultural events",
    ticketPrice: "Free",
    openingHours: "Daily 24 hours",
    address: "Nguyen Hue Boulevard, District 1, Ho Chi Minh City",
    culturalSignificance: "Named after 18th century emperor who defeated Chinese invaders, transformed from traffic artery to cultural space",
    historicalBackground: "Originally Charner Boulevard during French period. Renamed after Emperor Quang Trung who defeated 200,000 Chinese Qing troops in 1789. Modern renovation completed 2015."
  },

  // HANOI Museums
  {
    nameKey: "Vietnam Museum of Ethnology",
    category: "Museum",
    destinationId: 2,
    descriptionKey: "Comprehensive showcase of Vietnam's 54 ethnic groups with traditional houses and cultural artifacts",
    ticketPrice: "40,000 VND",
    openingHours: "Tuesday-Sunday 8:30 AM - 5:30 PM",
    address: "Nguyen Van Huyen, Cau Giay District, Hanoi",
    culturalSignificance: "Vietnam's premier ethnographic museum displaying traditional houses, costumes, and artifacts of all ethnic minorities",
    historicalBackground: "Opened in 1997 with French cooperation, designed by Ha Duc Linh. Features authentic traditional houses relocated from ethnic regions and live cultural demonstrations."
  },
  {
    nameKey: "Vietnam Military History Museum",
    category: "Museum",
    destinationId: 2,
    descriptionKey: "Museum chronicling Vietnam's military history with captured French and American equipment",
    ticketPrice: "40,000 VND",
    openingHours: "Daily 8:00 AM - 11:30 AM, 1:00 PM - 4:30 PM",
    address: "28A Dien Bien Phu, Ba Dinh District, Hanoi",
    culturalSignificance: "Houses artifacts from 1000 years of Vietnamese military history including Dien Bien Phu battle relics",
    historicalBackground: "Established 1956 in former French barracks. Famous for B-52 bomber wreckage from 1972 Christmas bombings and French colonial military artifacts."
  },
  {
    nameKey: "Hoa Lo Prison Museum",
    category: "Museum",
    destinationId: 2,
    descriptionKey: "Former French colonial prison known as 'Hanoi Hilton' where American POWs including John McCain were held",
    ticketPrice: "30,000 VND",
    openingHours: "Daily 8:00 AM - 5:00 PM",
    address: "1 Hoa Lo, Hoan Kiem District, Hanoi",
    culturalSignificance: "Built by French in 1896 to imprison Vietnamese revolutionaries, later held 600+ American pilots during Vietnam War",
    historicalBackground: "Called 'Maison Centrale' by French, imprisoned independence fighters including future leaders. Original structure mostly demolished in 1990s."
  },

  // HANOI Historical Sites
  {
    nameKey: "Ho Chi Minh Mausoleum",
    category: "Historical",
    destinationId: 2,
    descriptionKey: "Monumental mausoleum housing preserved body of Vietnam's founding father Ho Chi Minh",
    ticketPrice: "Free",
    openingHours: "Tuesday-Thursday, Saturday-Sunday 8:00 AM - 11:00 AM",
    address: "2 Hung Vuong, Ba Dinh District, Hanoi",
    culturalSignificance: "Final resting place of Ho Chi Minh where he declared independence September 2, 1945",
    historicalBackground: "Built 1973-1975 against Ho Chi Minh's wishes for cremation. Inspired by Lenin's tomb, marble structure houses embalmed body maintained by Russian specialists."
  },
  {
    nameKey: "Imperial Citadel of Thang Long",
    category: "Historical",
    destinationId: 2,
    descriptionKey: "UNESCO World Heritage site with 1000 years of Vietnamese political history and archaeological layers",
    ticketPrice: "30,000 VND",
    openingHours: "Daily 8:00 AM - 5:00 PM",
    address: "19C Hoang Dieu, Ba Dinh District, Hanoi",
    culturalSignificance: "Continuous seat of political power for 8 centuries from Ly Dynasty (1010) to Nguyen Dynasty (1805)",
    historicalBackground: "Built on ancient Chinese fortress Lu Cheng (866). Capital of Dai Viet under Ly Dynasty 1010. Archaeological excavations reveal layers of occupation. UNESCO recognition 2010."
  },

  // HANOI Viewpoints
  {
    nameKey: "Long Bien Bridge",
    category: "Viewpoint",
    destinationId: 2,
    descriptionKey: "Historic French-built railway bridge offering panoramic Red River views and sunset photography",
    ticketPrice: "Free",
    openingHours: "Daily 24 hours",
    address: "Long Bien District, Hanoi",
    culturalSignificance: "Symbol of Hanoi's resilience, bombed during American War but still functioning for trains and motorbikes",
    historicalBackground: "Designed by Gustave Eiffel company, completed 1903 as Paul Doumer Bridge. At 1.68km, was longest bridge in Indochina. Bombed repeatedly but repaired each time."
  },
  {
    nameKey: "Lotte Tower Observation Deck",
    category: "Viewpoint",
    destinationId: 2,
    descriptionKey: "360-degree views of Hanoi from 65th floor of tallest building in Vietnam",
    ticketPrice: "230,000 VND",
    openingHours: "Daily 10:00 AM - 10:00 PM",
    address: "54 Lieu Giai, Ba Dinh District, Hanoi",
    culturalSignificance: "At 272m, represents modern Vietnam's economic development and urban transformation",
    historicalBackground: "Completed 2014, South Korean investment symbol of Vietnam's global integration. Views encompass ancient citadel, French Quarter, and modern districts."
  },

  // HA LONG BAY Natural Sites and Viewpoints
  {
    nameKey: "Thien Cung Cave",
    category: "Natural",
    destinationId: 3,
    descriptionKey: "Spectacular limestone cave with stalactites and natural lighting effects",
    ticketPrice: "Included in bay entrance fee",
    openingHours: "Daily 8:00 AM - 5:00 PM",
    address: "Dau Go Island, Ha Long Bay",
    culturalSignificance: "Known as 'Heavenly Palace Cave', discovered by fishermen in 1993, showcases millions of years of geological formation",
    historicalBackground: "Formed by limestone erosion over 500 million years. Named after legend of dragon king's palace. Features four main chambers with natural lighting effects."
  },
  {
    nameKey: "Sung Sot Cave",
    category: "Natural",
    destinationId: 3,
    descriptionKey: "Largest cave in Ha Long Bay with impressive chambers capable of holding 1000 people",
    ticketPrice: "Included in bay entrance fee",
    openingHours: "Daily 8:00 AM - 5:00 PM",
    address: "Bo Hon Island, Ha Long Bay",
    culturalSignificance: "Called 'Surprise Cave' for unexpectedly vast chambers, discovered by French tourists in 1901",
    historicalBackground: "Two-chamber cave system with formations resembling animals and mythical creatures. French colonial authorities first mapped the cave system."
  },
  {
    nameKey: "Titop Island Viewpoint",
    category: "Viewpoint",
    destinationId: 3,
    descriptionKey: "Panoramic viewpoint of Ha Long Bay from highest accessible peak with 360-degree views",
    ticketPrice: "Included in bay entrance fee",
    openingHours: "Daily 8:00 AM - 5:00 PM",
    address: "Titop Island, Ha Long Bay",
    culturalSignificance: "Named after Soviet cosmonaut Gherman Titov who visited with Ho Chi Minh in 1962",
    historicalBackground: "Originally Cat Nang Island, renamed after Titov's visit during Soviet-Vietnamese friendship. 400-step climb to 100m summit offers bay views."
  },

  // HOI AN Museums and Historical Sites
  {
    nameKey: "Hoi An Museum of History and Culture",
    category: "Museum",
    destinationId: 4,
    descriptionKey: "Museum showcasing Hoi An's evolution from Cham settlement to international trading port",
    ticketPrice: "Included in Old Town ticket",
    openingHours: "Daily 7:00 AM - 5:00 PM",
    address: "10B Tran Hung Dao, Hoi An Ancient Town",
    culturalSignificance: "Chronicles 2000 years of history from ancient Cham civilization to French colonial period",
    historicalBackground: "Displays artifacts from Hoi An's golden age (15th-19th centuries) when it was major Southeast Asian trading port visited by multiple nationalities."
  },
  {
    nameKey: "Quan Cong Temple",
    category: "Temple",
    destinationId: 4,
    descriptionKey: "Chinese temple dedicated to legendary general Quan Cong with traditional architecture",
    ticketPrice: "Included in Old Town ticket",
    openingHours: "Daily 6:00 AM - 6:00 PM",
    address: "24 Tran Phu, Hoi An Ancient Town",
    culturalSignificance: "Built in 1653 by Chinese community, represents Chinese cultural influence in Hoi An's multicultural heritage",
    historicalBackground: "Dedicated to Quan Cong (Guan Yu), Chinese general deified as God of War. Built by Fujian assembly as community center with curved roof tiles."
  },
  {
    nameKey: "My Son Sanctuary",
    category: "Historical",
    destinationId: 4,
    descriptionKey: "UNESCO World Heritage Cham temple complex from 4th-14th centuries, most important Cham site in Vietnam",
    ticketPrice: "150,000 VND",
    openingHours: "Daily 6:00 AM - 5:00 PM",
    address: "Duy Xuyen District, Quang Nam Province (50km from Hoi An)",
    culturalSignificance: "Spiritual center of ancient Champa Kingdom dedicated to Hindu god Shiva",
    historicalBackground: "Built 4th-14th centuries by Cham people. Originally 70 temples, 25 remain after French archaeological damage and American bombing. UNESCO Site since 1999."
  },

  // SAPA Museums and Viewpoints
  {
    nameKey: "Sapa Museum",
    category: "Museum",
    destinationId: 5,
    descriptionKey: "Museum dedicated to ethnic minority cultures and traditions of northern Vietnam mountains",
    ticketPrice: "20,000 VND",
    openingHours: "Daily 7:30 AM - 11:30 AM, 1:30 PM - 5:00 PM",
    address: "2 Fansipan, Sapa Town",
    culturalSignificance: "Showcases traditional life, customs, and artifacts of Hmong, Dao, Tay, and other ethnic groups",
    historicalBackground: "Established to preserve mountain ethnic minorities' heritage. Features traditional costumes, tools, instruments, and recreated village scenes of 6 main ethnic groups."
  },
  {
    nameKey: "Fansipan Summit",
    category: "Viewpoint",
    destinationId: 5,
    descriptionKey: "Highest peak in Indochina at 3,143 meters with cable car access and Buddhist temple",
    ticketPrice: "700,000 VND (cable car)",
    openingHours: "Daily 7:30 AM - 5:30 PM",
    address: "Hoang Lien National Park, Sapa",
    culturalSignificance: "Called 'Roof of Indochina', sacred mountain in local ethnic minority beliefs",
    historicalBackground: "First climbed by French explorer 1905. Name means 'tottering giant rock'. Traditional 3-day trek, modern cable car (world's longest) completed 2016."
  },
  {
    nameKey: "Ham Rong Mountain",
    category: "Viewpoint",
    destinationId: 5,
    descriptionKey: "Scenic mountain park with orchid gardens and panoramic views of Sapa valley and terraced fields",
    ticketPrice: "70,000 VND",
    openingHours: "Daily 6:00 AM - 6:00 PM",
    address: "Ham Rong Mountain, Sapa Town",
    culturalSignificance: "Named 'Dragon's Jaw' for rock formations, traditional site for ethnic minority festivals",
    historicalBackground: "Sacred mountain in Hmong and Dao traditions. Developed with stone flower garden, orchid collection, and traditional dance performances."
  },

  // DA NANG Museums and Sites
  {
    nameKey: "Museum of Cham Sculpture",
    category: "Museum",
    destinationId: 6,
    descriptionKey: "World's finest collection of Cham art and sculpture from ancient Champa Kingdom",
    ticketPrice: "40,000 VND",
    openingHours: "Daily 7:00 AM - 5:00 PM",
    address: "02 2 Thang 9, Hai Chau District, Da Nang",
    culturalSignificance: "Largest collection of Cham artifacts globally, preserving heritage of ancient Champa civilization",
    historicalBackground: "Established 1915 by French archaeologists, houses 300+ sculptures from 7th-15th centuries. Features masterpieces from My Son, Dong Duong sites."
  },
  {
    nameKey: "Marble Mountains",
    category: "Natural",
    destinationId: 6,
    descriptionKey: "Five limestone hills with caves, tunnels, and Buddhist temples named after five elements",
    ticketPrice: "40,000 VND",
    openingHours: "Daily 7:00 AM - 5:30 PM",
    address: "81 Huyen Tran Cong Chua, Hoa Hai Ward, Da Nang",
    culturalSignificance: "Named after five elements (metal, wood, water, fire, earth), sacred Buddhist pilgrimage site",
    historicalBackground: "Formed from coral reefs millions of years ago. Cham built Hindu temples 7th-15th centuries. Viet Cong used caves during Vietnam War."
  },
  {
    nameKey: "Ba Na Hills Golden Bridge",
    category: "Viewpoint",
    destinationId: 6,
    descriptionKey: "Famous golden bridge held by giant stone hands with mountain views and French village theme park",
    ticketPrice: "750,000 VND (includes cable car)",
    openingHours: "Daily 7:00 AM - 10:00 PM",
    address: "An Son Village, Hoa Vang District, Da Nang",
    culturalSignificance: "Modern architectural marvel representing harmony between human creation and natural beauty",
    historicalBackground: "Originally French hill station built 1919 as summer retreat. Redeveloped as theme park 2009. Golden Bridge opened 2018, global social media sensation."
  },
  {
    nameKey: "Dragon Bridge",
    category: "Modern",
    destinationId: 6,
    descriptionKey: "Dragon-shaped bridge that breathes fire and water on weekends, symbol of modern Da Nang",
    ticketPrice: "Free",
    openingHours: "Daily 24 hours (fire show Saturday-Sunday 9:00 PM)",
    address: "Dragon Bridge, Han River, Da Nang",
    culturalSignificance: "Symbol of modern Da Nang's economic development and Vietnamese dragon mythology",
    historicalBackground: "Completed 2013, designed by French firm. 666-meter bridge represents ascending dragon, symbol of power and prosperity. Fire shows represent dragon's elemental power."
  },

  // HUE Historical Sites and Museums
  {
    nameKey: "Imperial City",
    category: "Historical",
    destinationId: 7,
    descriptionKey: "UNESCO World Heritage site and former imperial capital of Nguyen Dynasty with royal palaces",
    ticketPrice: "200,000 VND",
    openingHours: "Daily 8:00 AM - 5:30 PM",
    address: "Hue Imperial City, Hue",
    culturalSignificance: "Seat of Vietnamese emperors 1802-1945, represents pinnacle of Vietnamese royal architecture and culture",
    historicalBackground: "Built 1804-1833 by Emperor Gia Long, modeled on Beijing's Forbidden City. Enclosed by 10km walls. Damaged during 1968 Tet Offensive, ongoing restoration."
  },
  {
    nameKey: "Thien Mu Pagoda",
    category: "Temple",
    destinationId: 7,
    descriptionKey: "Iconic seven-story pagoda and unofficial symbol of Hue on banks of Perfume River",
    ticketPrice: "Free",
    openingHours: "Daily 6:00 AM - 6:00 PM",
    address: "Kim Long Ward, Hue",
    culturalSignificance: "Built in 1601, oldest religious monument in Hue and symbol of Buddhist resistance during Diem regime",
    historicalBackground: "Built by Nguyen Hoang, first Nguyen lord. Named after prophecy of fairy lady. Monk Thich Quang Duc drove from here to Saigon for self-immolation 1963."
  },
  {
    nameKey: "Royal Tombs",
    category: "Historical",
    destinationId: 7,
    descriptionKey: "Elaborate mausoleums of Nguyen Dynasty emperors along Perfume River reflecting each emperor's personality",
    ticketPrice: "100,000 VND each",
    openingHours: "Daily 8:00 AM - 5:00 PM",
    address: "Various locations along Perfume River, Hue",
    culturalSignificance: "Represents Vietnamese imperial burial traditions combining Confucian, Buddhist, and Taoist elements",
    historicalBackground: "Built by 7 Nguyen emperors. Tu Duc's tomb (1867) features lake and poetry pavilion, Khai Dinh's tomb (1931) blends Vietnamese-European styles with mosaics."
  },
  {
    nameKey: "Hue Royal Antiquities Museum",
    category: "Museum",
    destinationId: 7,
    descriptionKey: "Imperial artifacts and treasures from Nguyen Dynasty royal court including emperor's clothing and ceremonial objects",
    ticketPrice: "Included in Imperial City ticket",
    openingHours: "Daily 8:00 AM - 5:30 PM",
    address: "3 Le Truc, Hue Imperial City",
    culturalSignificance: "Houses royal collection including emperor's clothing, ceremonial objects, and court documents",
    historicalBackground: "Established in Long An Palace within Imperial City. Features imperial regalia, bronze and porcelain artifacts, royal furniture from 19th-20th centuries."
  },

  // NHA TRANG - Museums and Historical Sites  
  {
    nameKey: "Po Nagar Cham Towers",
    category: "Historical",
    destinationId: 8,
    descriptionKey: "Ancient Cham temple complex dating from 7th-12th centuries dedicated to goddess Po Ino Nagar",
    ticketPrice: "30,000 VND",
    openingHours: "Daily 6:00 AM - 6:00 PM",
    address: "2 Thang 4, Nha Trang",
    culturalSignificance: "Most significant Cham religious site in south-central Vietnam, still active place of worship",
    historicalBackground: "Built by Cham people between 7th-12th centuries on site of earlier wooden temple. Dedicated to Po Ino Nagar, Cham goddess protector of fishermen and farmers. Four towers remain of original complex."
  },
  {
    nameKey: "Long Son Pagoda",
    category: "Temple",
    destinationId: 8,
    descriptionKey: "Buddhist temple famous for giant white Buddha statue visible throughout Nha Trang",
    ticketPrice: "Free",
    openingHours: "Daily 5:00 AM - 8:00 PM",
    address: "20 Thang 10, Nha Trang",
    culturalSignificance: "Built in 1886, features 24-meter white Buddha statue commemorating Buddhist monks who died protesting Diem regime",
    historicalBackground: "Founded in 1886, original temple destroyed by storm in 1900 and rebuilt. White Buddha statue erected in 1963 to honor monks who self-immolated in protest against religious persecution."
  },
  {
    nameKey: "Nha Trang Cathedral",
    category: "Historical",
    destinationId: 8,
    descriptionKey: "Gothic Revival Catholic cathedral built by French colonial administration in 1920s",
    ticketPrice: "Free",
    openingHours: "Daily 5:00 AM - 11:30 AM, 2:00 PM - 7:00 PM",
    address: "31 Thai Nguyen, Nha Trang",
    culturalSignificance: "Largest Catholic church in Nha Trang, represents French colonial religious influence",
    historicalBackground: "Built 1928-1933 in Gothic Revival style during French colonial period. Features stained glass windows imported from France and houses relics of local Catholic martyrs."
  },
  {
    nameKey: "Nha Trang Oceanographic Museum",
    category: "Museum",
    destinationId: 8,
    descriptionKey: "Marine research institute and aquarium showcasing South China Sea biodiversity",
    ticketPrice: "40,000 VND",
    openingHours: "Daily 6:00 AM - 6:00 PM",
    address: "1 Cau Da, Nha Trang",
    culturalSignificance: "Vietnam's oldest oceanographic institution, established 1923 for marine research and education",
    historicalBackground: "Founded 1923 by French colonial government as Institute Océanographique de Nha Trang. Houses over 20,000 specimens of marine life from Vietnamese waters and preserved specimens collected since 1920s."
  },

  // DALAT - Museums and Viewpoints
  {
    nameKey: "Dalat Palace Heritage Hotel",
    category: "Historical",
    destinationId: 9,
    descriptionKey: "Historic French colonial palace converted to luxury hotel, symbol of French colonial architecture",
    ticketPrice: "Free (lobby visit)",
    openingHours: "Daily 24 hours",
    address: "12 Tran Phu, Dalat",
    culturalSignificance: "Built in 1922 as vacation residence for French Governor-General of Indochina",
    historicalBackground: "Designed by French architect Ernest Hébrard in neoclassical style. Served as summer palace for French colonial officials. Converted to hotel post-independence, maintains original Art Deco interiors."
  },
  {
    nameKey: "Crazy House (Hang Nga Guesthouse)",
    category: "Modern",
    destinationId: 9,
    descriptionKey: "Surreal architectural marvel designed as fairy tale house with organic tree-like structure",
    ticketPrice: "60,000 VND",
    openingHours: "Daily 8:30 AM - 7:00 PM",
    address: "3 Huynh Thuc Khang, Dalat",
    culturalSignificance: "Designed by Vietnamese architect Dang Viet Nga, represents unconventional Vietnamese modern architecture",
    historicalBackground: "Built since 1990 by Dang Viet Nga, daughter of former North Vietnamese leader. Inspired by Gaudi's work and Vietnamese fairy tales. Still under construction as ongoing art project."
  },
  {
    nameKey: "Dalat Railway Station",
    category: "Historical",
    destinationId: 9,
    descriptionKey: "Art Deco railway station from 1932, terminus of historic cog railway to Trai Mat village",
    ticketPrice: "10,000 VND (station visit)",
    openingHours: "Daily 7:00 AM - 5:00 PM",
    address: "1 Quang Trung, Dalat",
    culturalSignificance: "Last functioning section of French colonial Trans-Indochina Railway, architectural heritage site",
    historicalBackground: "Built 1932 in Art Deco style as part of ambitious French trans-Indochina railway project. Original line connected Dalat to Saigon. Now operates tourist trains on 7km section to Trai Mat."
  },
  {
    nameKey: "Dalat Flower Gardens",
    category: "Natural",
    destinationId: 9,
    descriptionKey: "Botanical gardens showcasing temperate climate flowers and plants in tropical Vietnam",
    ticketPrice: "40,000 VND",
    openingHours: "Daily 7:30 AM - 4:00 PM",
    address: "Lam Dong, Dalat",
    culturalSignificance: "Established 1966 to showcase Dalat's unique temperate climate allowing European flowers to grow",
    historicalBackground: "Created during French colonial period to grow European flowers in tropical climate. Features over 300 flower varieties including orchids, roses, and temperate species impossible elsewhere in Vietnam."
  },

  // CAN THO - Museums and Cultural Sites
  {
    nameKey: "Can Tho Museum",
    category: "Museum",
    destinationId: 10,
    descriptionKey: "Regional museum showcasing Mekong Delta history, culture, and ethnic minorities",
    ticketPrice: "20,000 VND",
    openingHours: "Daily 8:00 AM - 11:00 AM, 2:00 PM - 5:00 PM",
    address: "1 Hoa Binh, Can Tho",
    culturalSignificance: "Chronicles Mekong Delta's development from ancient Khmer settlements to modern agricultural center",
    historicalBackground: "Established 1976 in French colonial building. Features artifacts from ancient Oc Eo culture, Khmer period, French colonial era, and modern delta development including agricultural innovations."
  },
  {
    nameKey: "Binh Thuy Ancient House",
    category: "Historical",
    destinationId: 10,
    descriptionKey: "French colonial mansion built in 1870, finest example of Mekong Delta colonial architecture",
    ticketPrice: "15,000 VND",
    openingHours: "Daily 8:00 AM - 5:00 PM",
    address: "144 Bui Huu Nghia, Binh Thuy District, Can Tho",
    culturalSignificance: "Built by wealthy merchant family, represents fusion of French colonial and Vietnamese architectural styles",
    historicalBackground: "Built 1870 by Duong family, wealthy rice merchants. Features unique architectural blend of French colonial design with Vietnamese decorative elements. Famous filming location for 'The Lover' (1992)."
  },
  {
    nameKey: "Ong Temple",
    category: "Temple",
    destinationId: 10,
    descriptionKey: "Chinese temple dedicated to General Ma Tien, protector of fishermen and traders",
    ticketPrice: "Free",
    openingHours: "Daily 6:00 AM - 6:00 PM",
    address: "32 Hai Ba Trung, Can Tho",
    culturalSignificance: "Built in 1894 by Chinese Guangdong community, represents Chinese cultural influence in Mekong Delta",
    historicalBackground: "Constructed by Cantonese merchants who settled in Can Tho. Dedicated to Ma Tien, deified Chinese general believed to protect fishermen and river traders. Features traditional Guangdong architectural style."
  },
  {
    nameKey: "Can Tho Bridge Viewpoint",
    category: "Viewpoint",
    destinationId: 10,
    descriptionKey: "Cable-stayed bridge spanning Hau River, longest bridge in Southeast Asia offering panoramic delta views",
    ticketPrice: "Free",
    openingHours: "Daily 24 hours",
    address: "Can Tho Bridge, Hau River",
    culturalSignificance: "Completed 2010, symbol of modern Mekong Delta development and connectivity",
    historicalBackground: "Built 2004-2010 with Japanese funding. At 2.75km, longest cable-stayed bridge in Southeast Asia. Connects Can Tho to Vinh Long, transforming delta transportation and economic development."
  },

  // PHU QUOC - Historical Sites and Natural Areas
  {
    nameKey: "Phu Quoc Prison Museum",
    category: "Museum",
    destinationId: 11,
    descriptionKey: "Former South Vietnamese prison camp where North Vietnamese soldiers and Viet Cong were held",
    ticketPrice: "Free",
    openingHours: "Daily 7:30 AM - 11:00 AM, 1:30 PM - 5:00 PM",
    address: "An Thoi, Phu Quoc",
    culturalSignificance: "Known as 'Coconut Prison', held up to 40,000 prisoners during Vietnam War",
    historicalBackground: "Operated 1967-1975 as prisoner-of-war camp for captured North Vietnamese and Viet Cong fighters. Notorious for harsh conditions and torture. Memorial preserves original barracks and displays prisoner artifacts."
  },
  {
    nameKey: "Cao Dai Temple",
    category: "Temple",
    destinationId: 11,
    descriptionKey: "Temple of syncretic Cao Dai religion combining elements of major world religions",
    ticketPrice: "Free",
    openingHours: "Daily 6:00 AM - 6:00 PM",
    address: "Duong Dong, Phu Quoc",
    culturalSignificance: "Represents unique Vietnamese religious synthesis founded in 1926",
    historicalBackground: "Cao Daism founded 1926 in southern Vietnam, combines Buddhism, Confucianism, Taoism, Christianity, and Islam. Temple features distinctive architecture with eye symbol representing supreme deity."
  },
  {
    nameKey: "Dinh Cau Rock",
    category: "Natural",
    destinationId: 11,
    descriptionKey: "Sacred rock formation with lighthouse offering sunset views over Gulf of Thailand",
    ticketPrice: "Free",
    openingHours: "Daily 24 hours",
    address: "Dinh Cau Beach, Phu Quoc",
    culturalSignificance: "Sacred site where fishermen pray for safe voyages, topped with lighthouse guiding boats to harbor",
    historicalBackground: "Natural rock formation considered sacred by local fishermen for centuries. French built lighthouse in early 20th century. Local legend says rock is home to sea goddess protecting fishermen."
  },
  {
    nameKey: "Phu Quoc Cable Car",
    category: "Viewpoint",
    destinationId: 11,
    descriptionKey: "World's longest non-stop three-rope cable car connecting Phu Quoc to Hon Thom Island",
    ticketPrice: "330,000 VND",
    openingHours: "Daily 8:00 AM - 6:00 PM",
    address: "An Thoi, Phu Quoc",
    culturalSignificance: "Engineering marvel opened 2018, world record-holding cable car system",
    historicalBackground: "Completed 2018 by Doppelmayr, spans 7.9km over sea to Hon Thom Island. World's longest non-stop three-rope cable car, representing Vietnam's tourism infrastructure development."
  },

  // VUNG TAU - Historical Sites and Museums
  {
    nameKey: "Christ the King Statue",
    category: "Religious",
    destinationId: 12,
    descriptionKey: "28-meter tall statue of Jesus Christ on Nho Mountain offering panoramic coastal views",
    ticketPrice: "Free",
    openingHours: "Daily 6:00 AM - 6:00 PM",
    address: "Nho Mountain, Vung Tau",
    culturalSignificance: "Built in 1971, represents Catholic faith in predominantly Buddhist Vietnam",
    historicalBackground: "Erected 1971 during South Vietnam period, inspired by Christ the Redeemer in Rio de Janeiro. Construction funded by local Catholic community. Survived reunification as symbol of religious tolerance."
  },
  {
    nameKey: "White Palace (Bach Dinh)",
    category: "Historical",
    destinationId: 12,
    descriptionKey: "French colonial villa built as residence for Governor-General Paul Doumer",
    ticketPrice: "15,000 VND",
    openingHours: "Daily 7:30 AM - 5:00 PM",
    address: "4 Tran Phu, Vung Tau",
    culturalSignificance: "Built in 1898 as summer residence for French Governor-General, represents colonial elite lifestyle",
    historicalBackground: "Built 1898 for Governor-General Paul Doumer (later French President). Neoclassical villa with porcelain collection and period furniture. Later used by South Vietnamese officials, now museum."
  },
  {
    nameKey: "Vung Tau Lighthouse",
    category: "Historical",
    destinationId: 12,
    descriptionKey: "Historic lighthouse built by French in 1910 on Small Mountain guiding ships into Saigon port",
    ticketPrice: "10,000 VND",
    openingHours: "Daily 7:00 AM - 5:00 PM",
    address: "Hai Dang, Vung Tau",
    culturalSignificance: "Strategic lighthouse guiding ships to Saigon River, crucial for French colonial maritime trade",
    historicalBackground: "Built 1910 by French colonial administration on 170-meter Small Mountain. Guided ships navigating to Saigon port. Original Fresnel lens imported from France still operational."
  },
  {
    nameKey: "Worldwide Arms Museum",
    category: "Museum",
    destinationId: 12,
    descriptionKey: "Private museum displaying Robert Taylor's collection of weapons from around the world",
    ticketPrice: "40,000 VND",
    openingHours: "Daily 8:00 AM - 5:00 PM",
    address: "98 Tran Hung Dao, Vung Tau",
    culturalSignificance: "Unique private collection showcasing military history and weapons technology",
    historicalBackground: "Established by British collector Robert Taylor, features 2,000+ artifacts including Vietnam War weapons, ancient swords, and military memorabilia from various conflicts worldwide."
  },

  // MUI NE - Natural Sites and Historical Areas
  {
    nameKey: "Red Sand Dunes",
    category: "Natural",
    destinationId: 13,
    descriptionKey: "Spectacular red sand dunes offering sunrise and sunset views with sand sledding activities",
    ticketPrice: "Free",
    openingHours: "Daily 24 hours",
    address: "Mui Ne, Phan Thiet",
    culturalSignificance: "Unique geological formation in coastal Vietnam, popular for photography and adventure sports",
    historicalBackground: "Formed by wind erosion over millennia, red color from iron oxide content. Traditional fishing village area transformed into tourist destination since 1990s. Local children provide sand sledding services."
  },
  {
    nameKey: "White Sand Dunes",
    category: "Natural",
    destinationId: 13,
    descriptionKey: "Vast white sand dunes creating desert-like landscape with lotus lake oasis",
    ticketPrice: "Free",
    openingHours: "Daily 24 hours",
    address: "Bau Trang, Mui Ne",
    culturalSignificance: "Largest sand dune system in southern Vietnam, resembling Sahara Desert landscape",
    historicalBackground: "Natural sand dune formation covering 1,300 hectares. Features seasonal lotus lake and unique ecosystem. Local legend says dunes are tears of dragon princess who died of heartbreak."
  },
  {
    nameKey: "Fairy Stream",
    category: "Natural",
    destinationId: 13,
    descriptionKey: "Shallow stream flowing through colorful canyon with red and white rock formations",
    ticketPrice: "Free",
    openingHours: "Daily 6:00 AM - 6:00 PM",
    address: "Ham Tien, Mui Ne",
    culturalSignificance: "Natural geological wonder showcasing erosion patterns and mineral deposits",
    historicalBackground: "Stream carved canyon through sedimentary rock layers over thousands of years. Red rocks contain iron oxide, white sections are limestone. Local name 'Suoi Tien' means fairy stream in folklore."
  },
  {
    nameKey: "Po Sah Inu Cham Towers",
    category: "Historical",
    destinationId: 13,
    descriptionKey: "Ancient Cham temple complex from 8th century dedicated to Shiva and Nandi",
    ticketPrice: "15,000 VND",
    openingHours: "Daily 6:30 AM - 5:30 PM",
    address: "Phan Thiet, Binh Thuan",
    culturalSignificance: "One of oldest Cham religious sites in Vietnam, represents ancient Hindu-Cham civilization",
    historicalBackground: "Built in 8th century by Cham people, dedicated to Hindu god Shiva. Three towers remain of larger complex. Features Sanskrit inscriptions and Cham architectural elements. Still active worship site."
  },

  // CON DAO - Historical Sites and Museums
  {
    nameKey: "Con Dao Prison",
    category: "Museum",
    destinationId: 14,
    descriptionKey: "Former French colonial prison and South Vietnamese political prison, now national historic site",
    ticketPrice: "15,000 VND",
    openingHours: "Daily 7:30 AM - 11:00 AM, 1:30 PM - 5:00 PM",
    address: "Con Son Island, Con Dao",
    culturalSignificance: "Notorious prison where Vietnamese revolutionaries were held, symbol of resistance against colonialism",
    historicalBackground: "Operated 1862-1975, first by French then South Vietnamese government. Held political prisoners including future Vietnamese leaders. Called 'Devil's Island of Indochina' for harsh conditions."
  },
  {
    nameKey: "Hang Duong Cemetery",
    category: "Historical",
    destinationId: 14,
    descriptionKey: "Cemetery containing graves of Vietnamese revolutionaries who died in Con Dao prisons",
    ticketPrice: "Free",
    openingHours: "Daily 6:00 AM - 6:00 PM",
    address: "Con Son Island, Con Dao",
    culturalSignificance: "Memorial to Vietnamese independence fighters, includes grave of revolutionary hero Vo Thi Sau",
    historicalBackground: "Contains graves of 1,994 revolutionaries who died in Con Dao prisons. Most famous is Vo Thi Sau, 19-year-old executed by French in 1952. Pilgrimage site for Vietnamese patriots."
  },
  {
    nameKey: "Con Dao Museum",
    category: "Museum",
    destinationId: 14,
    descriptionKey: "Museum documenting prison history and revolutionary struggle against French and American forces",
    ticketPrice: "15,000 VND",
    openingHours: "Daily 7:30 AM - 11:00 AM, 1:30 PM - 5:00 PM",
    address: "Con Son Island, Con Dao",
    culturalSignificance: "Preserves memory of revolutionary sacrifice and documents harsh prison conditions",
    historicalBackground: "Established in former prison building, displays photographs, documents, and artifacts from French colonial and American periods. Features recreated prison cells and torture instruments."
  },
  {
    nameKey: "Con Dao Cable Car",
    category: "Viewpoint",
    destinationId: 14,
    descriptionKey: "Cable car system offering panoramic views of Con Dao archipelago and South China Sea",
    ticketPrice: "150,000 VND",
    openingHours: "Daily 8:00 AM - 5:00 PM",
    address: "Con Son Island, Con Dao",
    culturalSignificance: "Modern tourism infrastructure showcasing natural beauty of remote island prison location",
    historicalBackground: "Opened 2019 to promote tourism in former prison island. Provides access to mountain viewpoints previously only reachable by hiking. Symbolizes transformation from prison to national park."
  },

  // MY THO - Historical and Cultural Sites
  {
    nameKey: "Vinh Trang Pagoda",
    category: "Temple",
    destinationId: 15,
    descriptionKey: "Magnificent 19th century Buddhist temple featuring unique architectural fusion of Vietnamese, Khmer, and Chinese styles",
    ticketPrice: "Free",
    openingHours: "Daily 5:00 AM - 6:00 PM",
    address: "60 Nguyen Trung Truc, My Tho",
    culturalSignificance: "Most beautiful pagoda in Mekong Delta, represents religious harmony among Vietnamese, Khmer, and Chinese communities",
    historicalBackground: "Built 1849 by Venerable Huynh Minh Khong. Features unique blend of Vietnamese traditional, Khmer Angkor, and Chinese architectural elements. Famous for ornate gates and Buddha statues of different styles."
  },
  {
    nameKey: "My Tho Central Market",
    category: "Cultural",
    destinationId: 15,
    descriptionKey: "Historic riverside market showcasing Mekong Delta agricultural products and river life",
    ticketPrice: "Free",
    openingHours: "Daily 5:00 AM - 7:00 PM",
    address: "Central My Tho, Tien Giang",
    culturalSignificance: "Traditional delta market unchanged for decades, represents Mekong agricultural economy",
    historicalBackground: "Established during French colonial period as trading center for delta rice and fruit. Maintains traditional layout with vendors selling from boats and waterfront stalls."
  },
  {
    nameKey: "Dong Tam Snake Farm",
    category: "Cultural",
    destinationId: 15,
    descriptionKey: "Traditional snake farm breeding cobras and pythons for medicine and food",
    ticketPrice: "20,000 VND",
    openingHours: "Daily 8:00 AM - 5:00 PM",
    address: "Dong Tam, My Tho",
    culturalSignificance: "Represents traditional Vietnamese medicine and exotic food culture",
    historicalBackground: "Established in 1980s to breed snakes for traditional medicine and restaurants. Features demonstrations of snake handling and preparation. Part of Mekong Delta rural tourism development."
  },
  {
    nameKey: "Unicorn Island",
    category: "Natural",
    destinationId: 15,
    descriptionKey: "River island famous for tropical fruit orchards and traditional delta village life",
    ticketPrice: "Boat tour 100,000 VND",
    openingHours: "Daily 8:00 AM - 5:00 PM",
    address: "Thoi Son Island, My Tho",
    culturalSignificance: "Traditional Mekong Delta agricultural island preserving rural Vietnamese lifestyle",
    historicalBackground: "Natural island formed by Mekong River sediment deposits. Residents practice traditional fruit cultivation techniques passed down through generations. Known for longan, mango, and coconut production."
  },

  // CHAU DOC - Cultural and Religious Sites
  {
    nameKey: "Ba Chua Xu Temple",
    category: "Temple",
    destinationId: 16,
    descriptionKey: "Sacred temple dedicated to Lady Xu, most important pilgrimage site in southern Vietnam",
    ticketPrice: "Free",
    openingHours: "Daily 5:00 AM - 7:00 PM",
    address: "Sam Mountain, Chau Doc",
    culturalSignificance: "Annual pilgrimage attracts millions of Vietnamese seeking blessings from Lady Xu",
    historicalBackground: "Built in 1820s around statue found by local villagers. Lady Xu considered protective goddess of southern Vietnam. Temple rebuilt multiple times, current structure from 1972. Central to Vietnamese folk religion."
  },
  {
    nameKey: "Tay An Pagoda",
    category: "Temple",
    destinationId: 16,
    descriptionKey: "Colorful Buddhist temple known for over 200 statues depicting Buddhist and Vietnamese folk characters",
    ticketPrice: "Free",
    openingHours: "Daily 5:00 AM - 6:00 PM",
    address: "Sam Mountain, Chau Doc",
    culturalSignificance: "Unique fusion of Buddhism with Vietnamese folk religion and historical figures",
    historicalBackground: "Built 1847 by Buddhist monk from Fujian province. Features statues of Buddhist deities alongside Vietnamese historical heroes and mythological characters. Represents religious syncretism in Mekong Delta."
  },
  {
    nameKey: "Chau Doc Floating Village",
    category: "Cultural",
    destinationId: 16,
    descriptionKey: "Traditional Vietnamese and Cham fishing village with houses built on stilts over Bassac River",
    ticketPrice: "Boat tour 80,000 VND",
    openingHours: "Daily 7:00 AM - 5:00 PM",
    address: "Bassac River, Chau Doc",
    culturalSignificance: "Traditional river lifestyle maintained by Vietnamese and Cham ethnic minority communities",
    historicalBackground: "Floating villages existed for centuries, adapted to Mekong River floods. Mix of Vietnamese and Cham Muslim communities practicing traditional fishing and fish farming under houses."
  },
  {
    nameKey: "Sam Mountain",
    category: "Viewpoint",
    destinationId: 16,
    descriptionKey: "Sacred mountain offering panoramic views of Mekong Delta and Cambodian border",
    ticketPrice: "Free",
    openingHours: "Daily 5:00 AM - 6:00 PM",
    address: "Sam Mountain, Chau Doc",
    culturalSignificance: "Sacred site with multiple temples, represents spiritual significance in flat delta landscape",
    historicalBackground: "Only significant mountain in Mekong Delta, considered sacred by Vietnamese and Khmer people. Features caves, temples, and tombs. Strategic location near Cambodian border with historical importance."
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