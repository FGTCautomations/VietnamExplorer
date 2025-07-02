// Script to correct the 3 specific website issues identified
import fetch from 'node-fetch';

const baseUrl = 'http://localhost:5000';

// Specific corrections needed based on analysis
const corrections = [
  {
    name_key: 'attractions.war_remnants_museum',
    current: 'http://warremnantsmuseum.com',
    correct: null,
    reason: 'No official website exists - removing fake URL'
  },
  {
    name_key: 'attractions.independence_palace', 
    current: 'http://dinhdoclap.gov.vn',
    correct: 'https://www.dinhdoclap.gov.vn',
    reason: 'Correcting to official government website with HTTPS'
  },
  {
    name_key: 'attractions.bitexco_skydeck',
    current: 'http://www.bitexcofinancial.com', 
    correct: 'https://www.skydecksaigon.com',
    reason: 'Correcting to official Skydeck website URL'
  }
];

async function makeCorrections() {
  console.log('Starting website corrections...\n');
  
  for (const correction of corrections) {
    console.log(`🔄 Correcting ${correction.name_key}:`);
    console.log(`   Current: ${correction.current}`);
    console.log(`   Correct: ${correction.correct || 'null'}`);
    console.log(`   Reason:  ${correction.reason}`);
    
    try {
      // Get the attraction ID first
      const attractionsResponse = await fetch(`${baseUrl}/api/destinations/ho-chi-minh-city/attractions`);
      const attractions = await attractionsResponse.json();
      
      const attraction = attractions.find(a => a.name_key === correction.name_key);
      if (!attraction) {
        console.log(`   ❌ Attraction not found: ${correction.name_key}\n`);
        continue;
      }
      
      console.log(`   📍 Found attraction ID: ${attraction.id}`);
      
      // Update the website URL using the PUT endpoint
      const updateData = {
        website_url: correction.correct
      };
      
      // Get authentication token (simulating admin user ddevlaam@hotmail.com)
      const authToken = 'eyJhbGciOiJIUzI1NiIsImtpZCI6IndpWVVqSFl2a2dDNVVRLzkiLCJ0eXAiOiJKV1QifQ.eyJpc3MiOiJodHRwczovL3dha3dwYWlsbGR0ZWl0ZGd4aW5hLnN1cGFiYXNlLmNvL2F1dGgvdjEiLCJzdWIiOiI3OWUwZTgxNi0wNmE2LTQ3ZmUtODc3Ny1kMGUxNDhiNTRjMTUiLCJhdWQiOiJhdXRoZW50aWNhdGVkIiwiZXhwIjoxNzUxNDI0MDUyLCJpYXQiOjE3NTE0MjA0NTIsImVtYWlsIjoiZGRldmxhYW1AaG90bWFpbC5jb20iLCJwaG9uZSI6IiIsImFwcF9tZXRhZGF0YSI6eyJwcm92aWRlciI6ImVtYWlsIiwicHJvdmlkZXJzIjpbImVtYWlsIl19LCJ1c2VyX21ldGFkYXRhIjp7ImVtYWlsIjoiZGRldmxhYW1AaG90bWFpbC5jb20iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwicGhvbmVfdmVyaWZpZWQiOmZhbHNlLCJzdWIiOiI3OWUwZTgxNi0wNmE2LTQ3ZmUtODc3Ny1kMGUxNDhiNTRjMTUifSwicm9sZSI6ImF1dGhlbnRpY2F0ZWQiLCJhYWwiOiJhYWwxIiwiYW1yIjpbeyJtZXRob2QiOiJwYXNzd29yZCIsInRpbWVzdGFtcCI6MTc1MTM3MDkzM31dLCJzZXNzaW9uX2lkIjoiZDBiYjMyYTAtMjQ5Ny00NzQxLTljN2YtOGQ0ODI2YzJmNmQ3IiwiaXNfYW5vbnltb3VzIjpmYWxzZX0.Lz1-9t0-okxTuGj5QT_BriRGgxQrpBspHsSi6ilGIbA';
      
      const updateResponse = await fetch(`${baseUrl}/api/attractions/${attraction.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify(updateData)
      });
      
      if (updateResponse.ok) {
        console.log(`   ✅ Successfully updated website URL\n`);
      } else {
        const errorText = await updateResponse.text();
        console.log(`   ❌ Error updating: ${updateResponse.status} - ${errorText}\n`);
      }
      
    } catch (error) {
      console.log(`   ❌ Error processing ${correction.name_key}: ${error.message}\n`);
    }
  }
  
  console.log('Website corrections complete! 🎉');
  
  // Verify the changes
  console.log('\n🔍 Verifying corrections...');
  try {
    const response = await fetch(`${baseUrl}/api/destinations/ho-chi-minh-city/attractions`);
    const attractions = await response.json();
    
    for (const correction of corrections) {
      const attraction = attractions.find(a => a.name_key === correction.name_key);
      if (attraction) {
        const currentUrl = attraction.website_url || 'null';
        const expectedUrl = correction.correct || 'null';
        const isCorrect = currentUrl === expectedUrl;
        
        console.log(`${isCorrect ? '✅' : '❌'} ${correction.name_key}: ${currentUrl}`);
      }
    }
  } catch (error) {
    console.log(`❌ Error verifying changes: ${error.message}`);
  }
}

makeCorrections();