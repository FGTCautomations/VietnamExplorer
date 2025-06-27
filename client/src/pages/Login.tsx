import { useState } from 'react';
import { useLocation } from 'wouter';
import { useAuth } from '../hooks/useAuth';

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
      console.log('Form submission:', { email: formData.email, hasPassword: !!formData.password, isLoginCodeMode });
      
      if (isLoginCodeMode) {
        await signIn(formData.email, '', formData.loginCode);
      } else {
        await signIn(formData.email, formData.password);
      }
      
      console.log('Login successful, redirecting to /home');
      setLocation('/home');
    } catch (error: any) {
      console.error('Login form error:', error);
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
        <button
          onClick={() => setLocation('/')}
          className="mb-4 text-gray-600 hover:text-gray-800 flex items-center gap-2 bg-transparent border-none cursor-pointer"
        >
          ← Back to Home
        </button>

        <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-lg border p-6">
          <div className="text-center space-y-2 mb-6">
            <div className="mx-auto w-12 h-12 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center mb-4">
              <span className="text-white text-xl font-bold">🇻🇳</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-800">
              Welcome Back
            </h1>
            <p className="text-gray-600">
              {isLoginCodeMode 
                ? 'Enter your login code to access your account'
                : 'Sign in to your Vietnam Travel Guide account'
              }
            </p>
          </div>

          <div className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full h-11 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {isLoginCodeMode ? (
                <div className="space-y-2">
                  <label htmlFor="loginCode" className="block text-sm font-medium text-gray-700">Login Code</label>
                  <input
                    id="loginCode"
                    name="loginCode"
                    type="text"
                    placeholder="Enter your 6-character code"
                    value={formData.loginCode}
                    onChange={handleInputChange}
                    required
                    maxLength={6}
                    className="w-full h-11 px-3 py-2 border border-gray-300 rounded-md text-center text-lg tracking-widest focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-sm text-gray-500">
                    Check your email for the login code sent after payment
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                    className="w-full h-11 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              )}

              <button
                type="submit"
                className="w-full h-11 bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white font-medium rounded-md disabled:opacity-50"
                disabled={loading}
              >
                {loading ? '⏳ ' : ''}
                {isLoginCodeMode ? 'Sign In with Code' : 'Sign In'}
              </button>
            </form>

            <div className="text-center space-y-3">
              <button
                onClick={() => setIsLoginCodeMode(!isLoginCodeMode)}
                className="text-blue-600 hover:text-blue-700 bg-transparent border-none cursor-pointer underline"
              >
                {isLoginCodeMode 
                  ? 'Sign in with password instead'
                  : 'Have a login code? Use it here'
                }
              </button>

              <div className="text-sm text-gray-600">
                Don't have an account?{' '}
                <button
                  onClick={() => setLocation('/signup')}
                  className="text-blue-600 hover:text-blue-700 bg-transparent border-none cursor-pointer underline"
                >
                  Sign up here
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}