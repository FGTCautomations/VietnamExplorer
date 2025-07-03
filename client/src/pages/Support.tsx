import { MessageCircle, Phone, Users } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import TabNavigation from '@/components/TabNavigation';
import { Footer } from '@/components/Footer';
import Header from '@/components/Header';

export default function Support() {
  // Admin's contact information - UPDATE THESE WITH YOUR REAL CONTACT DETAILS
  const adminPhoneNumber = "+31612345678"; // Replace with your actual phone number
  const adminWeChatId = "your_wechat_id"; // Replace with your actual WeChat ID
  const adminZaloNumber = "+31612345678"; // Replace with your actual phone number for Zalo

  const handleWhatsAppContact = () => {
    const message = encodeURIComponent("Hello, I need support with the Leo Loves Travel app.");
    window.open(`https://wa.me/${adminPhoneNumber.replace(/[^0-9]/g, '')}?text=${message}`, '_blank');
  };

  const handleWeChatContact = () => {
    // WeChat doesn't have direct web links, so we show instructions
    navigator.clipboard.writeText(adminWeChatId);
    alert(`WeChat ID copied to clipboard: ${adminWeChatId}\n\nPlease open WeChat app and search for this ID to start a conversation.`);
  };

  const handleZaloContact = () => {
    // Zalo link format for opening the app
    const zaloLink = `https://zalo.me/${adminZaloNumber.replace(/[^0-9]/g, '')}`;
    window.open(zaloLink, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 pb-24">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Contact Support</h1>
            <p className="text-lg text-gray-600">
              Get help directly from our team through your preferred messaging app
            </p>
          </div>

          <div className="space-y-4">
            {/* WhatsApp */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mr-4">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">WhatsApp</h3>
                    <CardDescription>
                      Instant messaging with quick response times
                    </CardDescription>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Chat directly with our support team on WhatsApp for quick assistance with your travel plans.
                </p>
                <Button 
                  onClick={handleWhatsAppContact}
                  className="w-full bg-green-500 hover:bg-green-600 text-white"
                >
                  Open WhatsApp
                </Button>
              </CardContent>
            </Card>

            {/* WeChat */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mr-4">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">WeChat</h3>
                    <CardDescription>
                      Popular messaging app for Asian travelers
                    </CardDescription>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Connect with us on WeChat for personalized travel support and recommendations.
                </p>
                <Button 
                  onClick={handleWeChatContact}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white"
                >
                  Copy WeChat ID
                </Button>
              </CardContent>
            </Card>

            {/* Zalo */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mr-4">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">Zalo</h3>
                    <CardDescription>
                      Vietnamese messaging app for local support
                    </CardDescription>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Get support in Vietnamese or English through Zalo, Vietnam's most popular messaging app.
                </p>
                <Button 
                  onClick={handleZaloContact}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Open Zalo
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Support Information */}
          <Card className="mt-8 bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-900">Support Hours</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-blue-800">
                <p><strong>Monday - Friday:</strong> 9:00 AM - 6:00 PM (CET)</p>
                <p><strong>Saturday:</strong> 10:00 AM - 4:00 PM (CET)</p>
                <p><strong>Sunday:</strong> Closed</p>
                <p className="text-sm mt-4 text-blue-600">
                  We typically respond within 2-4 hours during business hours. 
                  For urgent travel emergencies, please call local emergency services.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Quick Tips */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Before You Contact Us</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-gray-600">
                <li>• Have your email address ready (the one you used to sign up)</li>
                <li>• Include details about your travel dates and destination</li>
                <li>• Describe your specific question or issue clearly</li>
                <li>• Screenshots can help us understand technical issues</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>

      <TabNavigation activeTab="support" />
      <Footer />
    </div>
  );
}