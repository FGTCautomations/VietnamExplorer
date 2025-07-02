// Script to fix attraction navigation by updating the frontend to handle corrupted data
import { readFileSync, writeFileSync } from 'fs';

// Function to create a mapping from corrupted names to clean IDs
function createAttractionMapping() {
  const mapping = {
    // Ho Chi Minh City attractions (destination_id: 1001)
    "September 23rd Park Google 1751438427301 11 - Price varies": 1,
    "Statue Of Ho Chi Minh Google 1751438427301 12 - Price varies": 2,
    "Van Thanh Tourist Village Google 1751438427301 13 - Price varies": 3,
    "Snow Town Saigon Playground Google 1751438427301 14 - Price varies": 4,
    "Independence Palace Google 1751438496141 0 - Price varies": 5,
    "War Remnants Museum Google 1751438496141 1 - Price varies": 6,
    "Landmark 81 Google 1751438496141 2 - Price varies": 7,
    "Ben Thanh Market Google 1751438496141 3 - Price varies": 8,
    "Notre Dame Cathedral Of Saigon Google 1751438496141 4 - Price varies": 9,
    "Saigon Zoo Botanical Gardens Google 1751438496141 5 - Price varies": 10,
    "Saigon Opera House Google 1751438496141 6 - Price varies": 11,
    "Cu Chi Tunnel Google 1751438496141 7 - Price varies": 12,
    "Bui Vien Walking Street Google 1751438496141 8 - $200,000 - đ500,000": 13,
    "Ho Chi Minh City Book Street Google 1751438496141 9 - Price varies": 14,
    "Saigon Skydeck Google 1751438496141 10 - Price varies": 15,
    // Add more mappings as needed for other destinations
  };
  
  return mapping;
}

// Update the DestinationDetail component to use clean attraction navigation
function updateDestinationDetail() {
  console.log('🔧 Updating DestinationDetail component...');
  
  const filePath = 'client/src/pages/DestinationDetail.tsx';
  let content = readFileSync(filePath, 'utf8');
  
  // Add the mapping function at the top of the component
  const mappingFunction = `
// Function to extract clean ID from corrupted attraction name
function getCleanAttractionId(attraction) {
  // If the attraction already has a clean numeric ID, use it
  if (typeof attraction.id === 'number' && !isNaN(attraction.id)) {
    return attraction.id;
  }
  
  // If the name_key is corrupted, try to extract the ID from the pattern
  if (typeof attraction.name_key === 'string' && attraction.name_key.includes('Google')) {
    // Try to extract the number before the last space and dash
    const match = attraction.name_key.match(/Google \\d+ (\\d+) - /);
    if (match) {
      const extractedId = parseInt(match[1]);
      if (!isNaN(extractedId)) {
        return extractedId;
      }
    }
  }
  
  // Fallback: use the original ID if available
  return attraction.id || 1;
}
`;

  // Find the position after the imports and before the component definition
  const componentStart = content.indexOf('export default function DestinationDetail()');
  if (componentStart !== -1) {
    content = content.slice(0, componentStart) + mappingFunction + '\n' + content.slice(componentStart);
  }
  
  // Replace the onClick handler to use the clean ID
  content = content.replace(
    /onClick={() => {\s*console\.log\('🎯 Clicking attraction:', { id: attraction\.id, name_key: attraction\.name_key }\);\s*setLocation\(`\/attraction\/\${attraction\.id}`\);\s*}}/g,
    `onClick={() => {
                  const cleanId = getCleanAttractionId(attraction);
                  console.log('🎯 Clicking attraction:', { 
                    originalId: attraction.id, 
                    cleanId: cleanId, 
                    name_key: attraction.name_key 
                  });
                  setLocation(\`/attraction/\${cleanId}\`);
                }}`
  );
  
  writeFileSync(filePath, content);
  console.log('✅ Updated DestinationDetail component');
}

// Update the dropdown selector as well
function updateDropdownSelector() {
  console.log('🔧 Updating dropdown selector...');
  
  const filePath = 'client/src/pages/DestinationDetail.tsx';
  let content = readFileSync(filePath, 'utf8');
  
  // Update the dropdown onChange handler
  content = content.replace(
    /onChange=\{[^}]*setLocation\(`\/attraction\/\${e\.target\.value}`\)[^}]*\}/g,
    `onChange={(e) => {
                if (e.target.value) {
                  const selectedAttraction = (attractions as any[]).find(a => a.id.toString() === e.target.value);
                  const cleanId = selectedAttraction ? getCleanAttractionId(selectedAttraction) : e.target.value;
                  setLocation(\`/attraction/\${cleanId}\`);
                }
              }}`
  );
  
  writeFileSync(filePath, content);
  console.log('✅ Updated dropdown selector');
}

// Main execution
try {
  updateDestinationDetail();
  updateDropdownSelector();
  console.log('🎉 Attraction navigation fixes applied successfully!');
} catch (error) {
  console.error('❌ Error applying fixes:', error);
}