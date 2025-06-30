import { Button } from "@/components/ui/button";
import { Home, Heart, User, Settings } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { useLocation } from "wouter";

export default function BottomNavigation() {
  const { user } = useAuth();
  const [location, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("home");

  const handleSettingsClick = () => {
    // TODO: Implement settings modal or page
    console.log("Settings clicked");
  };

  const handleProfileClick = () => {
    // Show user profile information
    if (user) {
      alert(`User: ${user.email}\nStatus: ${user.hasPaidAccess ? "Premium" : "Free"}`);
    }
  };

  const handleSavedClick = () => {
    setLocation('/saved');
  };

  const handleHomeClick = () => {
    setLocation('/');
  };

  const tabs = [
    {
      id: "home",
      label: "Home",
      icon: Home,
      onClick: handleHomeClick,
    },
    {
      id: "saved",
      label: "Saved",
      icon: Heart,
      onClick: handleSavedClick,
    },
    {
      id: "profile",
      label: "Profile",
      icon: User,
      onClick: handleProfileClick,
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings,
      onClick: handleSettingsClick,
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-30">
      <div className="max-w-md mx-auto px-4 py-2">
        <div className="flex items-center justify-around">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <Button
                key={tab.id}
                variant="ghost"
                onClick={tab.onClick}
                className={`flex flex-col items-center py-2 px-3 transition-colors ${
                  isActive ? "text-primary" : "text-gray-400"
                }`}
              >
                <Icon className="w-5 h-5 mb-1" />
                <span className="text-xs font-medium">{tab.label}</span>
              </Button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
