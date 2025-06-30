import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.SUPABASE_DATABASE_URL || process.env.DATABASE_URL
});

const newAttractions = [
  // HO CHI MINH CITY - Museums and Viewpoints
  {
    nameKey: "Skydeck Bitexco Tower",
    category: "Viewpoint",
    destinationId: 1,
    descriptionKey: "49th floor observation deck offering 360-degree panoramic views of Ho Chi Minh City skyline",
    ticketPrice: "200,000 VND",
    openingHours: "Daily 9:30 AM - 9:30 PM",
    address: "36 Ho Tung Mau, Ben Nghe, District 1",
    rating: "4.3",
    culturalSignificance: "Tallest building in Vietnam offering breathtaking city views from 178 meters high",
    historicalBackground: "Completed in 2010, Bitexco Financial Tower stands 262.5 meters tall and was designed by Carlos Zapata. The building's lotus flower-inspired design represents Vietnamese culture and rapid modernization."
  },
  {
    nameKey: "Museum of Vietnamese History",
    category: "Museum", 
    destinationId: 1,
    descriptionKey: "Comprehensive museum covering Vietnamese history from prehistoric times to 1945",
    ticketPrice: "15,000 VND",
    openingHours: "Tuesday-Sunday 8:00 AM - 11:30 AM, 1:30 PM - 5:00 PM",
    address: "2 Nguyen Binh Khiem, District 1",
    rating: "4.2",
    culturalSignificance: "Houses the largest collection of Vietnamese historical artifacts and cultural treasures",
    historicalBackground: "Built in 1929 by French architect Auguste Delaval in Indochinese architectural style. Originally called Blanchard de la Brosse Museum, it showcases 4,000 years of Vietnamese civilization."
  },

  // HANOI - Museums and Historical Sites
  {
    nameKey: "Vietnam Museum of Ethnology",
    category: "Museum",
    destinationId: 2,
    descriptionKey: "Premier museum showcasing cultural diversity of Vietnam's 54 ethnic groups",
    ticketPrice: "40,000 VND", 
    openingHours: "Tuesday-Sunday 8:30 AM - 5:30 PM",
    address: "Nguyen Van Huyen, Cau Giay, Hanoi",
    rating: "4.6",
    culturalSignificance: "UNESCO-supported museum preserving ethnic minority cultures and traditional crafts",
    historicalBackground: "Established 1997 through Vietnam-France cooperation. Features authentic traditional houses from ethnic minorities and extensive artifact collections documenting cultural heritage."
  },
  {
    nameKey: "Imperial Citadel of Thang Long",
    category: "Historical",
    destinationId: 2,
    descriptionKey: "UNESCO World Heritage site revealing 1,300 years of Vietnamese imperial history",
    ticketPrice: "30,000 VND",
    openingHours: "Tuesday-Sunday 8:00 AM - 5:00 PM", 
    address: "19C Hoang Dieu, Ba Dinh, Hanoi",
    rating: "4.4",
    culturalSignificance: "Archaeological site revealing continuous Vietnamese political center from 7th century",
    historicalBackground: "Built 1010 by Ly Dynasty, served as imperial capital for 13 consecutive dynasties over 8 centuries. Archaeological excavations reveal Chinese, Vietnamese, and French colonial layers."
  },
  {
    nameKey: "Lotte Tower Observation Deck",
    category: "Viewpoint",
    destinationId: 2,
    descriptionKey: "65th floor observation deck with panoramic views of Hanoi from Vietnam's second tallest building",
    ticketPrice: "230,000 VND",
    openingHours: "Daily 10:00 AM - 10:00 PM",
    address: "54 Lieu Giai, Ba Dinh, Hanoi",
    rating: "4.5",
    culturalSignificance: "Modern architectural landmark representing Hanoi's rapid urban development",
    historicalBackground: "Completed 2014, stands 272 meters tall. Korean-invested project symbolizing Vietnam-Korea economic cooperation and Hanoi's emergence as modern capital."
  },

  // SAPA - Mountains and Viewpoints  
  {
    nameKey: "Fansipan Summit",
    category: "Viewpoint",
    destinationId: 5,
    descriptionKey: "Summit of Vietnam's highest mountain at 3,147 meters, accessible by cable car system",
    ticketPrice: "750,000 VND",
    openingHours: "Daily 7:15 AM - 5:30 PM",
    address: "Hoang Lien Son National Park, Sapa",
    rating: "4.7",
    culturalSignificance: "Sacred mountain to local ethnic minorities, pilgrimage destination for Vietnamese",
    historicalBackground: "First climbed by French explorer in 1905. Called 'Roof of Indochina' by French colonists. Cable car system opened 2016, making summit accessible to general public."
  },

  // DA NANG - Modern Viewpoints
  {
    nameKey: "Ba Na Hills Golden Bridge",
    category: "Viewpoint", 
    destinationId: 6,
    descriptionKey: "Famous golden pedestrian bridge held up by giant stone hands with mountain views",
    ticketPrice: "750,000 VND",
    openingHours: "Daily 7:00 AM - 10:00 PM",
    address: "An Son Village, Hoa Vang, Da Nang",
    rating: "4.8",
    culturalSignificance: "Viral social media destination representing Vietnam's creative tourism development",
    historicalBackground: "Opened 2018, designed to appear ancient but completely modern construction. Built by local artisans, became international sensation and symbol of Vietnam's innovative tourism."
  },

  // HUE - Royal Historical Sites
  {
    nameKey: "Royal Tombs Complex", 
    category: "Historical",
    destinationId: 7,
    descriptionKey: "Series of elaborate mausoleums of Nguyen Dynasty emperors along Perfume River",
    ticketPrice: "150,000 VND",
    openingHours: "Daily 7:00 AM - 5:30 PM",
    address: "Various locations along Perfume River, Hue",
    rating: "4.6",
    culturalSignificance: "Masterpieces of Vietnamese royal architecture reflecting Confucian ideals and feng shui",
    historicalBackground: "Built 1802-1945 during Nguyen Dynasty. Each tomb reflects emperor's personality and philosophy. Combines Vietnamese, Chinese, and French architectural influences."
  }
];

