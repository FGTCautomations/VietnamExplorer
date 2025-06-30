import { useState } from "react";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import TravelPeriodSelector from "@/components/TravelPeriodSelector";
import TabNavigation from "@/components/TabNavigation";
import DestinationsTab from "@/components/DestinationsTab";
import CalendarTab from "@/components/CalendarTab";
import TransportTab from "@/components/TransportTab";
import FoodTab from "@/components/FoodTab";
import PhotosTab from "@/components/PhotosTab";
import CultureTab from "@/components/CultureTab";
import CurrencyConverter from "@/components/CurrencyConverter";
import FloatingButtons from "@/components/FloatingButtons";
import BottomNavigation from "@/components/BottomNavigation";
import Saved from "@/pages/Saved";

type TabType = 'destinations' | 'calendar' | 'transport' | 'food' | 'photos' | 'currency' | 'culture' | 'saved';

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
      case 'culture':
        return <CultureTab />;
      case 'photos':
        return <PhotosTab />;
      case 'currency':
        return <div className="px-4"><CurrencyConverter /></div>;
      case 'saved':
        return <Saved />;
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
      
      <Footer />
    </div>
  );
}
