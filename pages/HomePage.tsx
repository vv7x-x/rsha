import { ArrowRight, Truck, ShieldCheck, CreditCard, Sparkles } from 'lucide-react';
import { Button } from '../components/Button';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface HomePageProps {
  onNavigate: (page: string, productId?: number) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredProducts = products.filter(p => p.isNew).slice(0, 3);
  const topSelling = products.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] bg-gradient-to-br from-luxury-beige via-white to-luxury-beige overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
            {/* Hero Content */}
            <div className="space-y-8 animate-fadeIn">
              <div className="inline-block">
                <span className="bg-luxury-gold/10 text-luxury-gold px-4 py-2 rounded-full text-sm uppercase tracking-wider">
                  New Collection 2025
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl">
                Discover Your
                <span className="block text-luxury-gold">Signature Scent</span>
              </h1>
              <p className="text-lg text-luxury-gray max-w-lg">
                Experience the finest selection of luxury perfumes from world-renowned brands. 
                Each fragrance tells a unique story of elegance and sophistication.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg"
                  onClick={() => onNavigate('products')}
                >
                  Shop Now
                  <ArrowRight className="inline ml-2" size={20} />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => onNavigate('products')}
                >
                  Explore Collections
                </Button>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative h-[400px] md:h-[500px] lg:h-[600px]">
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-gold/20 to-transparent rounded-3xl"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1719175936556-dbd05e415913?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlfGVufDF8fHx8MTc2NDcwMzY3NXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Luxury Perfume"
                className="w-full h-full object-cover rounded-3xl shadow-luxury"
              />
              {/* Floating Badge */}
              <div className="absolute bottom-8 right-8 bg-white rounded-2xl p-6 shadow-luxury">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-luxury-gold rounded-full flex items-center justify-center">
                    <Sparkles className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-luxury-gray">Starting from</p>
                    <p className="text-xl text-luxury-black">$145</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-32 h-32 bg-luxury-gold/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-40 h-40 bg-luxury-brown/10 rounded-full blur-3xl"></div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white border-y border-luxury-beige">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-luxury-beige rounded-full flex items-center justify-center flex-shrink-0">
                <Truck className="text-luxury-gold" size={24} />
              </div>
              <div>
                <h6 className="mb-2">Free Shipping</h6>
                <p className="text-sm text-luxury-gray">On orders over $100</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-luxury-beige rounded-full flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="text-luxury-gold" size={24} />
              </div>
              <div>
                <h6 className="mb-2">Authentic Products</h6>
                <p className="text-sm text-luxury-gray">100% genuine fragrances</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-luxury-beige rounded-full flex items-center justify-center flex-shrink-0">
                <CreditCard className="text-luxury-gold" size={24} />
              </div>
              <div>
                <h6 className="mb-2">Secure Payment</h6>
                <p className="text-sm text-luxury-gray">Safe & encrypted checkout</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-luxury-beige rounded-full flex items-center justify-center flex-shrink-0">
                <Sparkles className="text-luxury-gold" size={24} />
              </div>
              <div>
                <h6 className="mb-2">Gift Wrapping</h6>
                <p className="text-sm text-luxury-gray">Luxury packaging available</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-20 bg-luxury-gray-light">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-luxury-gold text-sm uppercase tracking-wider">Explore</span>
            <h2 className="mt-2 mb-4">Featured Collections</h2>
            <p className="text-luxury-gray max-w-2xl mx-auto">
              Discover our curated collections of exquisite fragrances
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Collection Card 1 */}
            <div className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1760113598448-458281957b48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcGVyZnVtZSUyMGdvbGR8ZW58MXx8fHwxNzY0Njc0NDcxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Women's Collection"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-white mb-2">For Her</h3>
                <p className="text-white/80 mb-4">Elegant & Feminine</p>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-luxury-black">
                  Explore Collection
                </Button>
              </div>
            </div>

            {/* Collection Card 2 */}
            <div className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1747052881000-a640a4981dd0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwYm90dGxlJTIwZWxlZ2FudHxlbnwxfHx8fDE3NjQ3MDk4Njl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Men's Collection"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-white mb-2">For Him</h3>
                <p className="text-white/80 mb-4">Bold & Sophisticated</p>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-luxury-black">
                  Explore Collection
                </Button>
              </div>
            </div>

            {/* Collection Card 3 */}
            <div className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1759848547378-d59542dcb935?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjb3NtZXRpY3MlMjBib3R0bGV8ZW58MXx8fHwxNzY0NzE3Njk2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Unisex Collection"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-white mb-2">Unisex</h3>
                <p className="text-white/80 mb-4">Modern & Versatile</p>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-luxury-black">
                  Explore Collection
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-luxury-gold text-sm uppercase tracking-wider">Latest</span>
              <h2 className="mt-2">New Arrivals</h2>
            </div>
            <Button 
              variant="ghost"
              onClick={() => onNavigate('products')}
            >
              View All
              <ArrowRight className="inline ml-2" size={18} />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onClick={() => onNavigate('product-details', product.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Top Selling */}
      <section className="py-20 bg-luxury-beige">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-luxury-gold text-sm uppercase tracking-wider">Best Sellers</span>
            <h2 className="mt-2 mb-4">Top Selling Perfumes</h2>
            <p className="text-luxury-gray max-w-2xl mx-auto">
              Customer favorites that have become timeless classics
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {topSelling.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onClick={() => onNavigate('product-details', product.id)}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              size="lg"
              onClick={() => onNavigate('products')}
            >
              Shop All Fragrances
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-luxury-black text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="mb-4">Join Our Exclusive Club</h2>
          <p className="text-luxury-gray mb-8">
            Subscribe to receive exclusive offers, early access to new fragrances, and personalized recommendations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-full text-luxury-black focus:outline-none focus:ring-2 focus:ring-luxury-gold"
            />
            <Button size="lg">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
