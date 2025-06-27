import { useLocation } from 'wouter';
import { Button } from "@/components/ui/button";

export default function Landing() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Vietnam Travel Guide
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the beauty and culture of Vietnam with our comprehensive travel guide
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-2xl font-semibold text-blue-800 mb-4">16 Destinations</h3>
              <p className="text-gray-600 mb-4">
                Explore Vietnam's most beautiful locations from Ho Chi Minh City to Halong Bay
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Detailed destination guides</li>
                <li>• Local attractions and activities</li>
                <li>• Cultural insights and tips</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-2xl font-semibold text-green-800 mb-4">Premium Features</h3>
              <p className="text-gray-600 mb-4">
                Personalized itineraries, photo albums, and exclusive local insights
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Personal itinerary planner</li>
                <li>• Photo album management</li>
                <li>• Currency converter</li>
                <li>• Restaurant recommendations</li>
              </ul>
            </div>
          </div>

          <div className="text-center space-y-4">
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto">
              <h2 className="text-2xl font-semibold mb-4">Ready to Explore Vietnam?</h2>
              <p className="text-gray-600 mb-6">
                Get lifetime access to all premium features for just $5
              </p>
              <div className="space-y-3">
                <Button
                  onClick={() => setLocation('/login')}
                  className="w-full h-12 bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white font-medium"
                >
                  Sign In
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setLocation('/signup')}
                  className="w-full h-12"
                >
                  Create Account
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}