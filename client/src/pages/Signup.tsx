import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import { Link, useLocation } from 'wouter';
import { Eye, EyeOff, Mail, Lock, CreditCard } from 'lucide-react';
import { Footer } from '@/components/Footer';
import stackLogo from "@assets/stack-circle_1751096550003.png";

export default function Signup() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState<'signup' | 'payment' | 'success'>('signup');
  const { signUp } = useAuth();
  const { toast } = useToast();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data, error } = await signUp(email, password);

      if (error) {
        toast({
          title: "Signup failed",
          description: error.message,
          variant: "destructive",
        });
        return;
      }

      if (data && data.user && !data.session) {
        toast({
          title: "Check your email",
          description: "We've sent you a confirmation link.",
        });
        setStep('payment');
      } else if (data && data.session) {
        setStep('payment');
      }
    } catch (error: any) {
      toast({
        title: "Signup failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handlePayment = async () => {
    try {
      const response = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          amount: 5, // $5 for lifetime access
          email,
          description: 'Vietnam Travel Guide - Lifetime Access'
        }),
      });

      if (!response.ok) {
        throw new Error('Payment setup failed');
      }

      const { clientSecret } = await response.json();
      
      // Redirect to payment page with client secret
      setLocation(`/payment?client_secret=${clientSecret}&email=${encodeURIComponent(email)}`);
    } catch (error: any) {
      toast({
        title: "Payment setup failed",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  if (step === 'payment') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-lightBg to-white flex items-center justify-center px-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-darkText">
              Complete Your Purchase
            </CardTitle>
            <p className="text-gray-600">
              Get lifetime access to Vietnam Travel Guide for just $5
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-leo-blue mb-2">$5.00 USD</div>
              <p className="text-sm text-muted-foreground">One-time payment, lifetime access</p>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold text-leo-dark">What you get:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Access to all 16 Vietnamese destinations</li>
                <li>• Detailed restaurant and attraction guides</li>
                <li>• Personal itinerary planning</li>
                <li>• Photo album management</li>
                <li>• Currency converter and cultural tips</li>
                <li>• Multi-language support</li>
              </ul>
            </div>

            <Button 
              onClick={handlePayment}
              className="w-full bg-leo-blue hover:bg-leo-blue/90 text-white py-3"
            >
              <CreditCard className="w-4 h-4 mr-2" />
              Continue to Payment
            </Button>

            <p className="text-xs text-gray-500 text-center">
              Secure payment powered by Stripe. You'll receive a login code after payment.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-lightBg to-white flex items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <img 
              src={stackLogo} 
              alt="Leo Loves Travel" 
              className="h-16 w-auto object-contain"
            />
          </div>
          <CardTitle className="text-2xl font-bold text-darkText">
            Join Leo Loves Travel App
          </CardTitle>
          <p className="text-gray-600">
            Create your account to get started
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10"
                  placeholder="Enter your password"
                  minLength={6}
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-400" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-400" />
                  )}
                </Button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-leo-blue hover:bg-leo-blue/90 text-white"
              disabled={isLoading}
            >
              {isLoading ? "Creating account..." : "Create Account"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="text-leo-blue hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
      
      <Footer />
    </div>
  );
}