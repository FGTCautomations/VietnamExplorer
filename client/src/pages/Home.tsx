import { useAuth } from '../hooks/useAuth';
import { useLocation } from 'wouter';
import { useEffect } from 'react';

export default function Home() {
  const { user, loading, signOut } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!loading && !user) {
      setLocation('/login');
    }
  }, [user, loading, setLocation]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Vietnam Travel Guide...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <span className="text-4xl mr-3">🇻🇳</span>
            <h1 className="text-4xl font-bold text-gray-800">Vietnam Travel Guide</h1>
          </div>
          <p className="text-gray-600">Welcome back, {user.email}</p>
          {user.isAdmin && (
            <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mt-2">
              Admin Access
            </span>
          )}
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-3xl mb-4">🏛️</div>
            <h3 className="text-xl font-semibold mb-2">Destinations</h3>
            <p className="text-gray-600 mb-4">Explore 16 amazing Vietnamese destinations with detailed guides and attractions.</p>
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
              Browse Destinations
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-3xl mb-4">🍜</div>
            <h3 className="text-xl font-semibold mb-2">Restaurants</h3>
            <p className="text-gray-600 mb-4">Discover authentic Vietnamese cuisine and local dining recommendations.</p>
            <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded">
              Find Restaurants
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-3xl mb-4">📸</div>
            <h3 className="text-xl font-semibold mb-2">Photo Gallery</h3>
            <p className="text-gray-600 mb-4">Upload and manage your travel photos with album creation features.</p>
            <button className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded">
              Manage Photos
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-3xl mb-4">📅</div>
            <h3 className="text-xl font-semibold mb-2">Itinerary Planner</h3>
            <p className="text-gray-600 mb-4">Create and organize your personalized Vietnam travel itinerary.</p>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded">
              Plan Itinerary
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-3xl mb-4">🎉</div>
            <h3 className="text-xl font-semibold mb-2">Festivals</h3>
            <p className="text-gray-600 mb-4">Learn about Vietnamese festivals and cultural celebrations throughout the year.</p>
            <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">
              Explore Festivals
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-3xl mb-4">🚗</div>
            <h3 className="text-xl font-semibold mb-2">Transportation</h3>
            <p className="text-gray-600 mb-4">Find transportation options, Grab links, and travel logistics.</p>
            <button className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded">
              View Transport
            </button>
          </div>

          {user.isAdmin && (
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow border-2 border-blue-200">
              <div className="text-3xl mb-4">⚙️</div>
              <h3 className="text-xl font-semibold mb-2">Admin Panel</h3>
              <p className="text-gray-600 mb-4">Manage users, content, and application settings with full admin access.</p>
              <button className="bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded">
                Admin Dashboard
              </button>
            </div>
          )}
        </div>

        <div className="mt-8 text-center">
          <button 
            onClick={async () => {
              await signOut();
              setLocation('/login');
            }}
            className="text-gray-600 hover:text-gray-800 underline"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}