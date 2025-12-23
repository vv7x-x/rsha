import { useState } from 'react';
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { Button } from '../components/Button';

interface RegisterPageProps {
  onNavigate: (page: string) => void;
}

export function RegisterPage({ onNavigate }: RegisterPageProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    if (!agreeToTerms) {
      alert('Please agree to the terms and conditions');
      return;
    }
    alert('Registration successful! This is a demo.');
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
          <h2 className="mb-2">Create Account</h2>
          <p className="text-luxury-gray">Join us and discover luxury fragrances</p>
        </div>

        {/* Register Form */}
        <div className="bg-white rounded-3xl shadow-luxury p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Fields */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-2">First Name</label>
                <div className="relative">
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    placeholder="John"
                    className="w-full px-4 py-3 pl-12 border border-luxury-beige rounded-xl focus:outline-none focus:border-luxury-gold transition-colors"
                  />
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-gray" size={18} />
                </div>
              </div>
              <div>
                <label className="block text-sm mb-2">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                  placeholder="Doe"
                  className="w-full px-4 py-3 border border-luxury-beige rounded-xl focus:outline-none focus:border-luxury-gold transition-colors"
                />
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-sm mb-2">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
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
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  placeholder="Create a strong password"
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

            {/* Confirm Password Field */}
            <div>
              <label className="block text-sm mb-2">Confirm Password</label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required
                  placeholder="Confirm your password"
                  className="w-full px-4 py-3 pl-12 pr-12 border border-luxury-beige rounded-xl focus:outline-none focus:border-luxury-gold transition-colors"
                />
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-gray" size={18} />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-luxury-gray hover:text-luxury-gold transition-colors"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Terms & Conditions */}
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={agreeToTerms}
                onChange={(e) => setAgreeToTerms(e.target.checked)}
                className="w-4 h-4 mt-1 rounded border-2 border-luxury-gray text-luxury-gold focus:ring-luxury-gold cursor-pointer"
              />
              <span className="text-sm text-luxury-gray">
                I agree to the{' '}
                <button type="button" className="text-luxury-gold hover:text-luxury-gold-light">
                  Terms & Conditions
                </button>
                {' '}and{' '}
                <button type="button" className="text-luxury-gold hover:text-luxury-gold-light">
                  Privacy Policy
                </button>
              </span>
            </label>

            {/* Register Button */}
            <Button type="submit" size="lg" fullWidth>
              Create Account
            </Button>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-luxury-beige"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-luxury-gray">Or sign up with</span>
              </div>
            </div>

            {/* Social Sign Up */}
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

            {/* Login Link */}
            <p className="text-center text-sm text-luxury-gray">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="text-luxury-gold hover:text-luxury-gold-light transition-colors"
              >
                Sign In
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
