import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Shield } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

export default function Header() {
  const { user } = useAuth();
  const [language, setLanguage] = useState("en");

  const languages = [
    { value: "en", label: "🇺🇸 EN", name: "English" },
    { value: "vi", label: "🇻🇳 VI", name: "Vietnamese" },
    { value: "zh", label: "🇨🇳 ZH", name: "Chinese" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="max-w-md mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <MapPin className="text-white w-4 h-4" />
            </div>
            <h1 className="text-lg font-bold text-darkText">Vietnam Guide</h1>
          </div>
          
          <div className="flex items-center space-x-2">
            {/* Language Switcher */}
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className="w-auto bg-gray-100 border-0 text-sm font-medium">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {languages.map((lang) => (
                  <SelectItem key={lang.value} value={lang.value}>
                    <span className="flex items-center">
                      {lang.label}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            {/* Admin Access */}
            {user?.isAdmin && (
              <Link href="/admin">
                <Button variant="outline" size="sm" className="h-8 px-2">
                  <Shield className="w-3 h-3 mr-1" />
                  Admin
                </Button>
              </Link>
            )}
            
            {/* User Status */}
            <div className="flex items-center space-x-1">
              <div className={`w-2 h-2 rounded-full ${user?.hasPaidAccess ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
              <span className="text-xs text-gray-600">
                {user?.hasPaidAccess ? 'Premium' : 'Free'}
              </span>
            </div>

            {/* Admin Link */}
            {user?.isAdmin && (
              <Link href="/admin">
                <Button variant="ghost" size="sm" className="p-1">
                  <Shield className="w-4 h-4 text-primary" />
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
