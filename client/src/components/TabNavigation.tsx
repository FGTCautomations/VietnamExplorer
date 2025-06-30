import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Calendar, Bus, Utensils, Camera, Calculator, Users, Heart } from "lucide-react";
import { useTranslation } from "@/lib/translationSystem";
import { useLocation } from "wouter";

type TabType = 'destinations' | 'calendar' | 'transport' | 'food' | 'photos' | 'currency' | 'culture' | 'saved';

interface TabNavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export default function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  const { t } = useTranslation();
  const [location, setLocation] = useLocation();
  
  const tabs = [
    { id: 'destinations' as TabType, label: t('tabs.destinations'), icon: MapPin },
    { id: 'calendar' as TabType, label: t('tabs.calendar'), icon: Calendar },
    { id: 'transport' as TabType, label: t('tabs.transport'), icon: Bus },
    { id: 'food' as TabType, label: t('tabs.food'), icon: Utensils },
    { id: 'culture' as TabType, label: t('tabs.culture'), icon: Users },
    { id: 'photos' as TabType, label: t('tabs.photos'), icon: Camera },
    { id: 'currency' as TabType, label: t('tabs.currency'), icon: Calculator },
    { id: 'saved' as TabType, label: t('saved.title'), icon: Heart },
  ];

  const handleTabClick = (tabId: TabType) => {
    if (tabId === 'saved') {
      setLocation('/saved');
    } else {
      onTabChange(tabId);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4">
      <div className="flex justify-center gap-2 py-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <Button
              key={tab.id}
              variant="ghost"
              onClick={() => handleTabClick(tab.id)}
              className={`flex-shrink-0 p-4 transition-all duration-200 border-2 border-white rounded-lg ${
                isActive
                  ? 'bg-white text-blue-600 shadow-lg scale-105'
                  : 'bg-blue-500 text-white hover:bg-blue-600 hover:scale-105'
              }`}
              title={tab.label}
            >
              <Icon className="w-10 h-10" />
            </Button>
          );
        })}
      </div>
    </div>
  );
}
