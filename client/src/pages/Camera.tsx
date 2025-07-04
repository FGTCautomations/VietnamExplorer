import React from 'react';
import { CameraRecognition } from '../components/CameraRecognition';
import TabNavigation from '../components/TabNavigation';
import { Footer } from '../components/Footer';
import { useTranslation } from '../lib/translationSystem';
import logoHorizontal from '@assets/horizontal_1_1751096550001.png';

export const Camera: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src={logoHorizontal} 
                alt="Leo Loves Travel" 
                className="h-10"
              />
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  {t('camera.object_recognition') || 'Camera Recognition'}
                </h1>
                <p className="text-sm text-gray-600">
                  {t('camera.page_description') || 'Discover the history behind what you see'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        <CameraRecognition />
      </div>

      {/* Navigation */}
      <TabNavigation activeTab="photos" />

      {/* Footer */}
      <Footer />
    </div>
  );
};