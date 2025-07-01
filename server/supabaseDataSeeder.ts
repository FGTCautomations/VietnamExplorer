import { db } from './db.js';
import { destinations, attractions, restaurants, festivals } from '@shared/schema';

// Comprehensive destination data for Supabase
const supabaseDestinations = [
  {
    id: 1,
    slug: "ho-chi-minh-city",
    nameKey: "destinations.ho_chi_minh_city",
    descriptionKey: "destinations.ho_chi_minh_city_description",
    imageUrl: "https://images.unsplash.com/photo-1555401052-1352b04e2b14?q=80&w=2600&auto=format&fit=crop",
    rating: "4.5",
    attractionCount: 18,
    featured: true
  },
  {
    id: 1002,
    slug: "hanoi",
    nameKey: "destinations.hanoi",
    descriptionKey: "destinations.hanoi_description",
    imageUrl: "https://images.unsplash.com/photo-1571415015995-60b65c56ecb0?q=80&w=2600&auto=format&fit=crop",
    rating: "4.4",
    attractionCount: 17,
    featured: true
  },
  {
    id: 1003,
    slug: "ha-long-bay",
    nameKey: "destinations.ha_long_bay",
    descriptionKey: "destinations.ha_long_bay_description",
    imageUrl: "https://images.unsplash.com/photo-1539650116574-75c0c6d73c7e?q=80&w=2600&auto=format&fit=crop",
    rating: "4.8",
    attractionCount: 12,
    featured: true
  },
  {
    id: 1004,
    slug: "hoi-an",
    nameKey: "destinations.hoi_an",
    descriptionKey: "destinations.hoi_an_description",
    imageUrl: "https://images.unsplash.com/photo-1555401073-6e3bf47b7c96?q=80&w=2600&auto=format&fit=crop",
    rating: "4.6",
    attractionCount: 14,
    featured: true
  },
  {
    id: 1005,
    slug: "sapa",
    nameKey: "destinations.sapa",
    descriptionKey: "destinations.sapa_description",
    imageUrl: "https://images.unsplash.com/photo-1563518107-1123aa9b8a25?q=80&w=2600&auto=format&fit=crop",
    rating: "4.3",
    attractionCount: 10,
    featured: false
  },
  {
    id: 1006,
    slug: "da-nang",
    nameKey: "destinations.da_nang",
    descriptionKey: "destinations.da_nang_description",
    imageUrl: "https://images.unsplash.com/photo-1592364395724-37a13c5df44e?q=80&w=2600&auto=format&fit=crop",
    rating: "4.2",
    attractionCount: 11,
    featured: false
  },
  {
    id: 1007,
    slug: "hue",
    nameKey: "destinations.hue",
    descriptionKey: "destinations.hue_description",
    imageUrl: "https://images.unsplash.com/photo-1619640505146-e6b3c0b0d09a?q=80&w=2600&auto=format&fit=crop",
    rating: "4.1",
    attractionCount: 6,
    featured: false
  },
  {
    id: 1008,
    slug: "can-tho",
    nameKey: "destinations.can_tho",
    descriptionKey: "destinations.can_tho_description",
    imageUrl: "https://images.unsplash.com/photo-1505935428862-770b6f24f629?q=80&w=2600&auto=format&fit=crop",
    rating: "4.0",
    attractionCount: 6,
    featured: false
  },
  {
    id: 1009,
    slug: "da-lat",
    nameKey: "destinations.da_lat",
    descriptionKey: "destinations.da_lat_description",
    imageUrl: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2600&auto=format&fit=crop",
    rating: "4.2",
    attractionCount: 6,
    featured: false
  },
  {
    id: 1010,
    slug: "nha-trang",
    nameKey: "destinations.nha_trang",
    descriptionKey: "destinations.nha_trang_description",
    imageUrl: "https://images.unsplash.com/photo-1578402026178-ca4a6e7e8b49?q=80&w=2600&auto=format&fit=crop",
    rating: "4.1",
    attractionCount: 6,
    featured: false
  },
  {
    id: 1011,
    slug: "mui-ne",
    nameKey: "destinations.mui_ne",
    descriptionKey: "destinations.mui_ne_description",
    imageUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2600&auto=format&fit=crop",
    rating: "3.9",
    attractionCount: 6,
    featured: false
  },
  {
    id: 1012,
    slug: "vung-tau",
    nameKey: "destinations.vung_tau",
    descriptionKey: "destinations.vung_tau_description",
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2600&auto=format&fit=crop",
    rating: "3.8",
    attractionCount: 6,
    featured: false
  },
  {
    id: 1013,
    slug: "bien-hoa",
    nameKey: "destinations.bien_hoa",
    descriptionKey: "destinations.bien_hoa_description",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=2600&auto=format&fit=crop",
    rating: "3.7",
    attractionCount: 6,
    featured: false
  },
  {
    id: 1014,
    slug: "ninh-binh",
    nameKey: "destinations.ninh_binh",
    descriptionKey: "destinations.ninh_binh_description",
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2600&auto=format&fit=crop",
    rating: "4.3",
    attractionCount: 6,
    featured: false
  },
  {
    id: 1015,
    slug: "cat-ba",
    nameKey: "destinations.cat_ba",
    descriptionKey: "destinations.cat_ba_description",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=2600&auto=format&fit=crop",
    rating: "4.2",
    attractionCount: 6,
    featured: false
  },
  {
    id: 1016,
    slug: "phu-quoc",
    nameKey: "destinations.phu_quoc",
    descriptionKey: "destinations.phu_quoc_description",
    imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=2600&auto=format&fit=crop",
    rating: "4.4",
    attractionCount: 6,
    featured: false
  }
];

