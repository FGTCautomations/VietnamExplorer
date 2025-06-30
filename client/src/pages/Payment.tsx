import { useEffect, useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useLocation } from 'wouter';
import { CheckCircle, CreditCard } from 'lucide-react';
import { Footer } from '@/components/Footer';
import TabNavigation from '@/components/TabNavigation';
import stackLogo from "@assets/stack-circle_1751096550003.png";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY!);

interface PaymentFormProps {
  clientSecret: string;
  email: string;
}

function PaymentForm({ clientSecret, email }: PaymentFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [loginCode, setLoginCode] = useState('');
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: window.location.origin + '/payment-success',
        },
        redirect: 'if_required'
      });

      if (error) {
        toast({
          title: "Payment failed",
          description: error.message,
          variant: "destructive",
        });
      } else {
        // Payment succeeded, get the login code
        const response = await fetch('/api/payment-success', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        });

        if (response.ok) {
          const { loginCode } = await response.json();
          setLoginCode(loginCode);
          setIsSuccess(true);
          toast({
            title: "Payment successful!",
            description: "Your login code has been generated.",
          });
        } else {
          throw new Error('Failed to generate login code');
        }
      }
    } catch (error: any) {
      toast({
        title: "Payment processing failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader className="text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <CardTitle className="text-2xl font-bold text-darkText">
            Payment Successful!
          </CardTitle>
          <p className="text-gray-600">
            Welcome to Vietnam Travel Guide
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-4">
              Your login code is:
            </p>
            <div className="bg-gray-100 p-4 rounded-lg">
              <code className="text-2xl font-mono font-bold tracking-widest text-primary">
                {loginCode}
              </code>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Save this code to sign in to your account
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-darkText">What's next?</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Use your login code to sign in</li>
              <li>• Explore all 16 Vietnamese destinations</li>
              <li>• Plan your perfect Vietnam itinerary</li>
              <li>• Access premium travel guides</li>
            </ul>
          </div>

          <Button 
            onClick={() => setLocation('/login')}
            className="w-full bg-primary hover:bg-blue-600 text-white"
          >
            Continue to Login
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold text-darkText">
          Complete Payment
        </CardTitle>
        <p className="text-gray-600">
          Secure payment for {email}
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="text-center mb-6">
            <div className="text-2xl font-bold text-primary">$5.00 USD</div>
            <p className="text-sm text-gray-600">Vietnam Travel Guide - Lifetime Access</p>
          </div>

          <PaymentElement />

          <Button
            type="submit"
            disabled={!stripe || isLoading}
            className="w-full bg-primary hover:bg-blue-600 text-white py-3"
          >
            <CreditCard className="w-4 h-4 mr-2" />
            {isLoading ? "Processing..." : "Pay $5.00"}
          </Button>

          <p className="text-xs text-gray-500 text-center">
            Secure payment powered by Stripe
          </p>
        </form>
      </CardContent>
    </Card>
  );
}

export default function Payment() {
  const [clientSecret, setClientSecret] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const secret = urlParams.get('client_secret');
    const emailParam = urlParams.get('email');

    if (secret && emailParam) {
      setClientSecret(secret);
      setEmail(decodeURIComponent(emailParam));
    }
  }, []);

  if (!clientSecret) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-lightBg to-white flex items-center justify-center px-4">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <p className="text-gray-600">Loading payment form...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const options = {
    clientSecret,
    appearance: {
      theme: 'stripe' as const,
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-lightBg to-white flex flex-col">
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <Elements stripe={stripePromise} options={options}>
          <PaymentForm clientSecret={clientSecret} email={email} />
        </Elements>
      </div>
      <TabNavigation 
        activeTab="destinations" 
        onTabChange={() => {}} 
      />
      <Footer />
    </div>
  );
}