// API Configuration for Web and Mobile
import { Capacitor } from '@capacitor/core';

// Detect if running as a mobile app
export const isMobile = Capacitor.isNativePlatform();

// API Base URL configuration
// For development: Replace 'YOUR_COMPUTER_IP' with your actual local IP address
// To find your IP: Run 'ipconfig' (Windows) or 'ifconfig' (Mac/Linux)
// For production: Replace with your Vercel deployment URL
const DEVELOPMENT_SERVER = 'http://192.168.1.100:5000'; // Change this to your computer's IP
const PRODUCTION_SERVER = 'https://your-app-name.vercel.app'; // Update with your Vercel URL after deployment

export const API_BASE_URL = isMobile
  ? (import.meta.env.PROD ? PRODUCTION_SERVER : DEVELOPMENT_SERVER)
  : ''; // Empty string for web (uses relative URLs)

// Helper to build full API URL
export function getApiUrl(endpoint: string): string {
  // Remove leading slash if present
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${API_BASE_URL}${cleanEndpoint}`;
}

// Check if backend features are available
export async function isBackendAvailable(): Promise<boolean> {
  if (!isMobile) return true; // Assume available in web mode

  try {
    const response = await fetch(getApiUrl('/api/health'), {
      method: 'GET',
      signal: AbortSignal.timeout(3000), // 3 second timeout
    });
    return response.ok;
  } catch {
    return false;
  }
}
