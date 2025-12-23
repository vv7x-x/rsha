import { Search, ShoppingBag, User, Heart, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  cartCount?: number;
  onNavigate: (page: string) => void;
}

export function Header({ cartCount = 0, onNavigate }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="bg-white border-b border-luxury-beige sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-luxury-black text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <p className="text-sm">Free shipping on orders over $100</p>
          <div className="flex gap-6 text-sm">
            <button className="hover:text-luxury-gold transition-colors">Customer Service</button>
            <button className="hover:text-luxury-gold transition-colors">Track Order</button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-8">
          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <button 
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-luxury-gold to-luxury-gold-light rounded-full flex items-center justify-center">
              <span className="text-white font-bold">L</span>
            </div>
            <span className="text-2xl tracking-wider">LUXE</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <button 
              onClick={() => onNavigate('home')}
              className="text-sm uppercase tracking-wider hover:text-luxury-gold transition-colors"
            >
              Home
            </button>
            <button 
              onClick={() => onNavigate('products')}
              className="text-sm uppercase tracking-wider hover:text-luxury-gold transition-colors"
            >
              Shop
            </button>
            <button className="text-sm uppercase tracking-wider hover:text-luxury-gold transition-colors">
              Collections
            </button>
            <button className="text-sm uppercase tracking-wider hover:text-luxury-gold transition-colors">
              New Arrivals
            </button>
            <button className="text-sm uppercase tracking-wider hover:text-luxury-gold transition-colors">
              About
            </button>
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md relative">
            <input
              type="text"
              placeholder="Search for perfumes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-full focus:outline-none focus:border-luxury-gold transition-colors"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-luxury-gray hover:text-luxury-gold transition-colors">
              <Search size={20} />
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => onNavigate('login')}
              className="hover:text-luxury-gold transition-colors"
            >
              <User size={22} />
            </button>
            <button className="hover:text-luxury-gold transition-colors">
              <Heart size={22} />
            </button>
            <button 
              onClick={() => onNavigate('cart')}
              className="relative hover:text-luxury-gold transition-colors"
            >
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-luxury-gold text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden mt-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for perfumes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-full focus:outline-none focus:border-luxury-gold transition-colors"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-luxury-gray">
              <Search size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-luxury-beige">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-4">
            <button 
              onClick={() => {
                onNavigate('home');
                setIsMenuOpen(false);
              }}
              className="text-left text-sm uppercase tracking-wider hover:text-luxury-gold transition-colors py-2"
            >
              Home
            </button>
            <button 
              onClick={() => {
                onNavigate('products');
                setIsMenuOpen(false);
              }}
              className="text-left text-sm uppercase tracking-wider hover:text-luxury-gold transition-colors py-2"
            >
              Shop
            </button>
            <button className="text-left text-sm uppercase tracking-wider hover:text-luxury-gold transition-colors py-2">
              Collections
            </button>
            <button className="text-left text-sm uppercase tracking-wider hover:text-luxury-gold transition-colors py-2">
              New Arrivals
            </button>
            <button className="text-left text-sm uppercase tracking-wider hover:text-luxury-gold transition-colors py-2">
              About
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
