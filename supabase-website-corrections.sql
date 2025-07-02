-- SQL script to correct attraction websites in Supabase database
-- Run this in your Supabase SQL Editor at: https://supabase.com/dashboard/project/wakwpailldteitdgxina/sql

-- First, enable replica identity on the attractions table (this allows updates)
ALTER TABLE attractions REPLICA IDENTITY FULL;

-- Now apply the verified website corrections
-- Based on extensive online research of official Vietnamese attraction websites

-- 1. War Remnants Museum - Remove fake website (no official site exists)
UPDATE attractions 
SET website_url = NULL 
WHERE name_key = 'attractions.war_remnants_museum';

-- 2. Independence Palace - Update to correct official government website
UPDATE attractions 
SET website_url = 'https://www.dinhdoclap.gov.vn' 
WHERE name_key = 'attractions.independence_palace';

-- 3. Bitexco Skydeck - Update to correct official Skydeck website 
UPDATE attractions 
SET website_url = 'https://www.skydecksaigon.com' 
WHERE name_key = 'attractions.bitexco_skydeck';

-- Verify the changes
SELECT name_key, website_url 
FROM attractions 
WHERE name_key IN (
    'attractions.war_remnants_museum',
    'attractions.independence_palace', 
    'attractions.bitexco_skydeck'
)
ORDER BY name_key;

-- Optional: Check for any other problematic websites that need correction
SELECT name_key, website_url 
FROM attractions 
WHERE website_url LIKE '%tourrungdua%' 
   OR website_url LIKE '%fake%'
   OR website_url = 'http://example.com'
ORDER BY name_key;