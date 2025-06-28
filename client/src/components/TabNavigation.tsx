import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Calendar, Bus, Utensils, Camera, Calculator, Users } from "lucide-react";
import { useTranslation } from "@/lib/translationSystem";

type TabType = 'destinations' | 'calendar' | 'transport' | 'food' | 'photos' | 'currency' | 'culture';

interface TabNavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export default function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  const { t } = useTranslation();
  
  const tabs = [
    { id: 'destinations' as TabType, label: t('tabs.destinations'), icon: MapPin },
    { id: 'calendar' as TabType, label: t('tabs.calendar'), icon: Calendar },
    { id: 'transport' as TabType, label: t('tabs.transport'), icon: Bus },
    { id: 'food' as TabType, label: t('tabs.food'), icon: Utensils },
    { id: 'culture' as TabType, label: t('tabs.culture'), icon: Users },
    { id: 'photos' as TabType, label: t('tabs.photos'), icon: Camera },
    { id: 'currency' as TabType, label: t('tabs.currency'), icon: Calculator },
  ];

  return (
    <div className="max-w-md mx-auto px-4">
      <Card className="bg-white shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex justify-center">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <Button
                key={tab.id}
                variant="ghost"
                onClick={() => onTabChange(tab.id)}
                className={`flex-shrink-0 px-2 py-3 font-medium text-sm transition-colors border-b-2 rounded-none ${
                  isActive
                    ? 'bg-primary text-white border-primary'
                    : 'text-gray-600 border-transparent hover:bg-gray-50'
                }`}
                title={tab.label}
              >
                <Icon className="w-5 h-5" />
              </Button>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
