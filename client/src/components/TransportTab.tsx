import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Car, Bike, Bus, Plane, ExternalLink, Smartphone } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "@/lib/translationSystem";

export default function TransportTab() {
  const { t } = useTranslation();
  
  // Fetch transport options
  const { data: transportOptions = [], isLoading } = useQuery({
    queryKey: ["/api/transport"],
    retry: false,
  });

  // Fetch transport images from API
  const { data: transportImages = [] } = useQuery({
    queryKey: ["/api/app-images", "transport"],
    retry: false,
  });

  // Get image URL for transport by ID
  const getTransportImageUrl = (transportId: number) => {
    const image = (transportImages as any[]).find((img: any) => img.id === transportId + 300); // Offset for transport IDs
    return image?.url || '';
  };

  // Mock transport data for now
  const mockTransportOptions = [
    {
      id: 1,
      type: "taxi",
      nameKey: "Grab / Taxi",
      descriptionKey: "Convenient & reliable",
      priceRange: "₫15,000-50,000",
      priceUnit: "per km",
      icon: Car,
      color: "bg-green-100 text-green-600"
    },
    {
      id: 2,
      type: "motorbike",
      nameKey: "Motorbike Rental",
      descriptionKey: "Freedom to explore",
      priceRange: "₫150,000-300,000",
      priceUnit: "per day",
      icon: Bike,
      color: "bg-blue-100 text-blue-600"
    },
    {
      id: 3,
      type: "bus",
      nameKey: "Public Bus",
      descriptionKey: "Budget-friendly",
      priceRange: "₫7,000-25,000",
      priceUnit: "per trip",
      icon: Bus,
      color: "bg-yellow-100 text-yellow-600"
    }
  ];

  const mockRoutes = [
    {
      id: 1,
      from: "HCMC",
      to: "Hanoi",
      type: "Flight",
      duration: "2h 15min",
      price: "From ₫2,500,000",
      color: "text-primary",
      icon: "✈️"
    },
    {
      id: 2,
      from: "HCMC",
      to: "Da Lat",
      type: "Bus",
      duration: "6h 30min",
      price: "From ₫180,000",
      color: "text-orange-600",
      icon: "🚌"
    },
    {
      id: 3,
      from: "Hanoi",
      to: "Halong Bay",
      type: "Bus",
      duration: "3h 30min",
      price: "From ₫120,000",
      color: "text-orange-600",
      icon: "🚌"
    },
    {
      id: 4,
      from: "HCMC",
      to: "Can Tho",
      type: "Bus",
      duration: "4h 00min",
      price: "From ₫150,000",
      color: "text-orange-600",
      icon: "🚌"
    }
  ];

  if (isLoading) {
    return (
      <div className="max-w-md mx-auto px-4 py-4">
        <div className="animate-pulse space-y-4">
          <div className="h-32 bg-gray-200 rounded-2xl"></div>
          <div className="h-32 bg-gray-200 rounded-2xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-4 py-4">
      {/* Grab Transportation App */}
      <Card className="bg-white shadow-sm border border-gray-100 mb-4">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-darkText flex items-center">
              <Smartphone className="text-green-600 w-5 h-5 mr-2" />
              {t('transport.download_grab')}
            </h3>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <div className="flex items-center mb-3">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-lg">G</span>
              </div>
              <div>
                <h4 className="font-semibold text-darkText">Grab - Southeast Asia's Super App</h4>
                <p className="text-sm text-gray-600">Safe, reliable transportation & food delivery</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3 mb-3">
              <Button
                className="bg-gray-900 hover:bg-gray-800 text-white"
                onClick={() => window.open('https://apps.apple.com/app/grab-app/id647268330', '_blank')}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                App Store
              </Button>
              <Button
                className="bg-green-600 hover:bg-green-700 text-white"
                onClick={() => window.open('https://play.google.com/store/apps/details?id=com.grabtaxi.passenger', '_blank')}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Google Play
              </Button>
            </div>
            
            <div className="text-xs text-gray-600 space-y-1">
              <p>• Available in Ho Chi Minh City, Hanoi, Da Nang & more</p>
              <p>• Book rides, order food, and make payments</p>
              <p>• Supports English language for tourists</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {/* Transport Options */}
        <Card className="bg-white shadow-sm border border-gray-100">
          <CardContent className="p-4">
            <h3 className="font-bold text-darkText mb-3 flex items-center">
              <Car className="text-primary w-5 h-5 mr-2" />
              Transportation Options
            </h3>
            
            <div className="space-y-3">
              {mockTransportOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <div key={option.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:shadow-sm transition-shadow">
                    <div className="flex items-center">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${option.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-medium text-darkText">{option.nameKey}</h4>
                        <p className="text-xs text-gray-600">{option.descriptionKey}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-darkText">{option.priceRange}</p>
                      <p className="text-xs text-gray-500">{option.priceUnit}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Route Information */}
        <Card className="bg-white shadow-sm border border-gray-100">
          <CardContent className="p-4">
            <h3 className="font-bold text-darkText mb-3 flex items-center">
              <Plane className="text-primary w-5 h-5 mr-2" />
              Popular Routes
            </h3>
            
            <div className="space-y-3">
              {mockRoutes.map((route) => (
                <div key={route.id} className="p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-darkText">{route.from} → {route.to}</span>
                    <span className={`text-sm ${route.color} flex items-center`}>
                      <span className="mr-1">{route.icon}</span>
                      {route.type}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>{route.duration}</span>
                    <span className="font-medium">{route.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Transportation Tips */}
        <Card className="bg-white shadow-sm border border-gray-100">
          <CardContent className="p-4">
            <h3 className="font-bold text-darkText mb-3">🚗 Travel Tips</h3>
            
            <div className="space-y-3 text-sm">
              <div className="p-3 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-800 mb-1">Grab App</h4>
                <p className="text-blue-700">Download Grab for convenient rides. Widely available in major cities.</p>
              </div>
              
              <div className="p-3 bg-green-50 rounded-lg">
                <h4 className="font-medium text-green-800 mb-1">Motorbike Safety</h4>
                <p className="text-green-700">Always wear a helmet and have an international driving permit.</p>
              </div>
              
              <div className="p-3 bg-yellow-50 rounded-lg">
                <h4 className="font-medium text-yellow-800 mb-1">Public Transport</h4>
                <p className="text-yellow-700">Bus routes can be complex. Have your destination written in Vietnamese.</p>
              </div>
              
              <div className="p-3 bg-purple-50 rounded-lg">
                <h4 className="font-medium text-purple-800 mb-1">Train Travel</h4>
                <p className="text-purple-700">Book sleeper trains in advance for overnight journeys between cities.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
