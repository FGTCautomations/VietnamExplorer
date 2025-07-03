import React from 'react';
import LocationStoryTeller from '@/components/LocationStoryTeller';
import TabNavigation from '@/components/TabNavigation';
import { Footer } from '@/components/Footer';
import Header from '@/components/Header';

export default function Stories() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="pb-20">
        <LocationStoryTeller />
      </main>

      <TabNavigation activeTab="stories" />
      <Footer />
    </div>
  );
}