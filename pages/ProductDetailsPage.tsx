import { useState } from 'react';
import { Star, Heart, ShoppingBag, Truck, ShieldCheck, Share2, Minus, Plus } from 'lucide-react';
import { products } from '../data/products';
import { Button } from '../components/Button';
import { ProductCard } from '../components/ProductCard';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface ProductDetailsPageProps {
  productId: number;
  onNavigate: (page: string, productId?: number) => void;
  onAddToCart: (productId: number, quantity: number, size: string) => void;
}

export function ProductDetailsPage({ productId, onNavigate, onAddToCart }: ProductDetailsPageProps) {
  const product = products.find(p => p.id === productId);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'notes' | 'reviews'>('description');

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Product not found</p>
      </div>
    );
  }

  const recommendedProducts = products.filter(p => p.id !== productId).slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    onAddToCart(productId, quantity, selectedSize);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-luxury-gray mb-8">
          <button onClick={() => onNavigate('home')} className="hover:text-luxury-gold">Home</button>
          <span>/</span>
          <button onClick={() => onNavigate('products')} className="hover:text-luxury-gold">Shop</button>
          <span>/</span>
          <span className="text-luxury-black">{product.name}</span>
        </div>

        {/* Product Main Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="relative aspect-[3/4] bg-luxury-beige rounded-3xl overflow-hidden">
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.isNew && (
                <span className="absolute top-6 left-6 bg-luxury-gold text-white px-4 py-2 rounded-full text-sm uppercase tracking-wider">
                  New
                </span>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-luxury-brown uppercase tracking-wider text-sm mb-2">{product.brand}</p>
              <h1 className="mb-4">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={i < Math.floor(product.rating) ? 'fill-luxury-gold text-luxury-gold' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <span className="text-sm text-luxury-gray">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl text-luxury-black">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-xl text-luxury-gray line-through">
                    ${product.originalPrice}
                  </span>
                )}
              </div>

              <p className="text-luxury-gray leading-relaxed">{product.description}</p>
            </div>

            {/* Size Selection */}
            <div>
              <p className="text-sm mb-3">Select Size</p>
              <div className="flex gap-3">
                {product.size.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-6 py-3 rounded-full border-2 transition-all ${
                      selectedSize === size
                        ? 'border-luxury-gold bg-luxury-gold text-white'
                        : 'border-luxury-beige hover:border-luxury-gold'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div>
              <p className="text-sm mb-3">Quantity</p>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-full border-2 border-luxury-beige hover:border-luxury-gold flex items-center justify-center transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-full border-2 border-luxury-beige hover:border-luxury-gold flex items-center justify-center transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button size="lg" fullWidth onClick={handleAddToCart}>
                <ShoppingBag size={20} className="mr-2" />
                Add to Cart
              </Button>
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all ${
                  isFavorite
                    ? 'bg-red-500 border-red-500 text-white'
                    : 'border-luxury-beige hover:border-luxury-gold'
                }`}
              >
                <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
              </button>
              <button className="w-14 h-14 rounded-full flex items-center justify-center border-2 border-luxury-beige hover:border-luxury-gold transition-colors">
                <Share2 size={20} />
              </button>
            </div>

            {/* Benefits */}
            <div className="border-t border-luxury-beige pt-6 space-y-3">
              <div className="flex items-center gap-3">
                <Truck size={20} className="text-luxury-gold" />
                <span className="text-sm">Free shipping on orders over $100</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck size={20} className="text-luxury-gold" />
                <span className="text-sm">100% authentic products guaranteed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mb-16">
          <div className="border-b border-luxury-beige mb-8">
            <div className="flex gap-8">
              <button
                onClick={() => setActiveTab('description')}
                className={`pb-4 text-sm uppercase tracking-wider transition-colors ${
                  activeTab === 'description'
                    ? 'text-luxury-gold border-b-2 border-luxury-gold'
                    : 'text-luxury-gray hover:text-luxury-black'
                }`}
              >
                Description
              </button>
              <button
                onClick={() => setActiveTab('notes')}
                className={`pb-4 text-sm uppercase tracking-wider transition-colors ${
                  activeTab === 'notes'
                    ? 'text-luxury-gold border-b-2 border-luxury-gold'
                    : 'text-luxury-gray hover:text-luxury-black'
                }`}
              >
                Fragrance Notes
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`pb-4 text-sm uppercase tracking-wider transition-colors ${
                  activeTab === 'reviews'
                    ? 'text-luxury-gold border-b-2 border-luxury-gold'
                    : 'text-luxury-gray hover:text-luxury-black'
                }`}
              >
                Reviews ({product.reviews})
              </button>
            </div>
          </div>

          {activeTab === 'description' && (
            <div className="max-w-3xl">
              <p className="text-luxury-gray leading-relaxed mb-6">
                {product.description}
              </p>
              <p className="text-luxury-gray leading-relaxed">
                This exquisite fragrance represents the pinnacle of perfumery artistry. 
                Crafted with the finest ingredients sourced from around the world, each bottle 
                contains a unique composition that evolves beautifully on the skin throughout the day.
              </p>
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="max-w-3xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-luxury-beige rounded-2xl p-6">
                  <h5 className="mb-4 text-luxury-gold">Top Notes</h5>
                  <ul className="space-y-2">
                    {product.notes.top.map((note, index) => (
                      <li key={index} className="text-sm text-luxury-gray flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-luxury-gold rounded-full"></span>
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-luxury-beige rounded-2xl p-6">
                  <h5 className="mb-4 text-luxury-gold">Middle Notes</h5>
                  <ul className="space-y-2">
                    {product.notes.middle.map((note, index) => (
                      <li key={index} className="text-sm text-luxury-gray flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-luxury-gold rounded-full"></span>
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-luxury-beige rounded-2xl p-6">
                  <h5 className="mb-4 text-luxury-gold">Base Notes</h5>
                  <ul className="space-y-2">
                    {product.notes.base.map((note, index) => (
                      <li key={index} className="text-sm text-luxury-gray flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-luxury-gold rounded-full"></span>
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="max-w-3xl space-y-6">
              {/* Review Summary */}
              <div className="bg-luxury-beige rounded-2xl p-8">
                <div className="flex items-center gap-8">
                  <div className="text-center">
                    <div className="text-5xl mb-2">{product.rating}</div>
                    <div className="flex items-center gap-1 justify-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={i < Math.floor(product.rating) ? 'fill-luxury-gold text-luxury-gold' : 'text-gray-300'}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-luxury-gray">{product.reviews} reviews</p>
                  </div>
                  <div className="flex-1 space-y-2">
                    {[5, 4, 3, 2, 1].map((stars) => (
                      <div key={stars} className="flex items-center gap-3">
                        <span className="text-sm w-8">{stars} ★</span>
                        <div className="flex-1 bg-white rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-luxury-gold h-full"
                            style={{ width: `${Math.random() * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sample Reviews */}
              {[1, 2, 3].map((review) => (
                <div key={review} className="border-b border-luxury-beige pb-6 last:border-0">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="text-sm mb-1">Customer {review}</p>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className="fill-luxury-gold text-luxury-gold"
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-sm text-luxury-gray">2 weeks ago</span>
                  </div>
                  <p className="text-luxury-gray text-sm leading-relaxed">
                    Absolutely love this fragrance! It's elegant, long-lasting, and perfect for any occasion. 
                    The bottle is beautiful too. Highly recommend!
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recommended Products */}
        <section>
          <h2 className="mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendedProducts.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onClick={() => {
                  onNavigate('product-details', product.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