async function seedNewAttractions() {
  const client = await pool.connect();
  
  try {
    console.log('Starting to seed new attractions...');
    
    for (const attraction of newAttractions) {
      const insertQuery = `
        INSERT INTO attractions (
          "nameKey", category, "destinationId", "descriptionKey", 
          "ticketPrice", "openingHours", address, rating,
          "culturalSignificance", "historicalBackground", "createdAt"
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, NOW())
        ON CONFLICT ("nameKey", "destinationId") DO UPDATE SET
          category = EXCLUDED.category,
          "descriptionKey" = EXCLUDED."descriptionKey",
          "ticketPrice" = EXCLUDED."ticketPrice",
          "openingHours" = EXCLUDED."openingHours",
          address = EXCLUDED.address,
          rating = EXCLUDED.rating,
          "culturalSignificance" = EXCLUDED."culturalSignificance",
          "historicalBackground" = EXCLUDED."historicalBackground"
      `;
      
      await client.query(insertQuery, [
        attraction.nameKey,
        attraction.category,
        attraction.destinationId,
        attraction.descriptionKey,
        attraction.ticketPrice,
        attraction.openingHours,
        attraction.address,
        attraction.rating,
        attraction.culturalSignificance,
        attraction.historicalBackground
      ]);
      
      console.log(`Added attraction: ${attraction.nameKey}`);
    }
    
    console.log('Successfully seeded all new attractions!');
    
    // Verify the seeding
    const countQuery = 'SELECT COUNT(*) as count FROM attractions';
    const result = await client.query(countQuery);
    console.log(`Total attractions in database: ${result.rows[0].count}`);
    
  } catch (error) {
    console.error('Error seeding attractions:', error);
  } finally {
    client.release();
    await pool.end();
  }
}

seedNewAttractions();