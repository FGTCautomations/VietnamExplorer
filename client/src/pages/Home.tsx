import { useState } from "react";
import Header from "@/components/Header";
import TravelPeriodSelector from "@/components/TravelPeriodSelector";
import TabNavigation from "@/components/TabNavigation";
import DestinationsTab from "@/components/DestinationsTab";
import CalendarTab from "@/components/CalendarTab";
import TransportTab from "@/components/TransportTab";
import FoodTab from "@/components/FoodTab";
import PhotosTab from "@/components/PhotosTab";
import FloatingButtons from "@/components/FloatingButtons";
import BottomNavigation from "@/components/BottomNavigation";

type TabType = 'destinations' | 'calendar' | 'transport' | 'food' | 'photos';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('destinations');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'destinations':
        return <DestinationsTab />;
      case 'calendar':
        return <CalendarTab />;
      case 'transport':
        return <TransportTab />;
      case 'food':
        return <FoodTab />;
      case 'photos':
        return <PhotosTab />;
      default:
        return <DestinationsTab />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-lightBg to-white pb-20">
      <Header />
      <TravelPeriodSelector />
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div className="pt-4">
        {renderTabContent()}
      </div>

      <FloatingButtons />
      <BottomNavigation />
    </div>
  );
}
