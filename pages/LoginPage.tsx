import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { Button } from '../components/Button';

interface LoginPageProps {
  onNavigate: (page: string) => void;
}

export function LoginPage({ onNavigate }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Login successful! This is a demo.');
    onNavigate('home');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-luxury-beige via-white to-luxury-beige flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-luxury-gold to-luxury-gold-light rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <span className="text-3xl tracking-wider">LUXE</span>
          </div>
          <h2 className="mb-2">Welcome Back</h2>
          <p className="text-luxury-gray">Sign in to your account to continue</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-3xl shadow-luxury p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-sm mb-2">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 pl-12 border border-luxury-beige rounded-xl focus:outline-none focus:border-luxury-gold transition-colors"
                />
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-gray" size={18} />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 pl-12 pr-12 border border-luxury-beige rounded-xl focus:outline-none focus:border-luxury-gold transition-colors"
                />
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-gray" size={18} />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-luxury-gray hover:text-luxury-gold transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-2 border-luxury-gray text-luxury-gold focus:ring-luxury-gold cursor-pointer"
                />
                <span className="text-sm">Remember me</span>
              </label>
              <button
                type="button"
                className="text-sm text-luxury-gold hover:text-luxury-gold-light transition-colors"
              >
                Forgot Password?
              </button>
            </div>

            {/* Login Button */}
            <Button type="submit" size="lg" fullWidth>
              Sign In
            </Button>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-luxury-beige"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-luxury-gray">Or continue with</span>
              </div>
            </div>

            {/* Social Login */}
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                className="px-4 py-3 border-2 border-luxury-beige rounded-xl hover:border-luxury-gold transition-colors text-sm"
              >
                Google
              </button>
              <button
                type="button"
                className="px-4 py-3 border-2 border-luxury-beige rounded-xl hover:border-luxury-gold transition-colors text-sm"
              >
                Apple
              </button>
            </div>

            {/* Sign Up Link */}
            <p className="text-center text-sm text-luxury-gray">
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => onNavigate('register')}
                className="text-luxury-gold hover:text-luxury-gold-light transition-colors"
              >
                Sign Up
              </button>
            </p>
          </form>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <button
            onClick={() => onNavigate('home')}
            className="text-sm text-luxury-gray hover:text-luxury-gold transition-colors"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
