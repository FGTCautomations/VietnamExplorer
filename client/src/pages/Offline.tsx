import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';
import OfflineManager from '@/components/OfflineManager';
import { Footer } from '@/components/Footer';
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
          <div className="w-10"></div> {/* Spacer for centering */}
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 py-6">
        <OfflineManager />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}