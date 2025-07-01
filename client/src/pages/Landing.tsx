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
  const { t } = useTranslation();
  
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
            <h1 className="text-lg font-bold text-darkText">{t('app_title')}</h1>
          </div>
          <div className="flex items-center space-x-2">
            <LanguageSelector variant="compact" />
            <Button 
              variant="outline" 
              onClick={() => setLocation('/login')}
              className="text-sm"
            >
              {t('login')}
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-md mx-auto px-4 py-8 text-center">
        <div className="mb-8">
          <div className="flex justify-center mb-6">
            <img 
              src={stackLogo} 
              alt="Leo Loves Travel" 
              className="h-16 w-auto object-contain"
            />
          </div>
          
          {/* Vietnam Travel Video */}
          <div className="mb-6">
            <video 
              className="w-full max-w-sm mx-auto rounded-lg shadow-lg"
              controls
              autoPlay 
              muted 
              loop
              playsInline
              poster="https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=400&q=80"
            >
              <source src="https://wakwpailldteitdgxina.supabase.co/storage/v1/object/public/vietnamvideos//Indiginous%20old%20lady.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          
          <h2 className="text-3xl font-bold text-darkText mb-4">
            {t('welcome')}
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            {t('discover_vietnam')}
          </p>
        </div>

        {/* Preview Features */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <Card className="border-gray-100">
            <CardContent className="p-4 text-center">
              <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
              <h3 className="font-semibold text-darkText text-sm">{t('sixteen_destinations')}</h3>
              <p className="text-xs text-gray-600">{t('ho_chi_minh_hanoi')}</p>
            </CardContent>
          </Card>

          <Card className="border-gray-100">
            <CardContent className="p-4 text-center">
              <Calendar className="w-8 h-8 text-primary mx-auto mb-2" />
              <h3 className="font-semibold text-darkText text-sm">{t('smart_planning')}</h3>
              <p className="text-xs text-gray-600">{t('seasonal_recommendations')}</p>
            </CardContent>
          </Card>

          <Card className="border-gray-100">
            <CardContent className="p-4 text-center">
              <Utensils className="w-8 h-8 text-primary mx-auto mb-2" />
              <h3 className="font-semibold text-darkText text-sm">{t('local_cuisine')}</h3>
              <p className="text-xs text-gray-600">{t('authentic_restaurants')}</p>
            </CardContent>
          </Card>

          <Card className="border-gray-100">
            <CardContent className="p-4 text-center">
              <Bus className="w-8 h-8 text-primary mx-auto mb-2" />
              <h3 className="font-semibold text-darkText text-sm">{t('transport_guide')}</h3>
              <p className="text-xs text-gray-600">{t('transport_options')}</p>
            </CardContent>
          </Card>
        </div>

        {/* Sample Destinations */}
        <div className="mb-8">
          <h3 className="font-bold text-darkText mb-4">{t('featured_destinations')}</h3>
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
                    <p className="text-xs text-gray-600">{t('economic_center')}</p>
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
                    <p className="text-xs text-gray-600">{t('unesco_heritage')}</p>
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
          <h3 className="font-bold text-darkText mb-2">{t('ready_to_explore')}</h3>
          <p className="text-sm text-gray-600 mb-4">
            {t('join_travelers')}
          </p>
          <Button 
            onClick={handleGetStarted} 
            className="w-full bg-primary hover:bg-blue-600 text-white py-3 rounded-xl font-semibold"
          >
            {t('lifetime_access')}
          </Button>
        </div>

        {/* Features List */}
        <div className="text-left">
          <p className="text-xs text-gray-500 mb-2">{t('what_youll_get')}</p>
          <div className="space-y-1">
            <div className="flex items-center text-xs text-gray-600">
              <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>
              <span>{t('detailed_guides')}</span>
            </div>
            <div className="flex items-center text-xs text-gray-600">
              <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>
              <span>{t('multilingual_support')}</span>
            </div>
            <div className="flex items-center text-xs text-gray-600">
              <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>
              <span>{t('personalized_recommendations')}</span>
            </div>
            <div className="flex items-center text-xs text-gray-600">
              <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>
              <span>{t('offline_premium')}</span>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
