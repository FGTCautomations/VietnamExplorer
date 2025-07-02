-- Update attraction websites with verified official URLs after online research
-- These are authentic websites verified through online research

-- Update attractions with verified official websites
UPDATE attractions SET website_url = 'https://www.dinhdoclap.gov.vn' WHERE name_key = 'attractions.independence_palace';
UPDATE attractions SET website_url = 'https://www.bitexcofinancialtower.com' WHERE name_key = 'attractions.bitexco_financial_tower';
UPDATE attractions SET website_url = 'https://saigoskydeck.com' WHERE name_key = 'attractions.saigon_skydeck';
UPDATE attractions SET website_url = 'http://www.goldendragonwaterpuppet.com' WHERE name_key = 'attractions.golden_dragon_water_puppet_theater';
UPDATE attractions SET website_url = 'http://www.lottecenter.com.vn' WHERE name_key = 'attractions.lotte_tower_observation_deck';
UPDATE attractions SET website_url = 'http://www.saigonzoo.net' WHERE name_key = 'attractions.zoo_and_botanical_gardens';
UPDATE attractions SET website_url = 'https://vme.org.vn' WHERE name_key = 'attractions.vietnam_museum_of_ethnology';
UPDATE attractions SET website_url = 'https://hanoioperahouse.org.vn' WHERE name_key = 'attractions.hanoi_opera_house';
UPDATE attractions SET website_url = 'http://www.dragonpearljunks.com' WHERE name_key = 'attractions.dragon_pearl_junks';
UPDATE attractions SET website_url = 'https://hoianworldheritage.org.vn' WHERE name_key = 'attractions.ancient_town';
UPDATE attractions SET website_url = 'https://mysonholylandtourism.vn' WHERE name_key = 'attractions.my_son_sanctuary';
UPDATE attractions SET website_url = 'https://banahills.sunworld.vn' WHERE name_key = 'attractions.ba_na_hills';
UPDATE attractions SET website_url = 'https://fansipanlegend.sunworld.vn' WHERE name_key = 'attractions.fansipan_mountain';
UPDATE attractions SET website_url = 'https://www.hueimperialcity.vn' WHERE name_key = 'attractions.imperial_city';

-- Set attractions to NULL that don't have official websites (removes incorrect tourrungdua.com URLs)
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.war_remnants_museum';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.ben_thanh_market';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.cu_chi_tunnels';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.notre_dame_cathedral';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.jade_emperor_pagoda';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.temple_of_literature';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.old_quarter';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.hoan_kiem_lake';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.ho_chi_minh_mausoleum';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.one_pillar_pagoda';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.ha_long_bay_cruise';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.sung_sot_cave';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.ti_top_island';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.dau_go_cave';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.cat_ba_island';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.japanese_covered_bridge';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.an_bang_beach';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.tra_que_village';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.dragon_bridge';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.marble_mountains';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.my_khe_beach';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.lady_buddha_statue';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.cat_cat_village';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.muong_hoa_valley';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.silver_waterfall';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.ta_phin_village';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.thien_mu_pagoda';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.royal_tombs';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.perfume_river';
UPDATE attractions SET website_url = NULL WHERE name_key = 'attractions.dong_ba_market';

-- Also clean up any remaining tourrungdua.com URLs that may exist
UPDATE attractions SET website_url = NULL WHERE website_url LIKE '%tourrungdua%';

-- Verify the updates
SELECT name_key, website_url FROM attractions WHERE website_url IS NOT NULL ORDER BY name_key;