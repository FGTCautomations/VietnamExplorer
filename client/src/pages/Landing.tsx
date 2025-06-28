import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Star, Camera, Calendar, Bus, Utensils } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";
import { useLocation } from "wouter";
import { getDestinationImageUrl } from "@/lib/imageUrls";
import { Footer } from "@/components/Footer";
import LanguageSelector from "@/components/LanguageSelector";
import { useTranslation } from "@/lib/translations";
import stackLogo from "@assets/stack_1751097093903.png";

export default function Landing() {
  const [, setLocation] = useLocation();
  const handleGetStarted = () => {
    // Check if user is already logged in
    if (supabase) {
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session) {
          setLocation('/');
        } else {
          setLocation('/signup');
        }
      });
    } else {
      setLocation('/signup');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-lightBg to-white">
      {/* Header */}
      <header className="px-4 py-6">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <MapPin className="text-white w-4 h-4" />
            </div>
            <h1 className="text-lg font-bold text-darkText">Leo Loves Travel</h1>
          </div>
          <Button 
            variant="outline" 
            onClick={() => setLocation('/login')}
            className="text-sm"
          >
            Sign In
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-md mx-auto px-4 py-8 text-center">
        <div className="mb-8">
          <div className="flex justify-center mb-6">
            <img 
              src={stackLogo} 
              alt="Leo Loves Travel" 
              className="h-32 w-auto object-contain"
            />
          </div>
          <h2 className="text-3xl font-bold text-darkText mb-4">
            Your Premium Vietnam Travel Companion
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Discover 16 amazing destinations with personalized itineraries, authentic local experiences, and expert travel guidance.
          </p>
        </div>

        {/* Preview Features */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <Card className="border-gray-100">
            <CardContent className="p-4 text-center">
              <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
              <h3 className="font-semibold text-darkText text-sm">16 Destinations</h3>
              <p className="text-xs text-gray-600">Ho Chi Minh City, Hanoi, Halong Bay & more</p>
            </CardContent>
          </Card>

          <Card className="border-gray-100">
            <CardContent className="p-4 text-center">
              <Calendar className="w-8 h-8 text-primary mx-auto mb-2" />
              <h3 className="font-semibold text-darkText text-sm">Smart Planning</h3>
              <p className="text-xs text-gray-600">Seasonal recommendations & itineraries</p>
            </CardContent>
          </Card>

          <Card className="border-gray-100">
            <CardContent className="p-4 text-center">
              <Utensils className="w-8 h-8 text-primary mx-auto mb-2" />
              <h3 className="font-semibold text-darkText text-sm">Local Cuisine</h3>
              <p className="text-xs text-gray-600">Authentic restaurants & street food</p>
            </CardContent>
          </Card>

          <Card className="border-gray-100">
            <CardContent className="p-4 text-center">
              <Bus className="w-8 h-8 text-primary mx-auto mb-2" />
              <h3 className="font-semibold text-darkText text-sm">Transport Guide</h3>
              <p className="text-xs text-gray-600">Taxis, buses, motorbikes & more</p>
            </CardContent>
          </Card>
        </div>

        {/* Sample Destinations */}
        <div className="mb-8">
          <h3 className="font-bold text-darkText mb-4">Featured Destinations</h3>
          <div className="space-y-3">
            <Card className="border-gray-100 overflow-hidden">
              <div 
                className="h-24 flex items-center justify-center relative bg-cover bg-center"
                style={{
                  backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${getDestinationImageUrl(1)})`
                }}
              >
                <div className="text-white text-center">
                  <MapPin className="w-6 h-6 mx-auto mb-1" />
                  <p className="text-sm font-medium">Ho Chi Minh City</p>
                </div>
              </div>
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-600">Vietnam's economic center</p>
                  </div>
                  <div className="flex items-center">
                    <Star className="w-3 h-3 text-yellow-400 mr-1" />
                    <span className="text-xs font-medium">4.7</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-100 overflow-hidden">
              <div 
                className="h-24 flex items-center justify-center relative bg-cover bg-center"
                style={{
                  backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${getDestinationImageUrl(3)})`
                }}
              >
                <div className="text-white text-center">
                  <MapPin className="w-6 h-6 mx-auto mb-1" />
                  <p className="text-sm font-medium">Halong Bay</p>
                </div>
              </div>
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-600">UNESCO World Heritage site</p>
                  </div>
                  <div className="flex items-center">
                    <Star className="w-3 h-3 text-yellow-400 mr-1" />
                    <span className="text-xs font-medium">4.9</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
          <h3 className="font-bold text-darkText mb-2">Ready to Explore Vietnam?</h3>
          <p className="text-sm text-gray-600 mb-4">
            Join thousands of travelers who trust our comprehensive guide for their Vietnam adventures.
          </p>
          <Button 
            onClick={handleGetStarted} 
            className="w-full bg-primary hover:bg-blue-600 text-white py-3 rounded-xl font-semibold"
          >
            Get Started - $5 Lifetime Access
          </Button>
        </div>

        {/* Features List */}
        <div className="text-left">
          <p className="text-xs text-gray-500 mb-2">What you'll get:</p>
          <div className="space-y-1">
            <div className="flex items-center text-xs text-gray-600">
              <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>
              <span>Detailed guides for 16 major destinations</span>
            </div>
            <div className="flex items-center text-xs text-gray-600">
              <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>
              <span>Multi-language support (English, Vietnamese, Chinese)</span>
            </div>
            <div className="flex items-center text-xs text-gray-600">
              <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>
              <span>Personalized travel period recommendations</span>
            </div>
            <div className="flex items-center text-xs text-gray-600">
              <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>
              <span>Offline access and premium features</span>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
