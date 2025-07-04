import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Calendar, Bus, Utensils, Camera, Calculator, Users, Heart, MessageCircle, BookOpen } from "lucide-react";
import { useTranslation } from "@/lib/translationSystem";
import { useLocation } from "wouter";

type TabType = 'destinations' | 'calendar' | 'transport' | 'food' | 'photos' | 'currency' | 'culture' | 'saved' | 'support' | 'stories' | 'camera';

interface TabNavigationProps {
  activeTab: TabType;
  onTabChange?: (tab: TabType) => void;
}

export default function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  const { t } = useTranslation();
  const [location, setLocation] = useLocation();
  
  const tabs = [
    { id: 'destinations' as TabType, label: t('tabs.destinations'), icon: MapPin },
    { id: 'calendar' as TabType, label: t('tabs.calendar'), icon: Calendar },
    { id: 'transport' as TabType, label: t('tabs.transport'), icon: Bus },
    { id: 'food' as TabType, label: t('nav.food'), icon: Utensils },
    { id: 'culture' as TabType, label: t('tabs.culture'), icon: Users },
    { id: 'camera' as TabType, label: 'Camera', icon: Camera },
    { id: 'currency' as TabType, label: t('tabs.currency'), icon: Calculator },
    { id: 'saved' as TabType, label: t('nav.saved', 'Saved'), icon: Heart },
    { id: 'stories' as TabType, label: 'Stories', icon: BookOpen },
    { id: 'support' as TabType, label: 'Support', icon: MessageCircle },
  ];

  const handleTabClick = (tabId: TabType) => {
    if (tabId === 'saved') {
      setLocation('/saved');
    } else if (tabId === 'support') {
      setLocation('/support');
    } else if (tabId === 'stories') {
      setLocation('/stories');
    } else if (tabId === 'camera') {
      setLocation('/camera');
    } else {
      setLocation(`/?tab=${tabId}`);
    }
    
    // Also call the callback if provided (for backwards compatibility)
    if (onTabChange) {
      onTabChange(tabId);
    }
  };

  return (
    <div className="max-w-md mx-auto px-2">
      <div className="flex justify-center gap-1 py-3">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <Button
              key={tab.id}
              variant="ghost"
              onClick={() => handleTabClick(tab.id)}
              className={`flex-shrink-0 p-2 transition-all duration-200 border-2 border-white rounded-lg ${
                isActive
                  ? 'bg-white text-blue-600 shadow-lg scale-105'
                  : 'bg-blue-500 text-white hover:bg-blue-600 hover:scale-105'
              }`}
              title={tab.label}
            >
              <Icon className="w-7 h-7" />
            </Button>
          );
        })}
      </div>
    </div>
  );
}
