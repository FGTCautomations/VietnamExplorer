import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import ChatInterface from '@/components/ChatInterface';
import TabNavigation from '@/components/TabNavigation';
import { Footer } from '@/components/Footer';
import horizontalLogo from "@assets/horizontal_1_1751096550001.png";
import { MessageCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';

export default function Chat() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Please log in to access chat support</h1>
          <Link href="/login">
            <Button>Login</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to App
                </Button>
              </Link>
              <img 
                src={horizontalLogo} 
                alt="Leo Loves Travel App" 
                className="h-10"
              />
            </div>
            <div className="flex items-center space-x-2">
              <MessageCircle className="w-6 h-6 text-blue-600" />
              <h1 className="text-xl font-semibold text-gray-900">
                Support Chat
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {user.isAdmin ? 'Admin Chat Support' : 'Get Help from Our Travel Experts'}
            </h2>
            <p className="text-gray-600">
              {user.isAdmin 
                ? 'Manage support conversations with users via WhatsApp and WeChat'
                : 'Connect with our travel experts for personalized assistance with your Vietnam trip planning'
              }
            </p>
          </div>

          {/* Chat Interface */}
          <ChatInterface 
            isAdmin={user.isAdmin || false} 
            currentUserId={user.id} 
          />
        </div>
      </div>

      {/* Navigation */}
      <TabNavigation activeTab="destinations" />
      
      {/* Footer */}
      <Footer />
    </div>
  );
}