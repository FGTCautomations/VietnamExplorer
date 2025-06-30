import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, MapPin, ArrowLeft, Users, Utensils, Calendar, Bus, Globe, Upload, BarChart } from "lucide-react";
import { Link } from "wouter";
import TabBasedContentManager from "@/components/TabBasedContentManager";
import { Footer } from "@/components/Footer";
import TabNavigation from "@/components/TabNavigation";
import horizontalLogo from "@assets/horizontal_1_1751096550001.png";

export default function Admin() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading, user } = useAuth();
  const [activeView, setActiveView] = useState<'dashboard' | 'management'>('dashboard');

  // Redirect to home if not authenticated or not admin
  useEffect(() => {
    if (!isLoading && (!isAuthenticated || !user?.isAdmin)) {
      toast({
        title: "Access Denied",
        description: "Admin access required.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, user, toast]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-lightBg to-white">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!isAuthenticated || !user?.isAdmin) {
    return null;
  }

  if (activeView === 'management') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-leo-accent to-white">
        <TabBasedContentManager onBack={() => setActiveView('dashboard')} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-lightBg to-white">
      {/* Header with logo */}
      <header className="bg-white px-4 py-3 border-b border-gray-100">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <img 
            src={horizontalLogo} 
            alt="Leo Loves Travel" 
            className="h-10 w-auto object-contain"
          />
          <div className="flex items-center space-x-2">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-xs font-medium text-darkText">Admin</span>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto px-4 py-4">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="text-primary w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-darkText mb-2">Admin Dashboard</h2>
          <p className="text-gray-600">Manage content and application settings</p>
        </div>

        <div className="space-y-4">
          {/* Content Management */}
          <Card className="border-gray-100">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-primary" />
                Content Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">
                Manage destinations, attractions, restaurants, festivals, and translations.
              </p>
              <div className="space-y-3">
                <Button 
                  className="w-full justify-start" 
                  variant="default"
                  onClick={() => setActiveView('management')}
                >
                  <Users className="w-4 h-4 mr-2" />
                  Open Content Manager
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="border-gray-100">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <Button className="h-16 flex-col space-y-1" variant="outline">
                  <Utensils className="w-5 h-5" />
                  <span className="text-xs">Add Restaurant</span>
                </Button>
                <Button className="h-16 flex-col space-y-1" variant="outline">
                  <MapPin className="w-5 h-5" />
                  <span className="text-xs">Add Destination</span>
                </Button>
                <Button className="h-16 flex-col space-y-1" variant="outline">
                  <Calendar className="w-5 h-5" />
                  <span className="text-xs">Add Festival</span>
                </Button>
                <Button className="h-16 flex-col space-y-1" variant="outline">
                  <Globe className="w-5 h-5" />
                  <span className="text-xs">Translations</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* System Overview */}
          <Card className="border-gray-100">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center">
                <BarChart className="w-5 h-5 mr-2 text-primary" />
                System Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                  <span className="text-sm font-medium">Total Destinations</span>
                  <span className="text-sm bg-blue-100 px-2 py-1 rounded">16</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                  <span className="text-sm font-medium">Active Users</span>
                  <span className="text-sm bg-green-100 px-2 py-1 rounded">Live Data</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                  <span className="text-sm font-medium">Premium Users</span>
                  <span className="text-sm bg-purple-100 px-2 py-1 rounded">Live Data</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <TabNavigation 
        activeTab="destinations" 
        onTabChange={() => {}} 
      />
      <Footer />
    </div>
  );
}
