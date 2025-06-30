import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';
import { Footer } from '@/components/Footer';
import TabNavigation from '@/components/TabNavigation';
import horizontalLogo from '@assets/horizontal_1_1751096550001.png';
import { useTranslation } from '@/lib/translationSystem';

export default function Offline() {
  const [, setLocation] = useLocation();
  const { t } = useTranslation();

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen">
      {/* Header with logo and back button */}
      <div className="bg-white px-4 py-3 border-b border-gray-100 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setLocation("/")}
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <img 
            src={horizontalLogo} 
            alt="Leo Loves Travel" 
            className="h-10 w-auto object-contain"
          />
          <div className="w-9" />
        </div>
      </div>

      {/* Page Content */}
      <div className="px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            {t('offline.title', 'Offline Mode')}
          </h1>
          <p className="text-gray-600 mb-6">
            {t('offline.unavailable', 'Offline download functionality has been removed. Please use the app while connected to the internet for the best experience.')}
          </p>
          <Button 
            onClick={() => setLocation("/")}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            {t('common.back_to_home', 'Back to Home')}
          </Button>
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