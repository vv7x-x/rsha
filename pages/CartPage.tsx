import { useState } from 'react';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { products } from '../data/products';

interface CartItem {
  productId: number;
  quantity: number;
  size: string;
}

interface CartPageProps {
  cartItems: CartItem[];
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemoveItem: (productId: number) => void;
  onNavigate: (page: string) => void;
}

export function CartPage({ cartItems, onUpdateQuantity, onRemoveItem, onNavigate }: CartPageProps) {
  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);

  const cartProducts = cartItems.map(item => {
    const product = products.find(p => p.id === item.productId);
    return { ...item, product };
  });

  const subtotal = cartProducts.reduce((sum, item) => {
    return sum + (item.product?.price || 0) * item.quantity;
  }, 0);

  const shipping = subtotal > 100 ? 0 : 15;
  const discount = subtotal * (appliedDiscount / 100);
  const total = subtotal + shipping - discount;

  const applyDiscount = () => {
    if (discountCode.toUpperCase() === 'LUXE10') {
      setAppliedDiscount(10);
    } else if (discountCode.toUpperCase() === 'LUXE20') {
      setAppliedDiscount(20);
    } else {
      alert('Invalid discount code');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-luxury-gray-light flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-luxury-beige rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag size={40} className="text-luxury-gold" />
          </div>
          <h2 className="mb-4">Your cart is empty</h2>
          <p className="text-luxury-gray mb-8">Add some fragrances to your cart to continue shopping</p>
          <Button size="lg" onClick={() => onNavigate('products')}>
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-luxury-gray-light">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartProducts.map((item) => {
              if (!item.product) return null;

              return (
                <div
                  key={item.productId}
                  className="bg-white rounded-2xl p-6 shadow-soft flex gap-6 items-start"
                >
                  {/* Product Image */}
                  <div className="w-24 h-32 bg-luxury-beige rounded-xl overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-luxury-brown text-sm uppercase tracking-wider mb-1">
                          {item.product.brand}
                        </p>
                        <h5>{item.product.name}</h5>
                      </div>
                      <button
                        onClick={() => onRemoveItem(item.productId)}
                        className="text-luxury-gray hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <p className="text-sm text-luxury-gray mb-4">Size: {item.size}</p>

                    <div className="flex justify-between items-center">
                      {/* Quantity Control */}
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => onUpdateQuantity(item.productId, Math.max(1, item.quantity - 1))}
                          className="w-8 h-8 rounded-full border-2 border-luxury-beige hover:border-luxury-gold flex items-center justify-center transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.productId, item.quantity + 1)}
                          className="w-8 h-8 rounded-full border-2 border-luxury-beige hover:border-luxury-gold flex items-center justify-center transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <p className="text-sm text-luxury-gray mb-1">
                          ${item.product.price} each
                        </p>
                        <p className="text-xl">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-soft sticky top-24">
              <h4 className="mb-6">Order Summary</h4>

              {/* Discount Code */}
              <div className="mb-6 pb-6 border-b border-luxury-beige">
                <p className="text-sm mb-3">Discount Code</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter code"
                    value={discountCode}
                    onChange={(e) => setDiscountCode(e.target.value)}
                    className="flex-1 px-4 py-2 border border-luxury-beige rounded-full focus:outline-none focus:border-luxury-gold transition-colors"
                  />
                  <Button size="sm" onClick={applyDiscount}>
                    Apply
                  </Button>
                </div>
                {appliedDiscount > 0 && (
                  <p className="text-sm text-green-600 mt-2">
                    {appliedDiscount}% discount applied!
                  </p>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6 pb-6 border-b border-luxury-beige">
                <div className="flex justify-between text-sm">
                  <span className="text-luxury-gray">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-luxury-gray">Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Discount</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
              </div>

              {/* Total */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-lg">Total</span>
                <span className="text-2xl">${total.toFixed(2)}</span>
              </div>

              {/* Checkout Button */}
              <Button size="lg" fullWidth onClick={() => onNavigate('checkout')}>
                Proceed to Checkout
                <ArrowRight className="inline ml-2" size={18} />
              </Button>

              {/* Free Shipping Notice */}
              {subtotal < 100 && (
                <p className="text-sm text-luxury-gray text-center mt-4">
                  Add ${(100 - subtotal).toFixed(2)} more for free shipping
                </p>
              )}

              {/* Continue Shopping */}
              <button
                onClick={() => onNavigate('products')}
                className="w-full text-center text-sm text-luxury-gold hover:text-luxury-gold-light transition-colors mt-4"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
