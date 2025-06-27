import { useState } from 'react';
import { useLocation } from 'wouter';
import { useAuth } from '../hooks/useAuth';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, ArrowLeft } from "lucide-react";

export default function Login() {
  const [, setLocation] = useLocation();
  const { signIn, loading } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    loginCode: ''
  });
  const [error, setError] = useState('');
  const [isLoginCodeMode, setIsLoginCodeMode] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      if (isLoginCodeMode) {
        await signIn(formData.email, '', formData.loginCode);
      } else {
        await signIn(formData.email, formData.password);
      }
      setLocation('/home');
    } catch (error: any) {
      setError(error.message || 'Login failed. Please try again.');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Button
          variant="ghost"
          onClick={() => setLocation('/')}
          className="mb-4 text-gray-600 hover:text-gray-800"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>

        <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center space-y-2">
            <div className="mx-auto w-12 h-12 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center mb-4">
              <span className="text-white text-xl font-bold">🇻🇳</span>
            </div>
            <CardTitle className="text-2xl font-bold text-gray-800">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-gray-600">
              {isLoginCodeMode 
                ? 'Enter your login code to access your account'
                : 'Sign in to your Vietnam Travel Guide account'
              }
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="h-11"
                />
              </div>

              {isLoginCodeMode ? (
                <div className="space-y-2">
                  <Label htmlFor="loginCode">Login Code</Label>
                  <Input
                    id="loginCode"
                    name="loginCode"
                    type="text"
                    placeholder="Enter your 6-character code"
                    value={formData.loginCode}
                    onChange={handleInputChange}
                    required
                    maxLength={6}
                    className="h-11 text-center text-lg tracking-widest"
                  />
                  <p className="text-sm text-gray-500">
                    Check your email for the login code sent after payment
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                    className="h-11"
                  />
                </div>
              )}

              <Button
                type="submit"
                className="w-full h-11 bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white font-medium"
                disabled={loading}
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                ) : null}
                {isLoginCodeMode ? 'Sign In with Code' : 'Sign In'}
              </Button>
            </form>

            <div className="text-center space-y-3">
              <Button
                variant="link"
                onClick={() => setIsLoginCodeMode(!isLoginCodeMode)}
                className="text-blue-600 hover:text-blue-700"
              >
                {isLoginCodeMode 
                  ? 'Sign in with password instead'
                  : 'Have a login code? Use it here'
                }
              </Button>

              <div className="text-sm text-gray-600">
                Don't have an account?{' '}
                <Button
                  variant="link"
                  onClick={() => setLocation('/signup')}
                  className="text-blue-600 hover:text-blue-700 p-0 h-auto"
                >
                  Sign up here
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}