import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Users, 
  AlertTriangle, 
  Heart, 
  Briefcase, 
  Church, 
  Utensils, 
  Handshake,
  Shield,
  Gavel,
  Coffee,
  MessageCircle,
  Gift
} from "lucide-react";

export default function CultureTab() {
  return (
    <div className="max-w-md mx-auto px-4 py-4 space-y-4">
      {/* Introduction */}
      <Card className="bg-gradient-to-r from-red-50 to-yellow-50 border-red-200">
        <CardContent className="p-4">
          <h2 className="font-bold text-darkText mb-2 flex items-center">
            <Users className="text-red-600 w-5 h-5 mr-2" />
            Vietnam Cultural Guide
          </h2>
          <p className="text-sm text-gray-700">
            Essential cultural knowledge for foreigners visiting Vietnam. Understanding local customs, laws, and etiquette will enhance your experience and show respect for Vietnamese culture.
          </p>
        </CardContent>
      </Card>

      {/* Legal & Safety */}
      <Card className="bg-white shadow-sm border border-gray-100">
        <CardContent className="p-4">
          <h3 className="font-bold text-darkText mb-3 flex items-center">
            <Gavel className="text-red-600 w-5 h-5 mr-2" />
            Legal & Safety Guidelines
          </h3>
          
          <Alert className="mb-3 border-red-200 bg-red-50">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800 text-sm">
              <strong>Strictly Prohibited:</strong> These activities can result in serious legal consequences, including imprisonment.
            </AlertDescription>
          </Alert>

          <div className="space-y-3">
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <h4 className="font-semibold text-red-800 mb-2">Absolutely Forbidden</h4>
              <ul className="text-sm text-red-700 space-y-1">
                <li>• Drug possession, use, or trafficking (severe penalties)</li>
                <li>• Criticizing the government or Communist Party publicly</li>
                <li>• Photographing military installations or police</li>
                <li>• Gambling (except licensed casinos for foreigners)</li>
                <li>• Prostitution or related activities</li>
                <li>• Bringing religious materials for distribution</li>
                <li>• Importing prohibited items (weapons, certain medicines)</li>
              </ul>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <h4 className="font-semibold text-yellow-800 mb-2">Restricted Activities</h4>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li>• Photography in temples (ask permission first)</li>
                <li>• Public displays of affection (keep modest)</li>
                <li>• Loud behavior in public spaces</li>
                <li>• Pointing feet toward Buddha statues or altars</li>
                <li>• Wearing revealing clothing in religious sites</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Restaurant Etiquette */}
      <Card className="bg-white shadow-sm border border-gray-100">
        <CardContent className="p-4">
          <h3 className="font-bold text-darkText mb-3 flex items-center">
            <Utensils className="text-green-600 w-5 h-5 mr-2" />
            Restaurant & Dining Etiquette
          </h3>
          
          <div className="space-y-3">
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <h4 className="font-semibold text-green-800 mb-2">Proper Behavior</h4>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• Wait to be seated or ask where to sit</li>
                <li>• Use chopsticks properly (don't stick them upright in rice)</li>
                <li>• Try to finish your food (shows appreciation)</li>
                <li>• Share dishes when eating with others</li>
                <li>• Pour drinks for others before yourself</li>
                <li>• Say "Chúc ngon miệng" (enjoy your meal) before eating</li>
              </ul>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <h4 className="font-semibold text-blue-800 mb-2">Tipping & Payment</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Tipping is not expected but appreciated (5-10%)</li>
                <li>• Round up the bill or leave small change</li>
                <li>• Pay at the counter, not at the table usually</li>
                <li>• Cash is preferred over cards in local restaurants</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bars & Nightlife */}
      <Card className="bg-white shadow-sm border border-gray-100">
        <CardContent className="p-4">
          <h3 className="font-bold text-darkText mb-3 flex items-center">
            <Coffee className="text-purple-600 w-5 h-5 mr-2" />
            Bars & Nightlife Etiquette
          </h3>
          
          <div className="space-y-3">
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
              <h4 className="font-semibold text-purple-800 mb-2">Bar Behavior</h4>
              <ul className="text-sm text-purple-700 space-y-1">
                <li>• Dress smart-casual for upscale venues</li>
                <li>• Don't get excessively drunk in public</li>
                <li>• Respect local closing times (usually midnight-2am)</li>
                <li>• Buy rounds for your group when drinking</li>
                <li>• Learn basic Vietnamese toasts: "Dzo!" (Cheers!)</li>
                <li>• Be respectful to staff and other patrons</li>
              </ul>
            </div>

            <Alert className="border-amber-200 bg-amber-50">
              <Shield className="h-4 w-4 text-amber-600" />
              <AlertDescription className="text-amber-800 text-sm">
                Avoid establishments that seem to offer illegal services. Stick to reputable bars and clubs.
              </AlertDescription>
            </Alert>
          </div>
        </CardContent>
      </Card>

      {/* Massage & Spa Etiquette */}
      <Card className="bg-white shadow-sm border border-gray-100">
        <CardContent className="p-4">
          <h3 className="font-bold text-darkText mb-3 flex items-center">
            <Handshake className="text-teal-600 w-5 h-5 mr-2" />
            Massage & Spa Etiquette
          </h3>
          
          <div className="space-y-3">
            <div className="bg-teal-50 border border-teal-200 rounded-lg p-3">
              <h4 className="font-semibold text-teal-800 mb-2">Professional Spas</h4>
              <ul className="text-sm text-teal-700 space-y-1">
                <li>• Choose reputable, licensed establishments only</li>
                <li>• Ask about services and prices upfront</li>
                <li>• Respect therapist boundaries - keep it professional</li>
                <li>• Tip 10-20% for good service</li>
                <li>• Shower before treatments when facilities available</li>
                <li>• Follow dress code (they provide appropriate clothing)</li>
              </ul>
            </div>

            <Alert className="border-red-200 bg-red-50">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800 text-sm">
                Avoid establishments offering "special services" - these are often illegal and can lead to serious trouble.
              </AlertDescription>
            </Alert>
          </div>
        </CardContent>
      </Card>

      {/* Dating & Relationships */}
      <Card className="bg-white shadow-sm border border-gray-100">
        <CardContent className="p-4">
          <h3 className="font-bold text-darkText mb-3 flex items-center">
            <Heart className="text-pink-600 w-5 h-5 mr-2" />
            Dating & Relationships
          </h3>
          
          <div className="space-y-3">
            <div className="bg-pink-50 border border-pink-200 rounded-lg p-3">
              <h4 className="font-semibold text-pink-800 mb-2">Cultural Expectations</h4>
              <ul className="text-sm text-pink-700 space-y-1">
                <li>• Vietnamese dating tends to be more conservative</li>
                <li>• Family approval is very important</li>
                <li>• Public displays of affection should be minimal</li>
                <li>• Men typically pay for dates</li>
                <li>• Relationships often progress toward marriage discussions</li>
                <li>• Meeting family is a serious step</li>
              </ul>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <h4 className="font-semibold text-blue-800 mb-2">Respectful Approach</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Learn basic Vietnamese phrases</li>
                <li>• Show genuine interest in Vietnamese culture</li>
                <li>• Be patient and respectful of traditions</li>
                <li>• Dress modestly when meeting family</li>
                <li>• Bring gifts when visiting homes</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Business Culture */}
      <Card className="bg-white shadow-sm border border-gray-100">
        <CardContent className="p-4">
          <h3 className="font-bold text-darkText mb-3 flex items-center">
            <Briefcase className="text-indigo-600 w-5 h-5 mr-2" />
            Business Culture
          </h3>
          
          <div className="space-y-3">
            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3">
              <h4 className="font-semibold text-indigo-800 mb-2">Professional Etiquette</h4>
              <ul className="text-sm text-indigo-700 space-y-1">
                <li>• Always use both hands when exchanging business cards</li>
                <li>• Bow slightly when greeting senior businesspeople</li>
                <li>• Address people by proper titles (Mr./Mrs./Dr.)</li>
                <li>• Hierarchy is very important - respect seniority</li>
                <li>• Building relationships (guanxi) comes before business</li>
                <li>• Be patient - decisions take time</li>
              </ul>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
              <h4 className="font-semibold text-gray-800 mb-2">Meeting Culture</h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Arrive on time or slightly early</li>
                <li>• Wait to be seated (hierarchy determines seating)</li>
                <li>• Let senior person speak first</li>
                <li>• Avoid direct confrontation or saying "no"</li>
                <li>• Business dinners are common for relationship building</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Religion & Spirituality */}
      <Card className="bg-white shadow-sm border border-gray-100">
        <CardContent className="p-4">
          <h3 className="font-bold text-darkText mb-3 flex items-center">
            <Church className="text-orange-600 w-5 h-5 mr-2" />
            Religion & Spirituality
          </h3>
          
          <div className="space-y-3">
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
              <h4 className="font-semibold text-orange-800 mb-2">Temple & Pagoda Etiquette</h4>
              <ul className="text-sm text-orange-700 space-y-1">
                <li>• Remove shoes before entering sacred areas</li>
                <li>• Dress modestly (cover shoulders and knees)</li>
                <li>• Don't point feet toward Buddha statues</li>
                <li>• Speak quietly and move slowly</li>
                <li>• Don't touch religious artifacts or statues</li>
                <li>• Small donations are appreciated but not required</li>
              </ul>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <h4 className="font-semibold text-yellow-800 mb-2">Religious Sensitivity</h4>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li>• Buddhism, Confucianism, and ancestor worship are prevalent</li>
                <li>• Avoid religious debates or proselytizing</li>
                <li>• Respect ancestor altars in homes and businesses</li>
                <li>• During Tet, many traditions are religious in nature</li>
                <li>• Catholic churches exist but follow local customs</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* General Social Etiquette */}
      <Card className="bg-white shadow-sm border border-gray-100">
        <CardContent className="p-4">
          <h3 className="font-bold text-darkText mb-3 flex items-center">
            <MessageCircle className="text-blue-600 w-5 h-5 mr-2" />
            General Social Etiquette
          </h3>
          
          <div className="space-y-3">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <h4 className="font-semibold text-blue-800 mb-2">Daily Interactions</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Greet with "Xin chào" (hello) and slight bow</li>
                <li>• Remove shoes when entering homes</li>
                <li>• Use both hands when giving or receiving items</li>
                <li>• Don't touch someone's head (considered sacred)</li>
                <li>• Avoid public displays of anger or frustration</li>
                <li>• "Saving face" is important - avoid public embarrassment</li>
              </ul>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <h4 className="font-semibold text-green-800 mb-2 flex items-center">
                <Gift className="w-4 h-4 mr-1" />
                Gift Giving
              </h4>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• Wrap gifts nicely (red and gold are lucky colors)</li>
                <li>• Avoid white flowers (associated with funerals)</li>
                <li>• Even numbers are lucky, odd numbers unlucky</li>
                <li>• Don't give clocks or mirrors (bad luck)</li>
                <li>• Present gifts with both hands</li>
                <li>• Recipients may not open gifts immediately</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Emergency Cultural Tips */}
      <Card className="bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
        <CardContent className="p-4">
          <h3 className="font-bold text-darkText mb-3 flex items-center">
            <AlertTriangle className="text-red-600 w-5 h-5 mr-2" />
            Emergency Cultural Tips
          </h3>
          
          <div className="space-y-2">
            <Badge className="bg-red-100 text-red-800 hover:bg-red-200">
              If in legal trouble: Contact your embassy immediately
            </Badge>
            <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200">
              Health emergency: Private hospitals preferred for foreigners
            </Badge>
            <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">
              Cultural mistake: Apologize sincerely and show respect
            </Badge>
            <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">
              Language barrier: Use translation apps or find English speakers
            </Badge>
          </div>

          <p className="text-sm text-gray-600 mt-3">
            <strong>Remember:</strong> When in doubt, observe locals and follow their lead. Vietnamese people are generally forgiving of cultural mistakes made by respectful foreigners who are trying to learn.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}