import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Shield, LogOut } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import LanguageSelector from "@/components/LanguageSelector";
import { useTranslation } from "@/lib/translationSystem";
import horizontalLogo from "@assets/horizontal-rec_1751096550002.png";

export default function Header() {
  const { user, signOut, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { t } = useTranslation();

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (error) {
      toast({
        title: t('error'),
        description: t('failed_sign_out'),
        variant: "destructive",
      });
    } else {
      toast({
        title: t('signed_out'),
        description: t('successfully_signed_out'),
      });
      setLocation('/');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="max-w-md mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img 
              src={horizontalLogo} 
              alt="Leo Loves Travel" 
              className="h-10 w-auto object-contain"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            {/* Language Switcher */}
            <LanguageSelector variant="compact" />
            
            {/* Admin Access */}
            {user?.isAdmin && (
              <Link href="/admin">
                <Button variant="outline" size="sm" className="h-8 px-2">
                  <Shield className="w-3 h-3 mr-1" />
                  {t('admin')}
                </Button>
              </Link>
            )}
            
            {/* User Status */}
            <div className="flex items-center space-x-1">
              <div className={`w-2 h-2 rounded-full ${user?.hasPaidAccess ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
              <span className="text-xs text-gray-600">
                {user?.hasPaidAccess ? t('premium') : t('free')}
              </span>
            </div>

            {/* Logout Button */}
            {isAuthenticated && (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleSignOut}
                className="h-8 px-2 text-gray-600 hover:text-gray-900"
              >
                <LogOut className="w-3 h-3 mr-1" />
                {t('logout')}
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
