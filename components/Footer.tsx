import { Facebook, Instagram, Twitter, Youtube, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-luxury-black text-white mt-24">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-luxury-gold to-luxury-gold-light rounded-full flex items-center justify-center">
                <span className="text-white font-bold">L</span>
              </div>
              <span className="text-2xl tracking-wider">LUXE</span>
            </div>
            <p className="text-luxury-gray text-sm leading-relaxed mb-6">
              Experience the world's finest fragrances. Luxury perfumes curated for the discerning individual.
            </p>
            <div className="flex gap-4">
              <button className="w-10 h-10 border border-luxury-gray rounded-full flex items-center justify-center hover:border-luxury-gold hover:text-luxury-gold transition-colors">
                <Facebook size={18} />
              </button>
              <button className="w-10 h-10 border border-luxury-gray rounded-full flex items-center justify-center hover:border-luxury-gold hover:text-luxury-gold transition-colors">
                <Instagram size={18} />
              </button>
              <button className="w-10 h-10 border border-luxury-gray rounded-full flex items-center justify-center hover:border-luxury-gold hover:text-luxury-gold transition-colors">
                <Twitter size={18} />
              </button>
              <button className="w-10 h-10 border border-luxury-gray rounded-full flex items-center justify-center hover:border-luxury-gold hover:text-luxury-gold transition-colors">
                <Youtube size={18} />
              </button>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h6 className="mb-6 text-luxury-gold">Shop</h6>
            <ul className="space-y-3 text-sm">
              <li>
                <button className="text-luxury-gray hover:text-white transition-colors">
                  Women's Fragrances
                </button>
              </li>
              <li>
                <button className="text-luxury-gray hover:text-white transition-colors">
                  Men's Fragrances
                </button>
              </li>
              <li>
                <button className="text-luxury-gray hover:text-white transition-colors">
                  Unisex Fragrances
                </button>
              </li>
              <li>
                <button className="text-luxury-gray hover:text-white transition-colors">
                  Gift Sets
                </button>
              </li>
              <li>
                <button className="text-luxury-gray hover:text-white transition-colors">
                  New Arrivals
                </button>
              </li>
              <li>
                <button className="text-luxury-gray hover:text-white transition-colors">
                  Best Sellers
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h6 className="mb-6 text-luxury-gold">Customer Service</h6>
            <ul className="space-y-3 text-sm">
              <li>
                <button className="text-luxury-gray hover:text-white transition-colors">
                  Contact Us
                </button>
              </li>
              <li>
                <button className="text-luxury-gray hover:text-white transition-colors">
                  Shipping & Returns
                </button>
              </li>
              <li>
                <button className="text-luxury-gray hover:text-white transition-colors">
                  Track Order
                </button>
              </li>
              <li>
                <button className="text-luxury-gray hover:text-white transition-colors">
                  FAQ
                </button>
              </li>
              <li>
                <button className="text-luxury-gray hover:text-white transition-colors">
                  Size Guide
                </button>
              </li>
              <li>
                <button className="text-luxury-gray hover:text-white transition-colors">
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h6 className="mb-6 text-luxury-gold">Newsletter</h6>
            <p className="text-luxury-gray text-sm mb-4">
              Subscribe to receive exclusive offers and updates about new fragrances.
            </p>
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full px-4 py-2 bg-white/10 border border-luxury-gray/30 rounded-full text-sm focus:outline-none focus:border-luxury-gold transition-colors"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-luxury-gold text-white px-4 py-1 rounded-full hover:bg-luxury-gold-light transition-colors">
                  <Mail size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-luxury-gray/30">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-luxury-gray text-sm">
              © 2025 LUXE. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-luxury-gray">
              <button className="hover:text-white transition-colors">Terms of Service</button>
              <button className="hover:text-white transition-colors">Privacy Policy</button>
              <button className="hover:text-white transition-colors">Cookie Policy</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
