import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, MapPin, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function Admin() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading, user } = useAuth();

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

  return (
    <div className="min-h-screen bg-gradient-to-b from-lightBg to-white">
      {/* Header */}
      <header className="px-4 py-6">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to App
              </Button>
            </Link>
          </div>
          <div className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-darkText">Admin Panel</span>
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
          {/* Image Management */}
          <Card className="border-gray-100">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-primary" />
                Image Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">
                Upload and manage images for destinations, restaurants, and app content.
              </p>
              <div className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  Destination Images
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  Restaurant Images
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  App Content Images
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Content Management */}
          <Card className="border-gray-100">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Content Management</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">
                Manage destinations, attractions, restaurants, and translations.
              </p>
              <div className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  Destinations & Attractions
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  Restaurants & Food
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  Transportation Options
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  Multi-language Translations
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* User Management */}
          <Card className="border-gray-100">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">User Management</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">
                View user statistics and manage premium access.
              </p>
              <div className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  User Statistics
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  Payment Analytics
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  Premium Access Management
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="pt-4 text-center">
            <p className="text-xs text-gray-500">
              Admin features are currently in development. More functionality will be added soon.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
