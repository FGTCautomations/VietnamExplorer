import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

// Get all existing translation keys from database
async function getExistingKeys() {
  const { data: translations, error } = await supabase
    .from('translations')
    .select('key')
    .eq('lang', 'en'); // Get English keys as reference

  if (error) {
    console.error('Error fetching translations:', error);
    return new Set();
  }

  return new Set(translations.map(t => t.key));
}

// Recursively find all files in a directory
function findFiles(dir, extensions = ['.tsx', '.ts', '.js', '.jsx']) {
  const files = [];
  
  function walk(currentDir) {
    const items = fs.readdirSync(currentDir, { withFileTypes: true });
    
    for (const item of items) {
      const fullPath = path.join(currentDir, item.name);
      
      if (item.isDirectory() && 
          !item.name.startsWith('.') && 
          !['node_modules', 'dist', 'uploads'].includes(item.name)) {
        walk(fullPath);
      } else if (item.isFile() && extensions.some(ext => item.name.endsWith(ext))) {
        files.push(fullPath);
      }
    }
  }
  
  walk(dir);
  return files;
}

// Extract translation keys from file content
function extractTranslationKeys(content) {
  const keys = new Set();
  
  // Pattern 1: t('key') or translate('key')
  const pattern1 = /(?:t|translate)\s*\(\s*['"`]([^'"`]+)['"`]\s*\)/g;
  let match;
  while ((match = pattern1.exec(content)) !== null) {
    keys.add(match[1]);
  }
  
  // Pattern 2: useTranslation().t('key')
  const pattern2 = /\.t\s*\(\s*['"`]([^'"`]+)['"`]\s*\)/g;
  while ((match = pattern2.exec(content)) !== null) {
    keys.add(match[1]);
  }
  
  // Pattern 3: translation["key"] or translation['key']
  const pattern3 = /translation\s*\[\s*['"`]([^'"`]+)['"`]\s*\]/g;
  while ((match = pattern3.exec(content)) !== null) {
    keys.add(match[1]);
  }
  
  // Pattern 4: getTranslation('key')
  const pattern4 = /getTranslation\s*\(\s*['"`]([^'"`]+)['"`]\s*\)/g;
  while ((match = pattern4.exec(content)) !== null) {
    keys.add(match[1]);
  }
  
  return keys;
}

// Main function to find missing keys
async function findMissingKeys() {
  console.log('🔍 Scanning application for missing translation keys...');
  
  const existingKeys = await getExistingKeys();
  console.log(`📊 Found ${existingKeys.size} existing translation keys in database`);
  
  const allUsedKeys = new Set();
  const fileKeys = new Map();
  
  // Scan client files
  const clientFiles = findFiles('./client');
  console.log(`🔍 Scanning ${clientFiles.length} client files...`);
  
  for (const file of clientFiles) {
    try {
      const content = fs.readFileSync(file, 'utf8');
      const keys = extractTranslationKeys(content);
      
      if (keys.size > 0) {
        fileKeys.set(file, keys);
        keys.forEach(key => allUsedKeys.add(key));
      }
    } catch (err) {
      console.log(`⚠️  Could not read ${file}: ${err.message}`);
    }
  }
  
  // Scan server files for any hardcoded translation keys
  const serverFiles = findFiles('./server');
  console.log(`🔍 Scanning ${serverFiles.length} server files...`);
  
  for (const file of serverFiles) {
    try {
      const content = fs.readFileSync(file, 'utf8');
      const keys = extractTranslationKeys(content);
      
      if (keys.size > 0) {
        fileKeys.set(file, keys);
        keys.forEach(key => allUsedKeys.add(key));
      }
    } catch (err) {
      console.log(`⚠️  Could not read ${file}: ${err.message}`);
    }
  }
  
  console.log(`📈 Found ${allUsedKeys.size} unique translation keys used in code`);
  
  // Find missing keys
  const missingKeys = [];
  for (const key of allUsedKeys) {
    if (!existingKeys.has(key)) {
      missingKeys.push(key);
    }
  }
  
  console.log(`\n❌ Missing translation keys: ${missingKeys.length}`);
  
  if (missingKeys.length > 0) {
    console.log('\n🔍 Missing keys by file:');
    
    for (const [file, keys] of fileKeys) {
      const fileMissing = [...keys].filter(key => !existingKeys.has(key));
      if (fileMissing.length > 0) {
        console.log(`\n📁 ${file}:`);
        fileMissing.forEach(key => console.log(`  ❌ ${key}`));
      }
    }
    
    console.log('\n📝 All missing keys:');
    missingKeys.sort();
    missingKeys.forEach(key => console.log(`  - ${key}`));
  } else {
    console.log('✅ No missing translation keys found!');
  }
  
  // Also check for unused keys (keys in database but not used in code)
  const unusedKeys = [];
  for (const key of existingKeys) {
    if (!allUsedKeys.has(key)) {
      unusedKeys.push(key);
    }
  }
  
  if (unusedKeys.length > 0) {
    console.log(`\n🗑️  Potentially unused keys in database: ${unusedKeys.length}`);
    unusedKeys.sort();
    unusedKeys.slice(0, 20).forEach(key => console.log(`  - ${key}`));
    if (unusedKeys.length > 20) {
      console.log(`  ... and ${unusedKeys.length - 20} more`);
    }
  }
  
  return { missingKeys, unusedKeys, allUsedKeys, existingKeys };
}

// Run the analysis
findMissingKeys().catch(console.error);