import { useState } from 'react';
import { Eye, EyeOff, CheckCircle, XCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    isAdmin: false
  });
  const [loginStatus, setLoginStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login attempt:', formData);
    
    // Mock login logic - simulating validation
    // For demo: correct password is "password123", correct username is "admin"
    if (formData.username === 'Vishnuvardan' && formData.password === 'Vishnu_2005') {
      setLoginStatus('success');
      setErrorMessage('');
      setTimeout(() => {
        console.log('Login successful! Redirecting...');
      }, 2000);
    } else {
      setLoginStatus('error');
      setErrorMessage('Invalid username or password');
      setTimeout(() => {
        setLoginStatus('idle');
      }, 2000);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="w-full max-w-md">
        {/* Login Card */}
        <motion.div 
          className="bg-white rounded-lg shadow-xl p-8 relative"
          animate={
            loginStatus === 'error'
              ? { x: [0, -10, 10, -10, 10, 0] }
              : loginStatus === 'success'
              ? { scale: [1, 0.98, 1] }
              : {}
          }
          transition={{ duration: 0.5 }}
        >
          {/* Logo and Header */}
          <div className="text-center mb-8">
            <motion.div 
              className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-lg mb-4 relative"
              animate={
                loginStatus === 'success'
                  ? { backgroundColor: '#10b981' }
                  : loginStatus === 'error'
                  ? { backgroundColor: '#ef4444' }
                  : { backgroundColor: '#2563eb' }
              }
              transition={{ duration: 0.3 }}
            >
              <motion.span 
                className="text-white font-bold text-2xl absolute"
                animate={{ opacity: loginStatus === 'idle' ? 1 : 0 }}
                transition={{ duration: 0.2 }}
              >
                Z
              </motion.span>
              {loginStatus === 'success' && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <CheckCircle className="w-8 h-8 text-white" />
                </motion.div>
              )}
              {loginStatus === 'error' && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <XCircle className="w-8 h-8 text-white" />
                </motion.div>
              )}
            </motion.div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Zoho</h1>
            <p className="text-gray-600">Sign in to your account</p>
          </div>

          {/* Error/Success Message */}
          {loginStatus !== 'idle' && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`mb-4 p-3 rounded-md ${
                loginStatus === 'error'
                  ? 'bg-red-50 border border-red-200'
                  : 'bg-green-50 border border-green-200'
              }`}
            >
              <div className="flex items-center gap-2">
                {loginStatus === 'error' ? (
                  <XCircle className="w-5 h-5 text-red-600" />
                ) : (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                )}
                <p className={`text-sm ${
                  loginStatus === 'error' ? 'text-red-700' : 'text-green-700'
                }`}>
                  {loginStatus === 'error' ? errorMessage : 'Login successful! Redirecting...'}
                </p>
              </div>
            </motion.div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username Field */}
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                Username or Email
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:border-transparent transition-all ${
                  loginStatus === 'error'
                    ? 'border-red-300 focus:ring-red-500'
                    : loginStatus === 'success'
                    ? 'border-green-300 focus:ring-green-500'
                    : 'border-gray-300 focus:ring-blue-500'
                }`}
                placeholder="Enter your username"
                required
              />
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:border-transparent transition-all pr-12 ${
                    loginStatus === 'error'
                      ? 'border-red-300 focus:ring-red-500'
                      : loginStatus === 'success'
                      ? 'border-green-300 focus:ring-green-500'
                      : 'border-gray-300 focus:ring-blue-500'
                  }`}
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Admin Checkbox */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="isAdmin"
                name="isAdmin"
                checked={formData.isAdmin}
                onChange={handleInputChange}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
              />
              <label htmlFor="isAdmin" className="ml-2 text-sm text-gray-700 cursor-pointer">
                Sign in as Administrator
              </label>
            </div>

            {/* Forgot Password Link */}
            <div className="flex justify-end">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  console.log('Forgot password clicked');
                }}
                className="text-sm text-blue-600 hover:text-blue-700 hover:underline transition-colors"
              >
                Forgot Password?
              </a>
            </div>

            {/* Sign In Button */}
            <motion.button
              type="submit"
              className={`w-full py-3 rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all ${
                loginStatus === 'success'
                  ? 'bg-green-600 hover:bg-green-700 focus:ring-green-500'
                  : loginStatus === 'error'
                  ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500'
                  : 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500'
              } text-white`}
              whileTap={{ scale: 0.98 }}
              disabled={loginStatus === 'success'}
            >
              {loginStatus === 'success' ? 'Success!' : loginStatus === 'error' ? 'Try Again' : 'Sign In'}
            </motion.button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">OR</span>
            </div>
          </div>

          {/* Additional Options */}
          <div className="space-y-3">
            <button
              type="button"
              className="w-full border border-gray-300 text-gray-700 py-3 rounded-md font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300 transition-all"
            >
              Sign in with SSO
            </button>
          </div>

          {/* Sign Up Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  console.log('Sign up clicked');
                }}
                className="text-blue-600 hover:text-blue-700 hover:underline font-medium transition-colors"
              >
                Sign Up
              </a>
            </p>
          </div>
        </motion.div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            © 2026 Zoho Corporation. All rights reserved.
          </p>
          <div className="flex justify-center gap-4 mt-2">
            <a href="#" className="text-xs text-gray-500 hover:text-gray-700 transition-colors">
              Privacy Policy
            </a>
            <span className="text-gray-400">•</span>
            <a href="#" className="text-xs text-gray-500 hover:text-gray-700 transition-colors">
              Terms of Service
            </a>
            <span className="text-gray-400">•</span>
            <a href="#" className="text-xs text-gray-500 hover:text-gray-700 transition-colors">
              Help
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}