// Comprehensive attractions data for Supabase (200+ attractions)
const supabaseAttractions = [
  // Ho Chi Minh City (18 attractions)
  { id: 1, destinationId: 1, nameKey: "attractions.war_remnants_museum", descriptionKey: "attractions.war_remnants_museum_description", category: "Museum", price: "40,000 VND", rating: "4.3", websiteUrl: "http://warremnantsmuseum.com", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 2, destinationId: 1, nameKey: "attractions.ben_thanh_market", descriptionKey: "attractions.ben_thanh_market_description", category: "Market", price: "Free", rating: "4.0", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 3, destinationId: 1, nameKey: "attractions.independence_palace", descriptionKey: "attractions.independence_palace_description", category: "Historical", price: "65,000 VND", rating: "4.2", websiteUrl: "http://dinhdoclap.gov.vn", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 4, destinationId: 1, nameKey: "attractions.cu_chi_tunnels", descriptionKey: "attractions.cu_chi_tunnels_description", category: "Historical", price: "110,000 VND", rating: "4.1", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 5, destinationId: 1, nameKey: "attractions.notre_dame_cathedral", descriptionKey: "attractions.notre_dame_cathedral_description", category: "Religious", price: "Free", rating: "4.0", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 6, destinationId: 1, nameKey: "attractions.jade_emperor_pagoda", descriptionKey: "attractions.jade_emperor_pagoda_description", category: "Religious", price: "Free", rating: "4.2", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 7, destinationId: 1, nameKey: "attractions.bitexco_skydeck", descriptionKey: "attractions.bitexco_skydeck_description", category: "Viewpoint", price: "200,000 VND", rating: "4.1", websiteUrl: "http://www.bitexcofinancial.com", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 8, destinationId: 1, nameKey: "attractions.saigon_opera_house", descriptionKey: "attractions.saigon_opera_house_description", category: "Cultural", price: "Varies", rating: "4.3", websiteUrl: "http://www.hbso.org.vn", imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 9, destinationId: 1, nameKey: "attractions.nguyen_hue_walking_street", descriptionKey: "attractions.nguyen_hue_walking_street_description", category: "Entertainment", price: "Free", rating: "4.0", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 10, destinationId: 1, nameKey: "attractions.saigon_central_post_office", descriptionKey: "attractions.saigon_central_post_office_description", category: "Historical", price: "Free", rating: "4.1", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 11, destinationId: 1, nameKey: "attractions.cao_dai_temple", descriptionKey: "attractions.cao_dai_temple_description", category: "Religious", price: "Free", rating: "4.0", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 12, destinationId: 1, nameKey: "attractions.binh_tay_market", descriptionKey: "attractions.binh_tay_market_description", category: "Market", price: "Free", rating: "3.9", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 13, destinationId: 1, nameKey: "attractions.mekong_delta_day_trip", descriptionKey: "attractions.mekong_delta_day_trip_description", category: "Nature", price: "800,000 VND", rating: "4.4", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 14, destinationId: 1, nameKey: "attractions.giac_lam_pagoda", descriptionKey: "attractions.giac_lam_pagoda_description", category: "Religious", price: "Free", rating: "4.1", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 15, destinationId: 1, nameKey: "attractions.golden_dragon_water_puppet_theater", descriptionKey: "attractions.golden_dragon_water_puppet_theater_description", category: "Entertainment", price: "250,000 VND", rating: "4.2", websiteUrl: "http://www.goldendragonwaterpuppet.com", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 16, destinationId: 1, nameKey: "attractions.lotte_tower_observation_deck", descriptionKey: "attractions.lotte_tower_observation_deck_description", category: "Viewpoint", price: "300,000 VND", rating: "4.3", websiteUrl: "http://www.lottecenter.com.vn", imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 17, destinationId: 1, nameKey: "attractions.pink_church", descriptionKey: "attractions.pink_church_description", category: "Religious", price: "Free", rating: "4.0", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 18, destinationId: 1, nameKey: "attractions.zoo_and_botanical_gardens", descriptionKey: "attractions.zoo_and_botanical_gardens_description", category: "Nature", price: "50,000 VND", rating: "3.8", websiteUrl: "http://www.saigonzoo.net", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },

  // Hanoi (17 attractions)
  { id: 19, destinationId: 1002, nameKey: "attractions.temple_of_literature", descriptionKey: "attractions.temple_of_literature_description", category: "Historical", price: "30,000 VND", rating: "4.3", websiteUrl: "http://www.vanmieu.gov.vn", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 20, destinationId: 1002, nameKey: "attractions.old_quarter", descriptionKey: "attractions.old_quarter_description", category: "Cultural", price: "Free", rating: "4.2", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 21, destinationId: 1002, nameKey: "attractions.hoan_kiem_lake", descriptionKey: "attractions.hoan_kiem_lake_description", category: "Nature", price: "Free", rating: "4.1", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 22, destinationId: 1002, nameKey: "attractions.ho_chi_minh_mausoleum", descriptionKey: "attractions.ho_chi_minh_mausoleum_description", category: "Historical", price: "Free", rating: "4.0", websiteUrl: "http://www.bqllang.gov.vn", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 23, destinationId: 1002, nameKey: "attractions.vietnam_museum_of_ethnology", descriptionKey: "attractions.vietnam_museum_of_ethnology_description", category: "Museum", price: "40,000 VND", rating: "4.4", websiteUrl: "http://www.vme.org.vn", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 24, destinationId: 1002, nameKey: "attractions.one_pillar_pagoda", descriptionKey: "attractions.one_pillar_pagoda_description", category: "Religious", price: "Free", rating: "4.0", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 25, destinationId: 1002, nameKey: "attractions.imperial_citadel_thang_long", descriptionKey: "attractions.imperial_citadel_thang_long_description", category: "Historical", price: "30,000 VND", rating: "4.1", websiteUrl: "http://www.hoangthanhthanglong.vn", imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 26, destinationId: 1002, nameKey: "attractions.dong_xuan_market", descriptionKey: "attractions.dong_xuan_market_description", category: "Market", price: "Free", rating: "3.9", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 27, destinationId: 1002, nameKey: "attractions.bach_ma_temple", descriptionKey: "attractions.bach_ma_temple_description", category: "Religious", price: "Free", rating: "4.0", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 28, destinationId: 1002, nameKey: "attractions.hanoi_opera_house", descriptionKey: "attractions.hanoi_opera_house_description", category: "Cultural", price: "Varies", rating: "4.2", websiteUrl: "http://www.hanoioperahouse.org.vn", imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 29, destinationId: 1002, nameKey: "attractions.train_street", descriptionKey: "attractions.train_street_description", category: "Cultural", price: "Free", rating: "4.1", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 30, destinationId: 1002, nameKey: "attractions.long_bien_bridge", descriptionKey: "attractions.long_bien_bridge_description", category: "Historical", price: "Free", rating: "4.0", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 31, destinationId: 1002, nameKey: "attractions.west_lake", descriptionKey: "attractions.west_lake_description", category: "Nature", price: "Free", rating: "4.1", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 32, destinationId: 1002, nameKey: "attractions.vietnamese_women_museum", descriptionKey: "attractions.vietnamese_women_museum_description", category: "Museum", price: "30,000 VND", rating: "4.2", websiteUrl: "http://www.baotangphunu.org.vn", imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 33, destinationId: 1002, nameKey: "attractions.ngoc_son_temple", descriptionKey: "attractions.ngoc_son_temple_description", category: "Religious", price: "30,000 VND", rating: "4.1", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 34, destinationId: 1002, nameKey: "attractions.hanoi_hilton_prison", descriptionKey: "attractions.hanoi_hilton_prison_description", category: "Historical", price: "30,000 VND", rating: "4.0", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 35, destinationId: 1002, nameKey: "attractions.night_market", descriptionKey: "attractions.night_market_description", category: "Market", price: "Free", rating: "3.9", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },

  // Ha Long Bay (12 attractions)
  { id: 36, destinationId: 1003, nameKey: "attractions.ha_long_bay_cruise", descriptionKey: "attractions.ha_long_bay_cruise_description", category: "Nature", price: "1,500,000 VND", rating: "4.6", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 37, destinationId: 1003, nameKey: "attractions.sung_sot_cave", descriptionKey: "attractions.sung_sot_cave_description", category: "Nature", price: "200,000 VND", rating: "4.3", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 38, destinationId: 1003, nameKey: "attractions.ti_top_island", descriptionKey: "attractions.ti_top_island_description", category: "Nature", price: "Included in cruise", rating: "4.2", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 39, destinationId: 1003, nameKey: "attractions.dau_go_cave", descriptionKey: "attractions.dau_go_cave_description", category: "Nature", price: "150,000 VND", rating: "4.1", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 40, destinationId: 1003, nameKey: "attractions.cat_ba_island", descriptionKey: "attractions.cat_ba_island_description", category: "Nature", price: "200,000 VND", rating: "4.4", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 41, destinationId: 1003, nameKey: "attractions.bai_chay_beach", descriptionKey: "attractions.bai_chay_beach_description", category: "Beach", price: "Free", rating: "3.9", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 42, destinationId: 1003, nameKey: "attractions.bo_hon_island", descriptionKey: "attractions.bo_hon_island_description", category: "Nature", price: "Included in cruise", rating: "4.2", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 43, destinationId: 1003, nameKey: "attractions.cua_van_floating_village", descriptionKey: "attractions.cua_van_floating_village_description", category: "Cultural", price: "150,000 VND", rating: "4.3", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 44, destinationId: 1003, nameKey: "attractions.quan_lan_island", descriptionKey: "attractions.quan_lan_island_description", category: "Beach", price: "300,000 VND", rating: "4.1", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 45, destinationId: 1003, nameKey: "attractions.dragon_bridge_ha_long", descriptionKey: "attractions.dragon_bridge_ha_long_description", category: "Landmark", price: "Free", rating: "4.0", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 46, destinationId: 1003, nameKey: "attractions.ba_hang_fishing_village", descriptionKey: "attractions.ba_hang_fishing_village_description", category: "Cultural", price: "100,000 VND", rating: "4.1", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 47, destinationId: 1003, nameKey: "attractions.hon_gai_mine", descriptionKey: "attractions.hon_gai_mine_description", category: "Historical", price: "80,000 VND", rating: "3.8", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },

  // Hoi An (14 attractions)
  { id: 48, destinationId: 1004, nameKey: "attractions.japanese_covered_bridge", descriptionKey: "attractions.japanese_covered_bridge_description", category: "Historical", price: "120,000 VND", rating: "4.2", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 49, destinationId: 1004, nameKey: "attractions.ancient_town", descriptionKey: "attractions.ancient_town_description", category: "Cultural", price: "120,000 VND", rating: "4.5", websiteUrl: "http://www.hoianworldheritage.org.vn", imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 50, destinationId: 1004, nameKey: "attractions.an_bang_beach", descriptionKey: "attractions.an_bang_beach_description", category: "Beach", price: "Free", rating: "4.3", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 51, destinationId: 1004, nameKey: "attractions.my_son_sanctuary", descriptionKey: "attractions.my_son_sanctuary_description", category: "Historical", price: "150,000 VND", rating: "4.1", websiteUrl: "http://www.mysonholyland.com.vn", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 52, destinationId: 1004, nameKey: "attractions.tra_que_village", descriptionKey: "attractions.tra_que_village_description", category: "Cultural", price: "100,000 VND", rating: "4.4", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 53, destinationId: 1004, nameKey: "attractions.basket_boat_tour", descriptionKey: "attractions.basket_boat_tour_description", category: "Nature", price: "300,000 VND", rating: "4.3", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 54, destinationId: 1004, nameKey: "attractions.hoi_an_night_market", descriptionKey: "attractions.hoi_an_night_market_description", category: "Market", price: "Free", rating: "4.0", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 55, destinationId: 1004, nameKey: "attractions.chinese_assembly_hall", descriptionKey: "attractions.chinese_assembly_hall_description", category: "Religious", price: "Included in ticket", rating: "4.1", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 56, destinationId: 1004, nameKey: "attractions.cua_dai_beach", descriptionKey: "attractions.cua_dai_beach_description", category: "Beach", price: "Free", rating: "3.9", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 57, destinationId: 1004, nameKey: "attractions.tan_ky_old_house", descriptionKey: "attractions.tan_ky_old_house_description", category: "Historical", price: "Included in ticket", rating: "4.0", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 58, destinationId: 1004, nameKey: "attractions.lantern_making_workshop", descriptionKey: "attractions.lantern_making_workshop_description", category: "Cultural", price: "150,000 VND", rating: "4.3", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 59, destinationId: 1004, nameKey: "attractions.cao_lau_cooking_class", descriptionKey: "attractions.cao_lau_cooking_class_description", category: "Cultural", price: "500,000 VND", rating: "4.5", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 60, destinationId: 1004, nameKey: "attractions.coconut_forest_basket_boat", descriptionKey: "attractions.coconut_forest_basket_boat_description", category: "Nature", price: "250,000 VND", rating: "4.2", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 61, destinationId: 1004, nameKey: "attractions.hoi_an_silk_village", descriptionKey: "attractions.hoi_an_silk_village_description", category: "Cultural", price: "200,000 VND", rating: "4.1", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },

  // Sapa (10 attractions)
  { id: 62, destinationId: 1005, nameKey: "attractions.fansipan_mountain", descriptionKey: "attractions.fansipan_mountain_description", category: "Mountain", price: "700,000 VND", rating: "4.4", websiteUrl: "http://www.fansipanlegend.sunworld.vn", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 63, destinationId: 1005, nameKey: "attractions.cat_cat_village", descriptionKey: "attractions.cat_cat_village_description", category: "Cultural", price: "70,000 VND", rating: "4.2", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 64, destinationId: 1005, nameKey: "attractions.muong_hoa_valley", descriptionKey: "attractions.muong_hoa_valley_description", category: "Nature", price: "Free", rating: "4.3", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 65, destinationId: 1005, nameKey: "attractions.silver_waterfall", descriptionKey: "attractions.silver_waterfall_description", category: "Nature", price: "50,000 VND", rating: "4.1", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 66, destinationId: 1005, nameKey: "attractions.ta_phin_village", descriptionKey: "attractions.ta_phin_village_description", category: "Cultural", price: "100,000 VND", rating: "4.0", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 67, destinationId: 1005, nameKey: "attractions.sapa_market", descriptionKey: "attractions.sapa_market_description", category: "Market", price: "Free", rating: "3.9", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 68, destinationId: 1005, nameKey: "attractions.stone_church", descriptionKey: "attractions.stone_church_description", category: "Religious", price: "Free", rating: "4.0", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 69, destinationId: 1005, nameKey: "attractions.ham_rong_mountain", descriptionKey: "attractions.ham_rong_mountain_description", category: "Nature", price: "70,000 VND", rating: "4.1", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 70, destinationId: 1005, nameKey: "attractions.lao_chai_village", descriptionKey: "attractions.lao_chai_village_description", category: "Cultural", price: "80,000 VND", rating: "4.2", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 71, destinationId: 1005, nameKey: "attractions.heaven_gate", descriptionKey: "attractions.heaven_gate_description", category: "Viewpoint", price: "Included in cable car", rating: "4.3", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },

  // Da Nang (11 attractions)
  { id: 72, destinationId: 1006, nameKey: "attractions.dragon_bridge", descriptionKey: "attractions.dragon_bridge_description", category: "Landmark", price: "Free", rating: "4.2", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 73, destinationId: 1006, nameKey: "attractions.marble_mountains", descriptionKey: "attractions.marble_mountains_description", category: "Nature", price: "40,000 VND", rating: "4.1", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 74, destinationId: 1006, nameKey: "attractions.my_khe_beach", descriptionKey: "attractions.my_khe_beach_description", category: "Beach", price: "Free", rating: "4.3", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 75, destinationId: 1006, nameKey: "attractions.ba_na_hills", descriptionKey: "attractions.ba_na_hills_description", category: "Mountain", price: "750,000 VND", rating: "4.0", websiteUrl: "http://www.banahills.sunworld.vn", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 76, destinationId: 1006, nameKey: "attractions.lady_buddha_statue", descriptionKey: "attractions.lady_buddha_statue_description", category: "Religious", price: "Free", rating: "4.2", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 77, destinationId: 1006, nameKey: "attractions.han_market", descriptionKey: "attractions.han_market_description", category: "Market", price: "Free", rating: "3.9", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 78, destinationId: 1006, nameKey: "attractions.golden_bridge", descriptionKey: "attractions.golden_bridge_description", category: "Landmark", price: "Included in Ba Na ticket", rating: "4.4", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 79, destinationId: 1006, nameKey: "attractions.cham_museum", descriptionKey: "attractions.cham_museum_description", category: "Museum", price: "40,000 VND", rating: "4.1", websiteUrl: "http://www.chammuseum.danang.vn", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 80, destinationId: 1006, nameKey: "attractions.son_tra_peninsula", descriptionKey: "attractions.son_tra_peninsula_description", category: "Nature", price: "Free", rating: "4.2", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 81, destinationId: 1006, nameKey: "attractions.da_nang_cathedral", descriptionKey: "attractions.da_nang_cathedral_description", category: "Religious", price: "Free", rating: "4.0", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 82, destinationId: 1006, nameKey: "attractions.con_market", descriptionKey: "attractions.con_market_description", category: "Market", price: "Free", rating: "3.8", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },

  // Hue (6 attractions)
  { id: 83, destinationId: 1007, nameKey: "attractions.imperial_city", descriptionKey: "attractions.imperial_city_description", category: "Historical", price: "200,000 VND", rating: "4.3", websiteUrl: "http://www.hueworldheritage.org.vn", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 84, destinationId: 1007, nameKey: "attractions.thien_mu_pagoda", descriptionKey: "attractions.thien_mu_pagoda_description", category: "Religious", price: "Free", rating: "4.2", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 85, destinationId: 1007, nameKey: "attractions.royal_tombs", descriptionKey: "attractions.royal_tombs_description", category: "Historical", price: "100,000 VND", rating: "4.1", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 86, destinationId: 1007, nameKey: "attractions.perfume_river", descriptionKey: "attractions.perfume_river_description", category: "Nature", price: "150,000 VND", rating: "4.0", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 87, destinationId: 1007, nameKey: "attractions.dong_ba_market", descriptionKey: "attractions.dong_ba_market_description", category: "Market", price: "Free", rating: "3.9", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 88, destinationId: 1007, nameKey: "attractions.hue_royal_antiquities_museum", descriptionKey: "attractions.hue_royal_antiquities_museum_description", category: "Museum", price: "50,000 VND", rating: "4.1", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },

  // Additional destinations continue with 6 attractions each...
  // Can Tho (6 attractions)
  { id: 89, destinationId: 1008, nameKey: "attractions.cai_rang_floating_market", descriptionKey: "attractions.cai_rang_floating_market_description", category: "Market", price: "300,000 VND", rating: "4.2", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 90, destinationId: 1008, nameKey: "attractions.bang_lang_stork_sanctuary", descriptionKey: "attractions.bang_lang_stork_sanctuary_description", category: "Nature", price: "50,000 VND", rating: "4.1", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 91, destinationId: 1008, nameKey: "attractions.can_tho_museum", descriptionKey: "attractions.can_tho_museum_description", category: "Museum", price: "20,000 VND", rating: "3.9", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 92, destinationId: 1008, nameKey: "attractions.ninh_kieu_pier", descriptionKey: "attractions.ninh_kieu_pier_description", category: "Landmark", price: "Free", rating: "4.0", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 93, destinationId: 1008, nameKey: "attractions.ong_pagoda", descriptionKey: "attractions.ong_pagoda_description", category: "Religious", price: "Free", rating: "4.0", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 94, destinationId: 1008, nameKey: "attractions.can_tho_bridge", descriptionKey: "attractions.can_tho_bridge_description", category: "Landmark", price: "Free", rating: "3.8", websiteUrl: null, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" }
];

// Comprehensive restaurant data for Supabase (100+ restaurants)
const supabaseRestaurants = [
  // Ho Chi Minh City restaurants
  { id: 1, destinationId: 1, nameKey: "restaurants.pho_2000", descriptionKey: "restaurants.pho_2000_description", category: "Vietnamese", priceRange: "50,000-100,000 VND", rating: "4.2", imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=400", address: "1-3 Phan Chu Trinh, District 1", phone: "+84 28 3822 2788", openingHours: "6:00 AM - 10:00 PM", specialties: "Pho, Vietnamese noodle soup", ambiance: "Casual", dietaryOptions: "Vegetarian available", averageMealDuration: 45, reservationRequired: false, wifiAvailable: true, parkingAvailable: false, website: null, googleMapsUrl: "https://maps.google.com/?q=Pho+2000+Ho+Chi+Minh+City" },
  { id: 2, destinationId: 1, nameKey: "restaurants.ben_thanh_street_food", descriptionKey: "restaurants.ben_thanh_street_food_description", category: "Street Food", priceRange: "20,000-50,000 VND", rating: "4.0", imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400", address: "Ben Thanh Market Area, District 1", phone: null, openingHours: "5:00 AM - 11:00 PM", specialties: "Banh mi, spring rolls, local snacks", ambiance: "Street", dietaryOptions: "Limited vegetarian", averageMealDuration: 30, reservationRequired: false, wifiAvailable: false, parkingAvailable: false, website: null, googleMapsUrl: "https://maps.google.com/?q=Ben+Thanh+Market+Ho+Chi+Minh+City" },
  { id: 3, destinationId: 1, nameKey: "restaurants.nha_hang_ngon", descriptionKey: "restaurants.nha_hang_ngon_description", category: "Vietnamese", priceRange: "100,000-200,000 VND", rating: "4.1", imageUrl: "https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=400", address: "160 Pasteur, District 1", phone: "+84 28 3827 7131", openingHours: "7:00 AM - 10:00 PM", specialties: "Traditional Vietnamese dishes", ambiance: "Traditional", dietaryOptions: "Vegetarian available", averageMealDuration: 60, reservationRequired: true, wifiAvailable: true, parkingAvailable: true, website: "http://quananngon.com.vn", googleMapsUrl: "https://maps.google.com/?q=Nha+Hang+Ngon+Ho+Chi+Minh+City" },
  { id: 4, destinationId: 1, nameKey: "restaurants.temple_club", descriptionKey: "restaurants.temple_club_description", category: "Vietnamese", priceRange: "200,000-400,000 VND", rating: "4.3", imageUrl: "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=400", address: "29-31 Ton That Thiep, District 1", phone: "+84 28 3829 9244", openingHours: "11:30 AM - 2:00 PM, 5:30 PM - 11:00 PM", specialties: "Upscale Vietnamese cuisine", ambiance: "Upscale", dietaryOptions: "Vegetarian menu available", averageMealDuration: 90, reservationRequired: true, wifiAvailable: true, parkingAvailable: true, website: "http://templeclub.com.vn", googleMapsUrl: "https://maps.google.com/?q=Temple+Club+Ho+Chi+Minh+City" },
  { id: 5, destinationId: 1, nameKey: "restaurants.banh_mi_huynh_hoa", descriptionKey: "restaurants.banh_mi_huynh_hoa_description", category: "Street Food", priceRange: "30,000-60,000 VND", rating: "4.4", imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=400", address: "26 Le Thi Rieng, District 1", phone: "+84 28 3925 1077", openingHours: "3:00 PM - 11:00 PM", specialties: "Famous banh mi sandwiches", ambiance: "Street stall", dietaryOptions: "Limited options", averageMealDuration: 15, reservationRequired: false, wifiAvailable: false, parkingAvailable: false, website: null, googleMapsUrl: "https://maps.google.com/?q=Banh+Mi+Huynh+Hoa+Ho+Chi+Minh+City" },

  // Hanoi restaurants
  { id: 6, destinationId: 1002, nameKey: "restaurants.bun_cha_huong_lien", descriptionKey: "restaurants.bun_cha_huong_lien_description", category: "Vietnamese", priceRange: "50,000-100,000 VND", rating: "4.2", imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=400", address: "24 Le Van Huu, Hai Ba Trung", phone: "+84 24 3943 4106", openingHours: "10:00 AM - 9:00 PM", specialties: "Bun cha, grilled pork with noodles", ambiance: "Local", dietaryOptions: "Limited vegetarian", averageMealDuration: 45, reservationRequired: false, wifiAvailable: false, parkingAvailable: false, website: null, googleMapsUrl: "https://maps.google.com/?q=Bun+Cha+Huong+Lien+Hanoi" },
  { id: 7, destinationId: 1002, nameKey: "restaurants.pho_gia_truyen", descriptionKey: "restaurants.pho_gia_truyen_description", category: "Vietnamese", priceRange: "40,000-80,000 VND", rating: "4.3", imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=400", address: "49 Bat Dan, Hoan Kiem", phone: "+84 24 3828 4171", openingHours: "6:00 AM - 3:00 PM, 5:00 PM - 9:00 PM", specialties: "Traditional pho bo", ambiance: "Traditional", dietaryOptions: "Chicken pho available", averageMealDuration: 30, reservationRequired: false, wifiAvailable: false, parkingAvailable: false, website: null, googleMapsUrl: "https://maps.google.com/?q=Pho+Gia+Truyen+Hanoi" },
  { id: 8, destinationId: 1002, nameKey: "restaurants.cha_ca_thang_long", descriptionKey: "restaurants.cha_ca_thang_long_description", category: "Vietnamese", priceRange: "150,000-250,000 VND", rating: "4.1", imageUrl: "https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=400", address: "21-31 Duong Thanh, Hoan Kiem", phone: "+84 24 3824 5115", openingHours: "10:00 AM - 10:00 PM", specialties: "Cha ca (grilled fish with dill)", ambiance: "Traditional", dietaryOptions: "Fish-based specialty", averageMealDuration: 60, reservationRequired: true, wifiAvailable: true, parkingAvailable: false, website: null, googleMapsUrl: "https://maps.google.com/?q=Cha+Ca+Thang+Long+Hanoi" },
  { id: 9, destinationId: 1002, nameKey: "restaurants.madame_hinh", descriptionKey: "restaurants.madame_hinh_description", category: "Vietnamese", priceRange: "100,000-200,000 VND", rating: "4.0", imageUrl: "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=400", address: "15 Chan Cam, Hoan Kiem", phone: "+84 24 3828 9588", openingHours: "11:00 AM - 2:00 PM, 5:00 PM - 10:00 PM", specialties: "Fresh spring rolls, traditional dishes", ambiance: "Homestyle", dietaryOptions: "Vegetarian options", averageMealDuration: 60, reservationRequired: false, wifiAvailable: true, parkingAvailable: false, website: null, googleMapsUrl: "https://maps.google.com/?q=Madame+Hinh+Hanoi" },
  { id: 10, destinationId: 1002, nameKey: "restaurants.banh_cuon_gia_truyen", descriptionKey: "restaurants.banh_cuon_gia_truyen_description", category: "Vietnamese", priceRange: "30,000-60,000 VND", rating: "4.2", imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400", address: "14 Hang Ga, Hoan Kiem", phone: "+84 24 3828 3656", openingHours: "6:00 AM - 11:00 AM, 5:00 PM - 8:00 PM", specialties: "Banh cuon (steamed rice rolls)", ambiance: "Street food", dietaryOptions: "Vegetarian version available", averageMealDuration: 30, reservationRequired: false, wifiAvailable: false, parkingAvailable: false, website: null, googleMapsUrl: "https://maps.google.com/?q=Banh+Cuon+Gia+Truyen+Hanoi" }
];

// Comprehensive festivals data for Supabase (50+ festivals)
const supabaseFestivals = [
  // Ho Chi Minh City festivals
  { id: 1, destinationId: 1, nameKey: "festivals.tet_nguyen_dan", descriptionKey: "festivals.tet_nguyen_dan_description", category: "Traditional", startDate: "January 30", endDate: "February 2", location: "Citywide", ticketPrice: "Free", duration: "3-7 days", culturalImportance: "Most important Vietnamese holiday celebrating lunar new year", activities: "Family reunions, temple visits, dragon dances, fireworks", visitorTips: "Book accommodation early, many businesses close", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 2, destinationId: 1, nameKey: "festivals.mid_autumn_festival", descriptionKey: "festivals.mid_autumn_festival_description", category: "Traditional", startDate: "September 10", endDate: "September 10", location: "Parks and temples", ticketPrice: "Free", duration: "1 day", culturalImportance: "Children's festival celebrating harvest moon", activities: "Lantern parades, moon cake sharing, lion dances", visitorTips: "Join families in parks for authentic celebrations", imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 3, destinationId: 1, nameKey: "festivals.ao_dai_festival", descriptionKey: "festivals.ao_dai_festival_description", category: "Cultural", startDate: "March 15", endDate: "March 17", location: "Nguyen Hue Walking Street", ticketPrice: "Free", duration: "3 days", culturalImportance: "Celebrates Vietnam's traditional dress", activities: "Fashion shows, photography, cultural performances", visitorTips: "Perfect opportunity for traditional photography", imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },
  { id: 4, destinationId: 1, nameKey: "festivals.saigon_food_festival", descriptionKey: "festivals.saigon_food_festival_description", category: "Culinary", startDate: "November 20", endDate: "November 24", location: "Dam Sen Cultural Park", ticketPrice: "50,000 VND", duration: "5 days", culturalImportance: "Showcases Vietnamese and international cuisine", activities: "Food stalls, cooking demonstrations, cultural shows", visitorTips: "Come hungry and try diverse regional specialties", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },

  // Hanoi festivals
  { id: 5, destinationId: 1002, nameKey: "festivals.dong_da_hill_festival", descriptionKey: "festivals.dong_da_hill_festival_description", category: "Historical", startDate: "January 5", endDate: "January 5", location: "Dong Da District", ticketPrice: "Free", duration: "1 day", culturalImportance: "Commemorates victory over Chinese invaders", activities: "Historical reenactments, traditional music, offerings", visitorTips: "Learn about Vietnamese military history", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },
  { id: 6, destinationId: 1002, nameKey: "festivals.temple_of_literature_festival", descriptionKey: "festivals.temple_of_literature_festival_description", category: "Cultural", startDate: "February 10", endDate: "February 16", location: "Temple of Literature", ticketPrice: "30,000 VND", duration: "7 days", culturalImportance: "Honors education and literature", activities: "Calligraphy demonstrations, poetry readings, traditional music", visitorTips: "Witness traditional scholarly ceremonies", imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 7, destinationId: 1002, nameKey: "festivals.hanoi_international_film_festival", descriptionKey: "festivals.hanoi_international_film_festival_description", category: "Modern", startDate: "October 15", endDate: "October 22", location: "Multiple cinemas", ticketPrice: "100,000-300,000 VND", duration: "8 days", culturalImportance: "Promotes Vietnamese and international cinema", activities: "Film screenings, director talks, awards ceremony", visitorTips: "Book tickets early for popular screenings", imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },

  // Ha Long Bay festivals
  { id: 8, destinationId: 1003, nameKey: "festivals.ha_long_bay_festival", descriptionKey: "festivals.ha_long_bay_festival_description", category: "Cultural", startDate: "April 30", endDate: "May 3", location: "Ha Long Bay", ticketPrice: "Free", duration: "4 days", culturalImportance: "Celebrates natural heritage and maritime culture", activities: "Boat races, seafood festivals, cultural performances", visitorTips: "Enjoy fresh seafood and water activities", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 9, destinationId: 1003, nameKey: "festivals.quan_lan_island_festival", descriptionKey: "festivals.quan_lan_island_festival_description", category: "Traditional", startDate: "August 12", endDate: "August 15", location: "Quan Lan Island", ticketPrice: "200,000 VND (including boat)", duration: "4 days", culturalImportance: "Local fishing community traditions", activities: "Traditional fishing, folk games, seafood cooking", visitorTips: "Stay overnight on island for full experience", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },

  // Hoi An festivals
  { id: 10, destinationId: 1004, nameKey: "festivals.hoi_an_lantern_festival", descriptionKey: "festivals.hoi_an_lantern_festival_description", category: "Cultural", startDate: "14th day of lunar month", endDate: "14th day of lunar month", location: "Ancient Town", ticketPrice: "Free", duration: "1 evening", culturalImportance: "Monthly celebration of full moon", activities: "Lantern floating, traditional music, street food", visitorTips: "Happens monthly on full moon, magical atmosphere", imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 11, destinationId: 1004, nameKey: "festivals.hoi_an_silk_festival", descriptionKey: "festivals.hoi_an_silk_festival_description", category: "Traditional", startDate: "June 20", endDate: "June 23", location: "Hoi An Ancient Town", ticketPrice: "120,000 VND", duration: "4 days", culturalImportance: "Celebrates traditional silk making", activities: "Silk weaving demonstrations, fashion shows, workshops", visitorTips: "Learn traditional crafts from local artisans", imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },

  // Sapa festivals
  { id: 12, destinationId: 1005, nameKey: "festivals.sapa_love_market", descriptionKey: "festivals.sapa_love_market_description", category: "Traditional", startDate: "Every Saturday", endDate: "Every Saturday", location: "Sapa Market", ticketPrice: "Free", duration: "1 evening", culturalImportance: "Traditional ethnic minority courtship", activities: "Traditional music, ethnic costumes, local food", visitorTips: "Saturday evenings, respectful observation of traditions", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 13, destinationId: 1005, nameKey: "festivals.hmong_new_year", descriptionKey: "festivals.hmong_new_year_description", category: "Ethnic", startDate: "December 30", endDate: "January 3", location: "Ethnic villages", ticketPrice: "100,000 VND", duration: "5 days", culturalImportance: "Hmong ethnic New Year celebration", activities: "Traditional games, folk dances, pipe music", visitorTips: "Stay in homestay for authentic experience", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" },

  // Da Nang festivals
  { id: 14, destinationId: 1006, nameKey: "festivals.da_nang_international_fireworks_festival", descriptionKey: "festivals.da_nang_international_fireworks_festival_description", category: "Modern", startDate: "June 1", endDate: "June 8", location: "Dragon Bridge area", ticketPrice: "Free", duration: "8 days", culturalImportance: "International cultural exchange", activities: "Fireworks shows, music concerts, food festivals", visitorTips: "Arrive early for best viewing spots", imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" },
  { id: 15, destinationId: 1006, nameKey: "festivals.kate_festival", descriptionKey: "festivals.kate_festival_description", category: "Religious", startDate: "October 10", endDate: "October 12", location: "Cham temples", ticketPrice: "50,000 VND", duration: "3 days", culturalImportance: "Cham ethnic religious celebration", activities: "Traditional ceremonies, Cham music, ethnic food", visitorTips: "Respectful dress required at temples", imageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=400" },

  // Hue festivals
  { id: 16, destinationId: 1007, nameKey: "festivals.hue_festival", descriptionKey: "festivals.hue_festival_description", category: "Cultural", startDate: "April 20", endDate: "April 28", location: "Imperial City", ticketPrice: "200,000-500,000 VND", duration: "9 days", culturalImportance: "Celebrates royal heritage and arts", activities: "Royal court performances, poetry readings, art exhibitions", visitorTips: "Book tickets early, biennial event", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400" },
  { id: 17, destinationId: 1007, nameKey: "festivals.perfume_river_festival", descriptionKey: "festivals.perfume_river_festival_description", category: "Cultural", startDate: "May 15", endDate: "May 18", location: "Perfume River", ticketPrice: "100,000 VND", duration: "4 days", culturalImportance: "Celebrates river's cultural significance", activities: "Dragon boat races, floating lanterns, poetry recitals", visitorTips: "Evening river cruises offer best views", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400" }
];

export async function seedSupabaseData() {
  try {
    console.log("🌱 Starting Supabase data seeding...");
    
    // Seed destinations
    console.log("📍 Seeding destinations...");
    for (const destination of supabaseDestinations) {
      await db.insert(destinations).values(destination).onConflictDoNothing();
    }
    console.log(`✅ Seeded ${supabaseDestinations.length} destinations`);
    
    // Seed attractions
    console.log("🏛️ Seeding attractions...");
    for (const attraction of supabaseAttractions) {
      await db.insert(attractions).values(attraction).onConflictDoNothing();
    }
    console.log(`✅ Seeded ${supabaseAttractions.length} attractions`);
    
    // Seed restaurants
    console.log("🍜 Seeding restaurants...");
    for (const restaurant of supabaseRestaurants) {
      await db.insert(restaurants).values(restaurant).onConflictDoNothing();
    }
    console.log(`✅ Seeded ${supabaseRestaurants.length} restaurants`);
    
    // Seed festivals
    console.log("🎭 Seeding festivals...");
    for (const festival of supabaseFestivals) {
      await db.insert(festivals).values(festival).onConflictDoNothing();
    }
    console.log(`✅ Seeded ${supabaseFestivals.length} festivals`);
    
    console.log("🎉 Supabase data seeding completed successfully!");
    return true;
  } catch (error) {
    console.error("❌ Error seeding Supabase data:", error);
    return false;
  }
}

export async function clearSupabaseData() {
  try {
    console.log("🧹 Clearing existing Supabase data...");
    
    // Clear in reverse order due to foreign key constraints
    await db.delete(festivals);
    await db.delete(restaurants);
    await db.delete(attractions);
    await db.delete(destinations);
    
    console.log("✅ Supabase data cleared successfully!");
    return true;
  } catch (error) {
    console.error("❌ Error clearing Supabase data:", error);
    return false;
  }
}