import { useState } from 'react';
import { CreditCard, Wallet, Smartphone, Lock } from 'lucide-react';
import { Button } from '../components/Button';
import { products } from '../data/products';

interface CartItem {
  productId: number;
  quantity: number;
  size: string;
}

interface CheckoutPageProps {
  cartItems: CartItem[];
  onNavigate: (page: string) => void;
}

export function CheckoutPage({ cartItems, onNavigate }: CheckoutPageProps) {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'apple'>('card');
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  });

  const cartProducts = cartItems.map(item => {
    const product = products.find(p => p.id === item.productId);
    return { ...item, product };
  });

  const subtotal = cartProducts.reduce((sum, item) => {
    return sum + (item.product?.price || 0) * item.quantity;
  }, 0);

  const shipping = subtotal > 100 ? 0 : 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Order placed successfully! This is a demo.');
    onNavigate('home');
  };

  return (
    <div className="min-h-screen bg-luxury-gray-light">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="mb-8">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Information */}
              <div className="bg-white rounded-2xl p-6 shadow-soft">
                <h4 className="mb-6">Contact Information</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 border border-luxury-beige rounded-xl focus:outline-none focus:border-luxury-gold transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Information */}
              <div className="bg-white rounded-2xl p-6 shadow-soft">
                <h4 className="mb-6">Shipping Address</h4>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-2">First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-luxury-beige rounded-xl focus:outline-none focus:border-luxury-gold transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2">Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-luxury-beige rounded-xl focus:outline-none focus:border-luxury-gold transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm mb-2">Address</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      placeholder="Street address"
                      className="w-full px-4 py-3 border border-luxury-beige rounded-xl focus:outline-none focus:border-luxury-gold transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm mb-2">City</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-luxury-beige rounded-xl focus:outline-none focus:border-luxury-gold transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2">State</label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-luxury-beige rounded-xl focus:outline-none focus:border-luxury-gold transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2">ZIP Code</label>
                      <input
                        type="text"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-luxury-beige rounded-xl focus:outline-none focus:border-luxury-gold transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-3 border border-luxury-beige rounded-xl focus:outline-none focus:border-luxury-gold transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-2xl p-6 shadow-soft">
                <h4 className="mb-6">Payment Method</h4>

                {/* Payment Options */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      paymentMethod === 'card'
                        ? 'border-luxury-gold bg-luxury-gold/5'
                        : 'border-luxury-beige hover:border-luxury-gold'
                    }`}
                  >
                    <CreditCard className="mx-auto mb-2 text-luxury-gold" size={24} />
                    <p className="text-sm">Card</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('paypal')}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      paymentMethod === 'paypal'
                        ? 'border-luxury-gold bg-luxury-gold/5'
                        : 'border-luxury-beige hover:border-luxury-gold'
                    }`}
                  >
                    <Wallet className="mx-auto mb-2 text-luxury-gold" size={24} />
                    <p className="text-sm">PayPal</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('apple')}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      paymentMethod === 'apple'
                        ? 'border-luxury-gold bg-luxury-gold/5'
                        : 'border-luxury-beige hover:border-luxury-gold'
                    }`}
                  >
                    <Smartphone className="mx-auto mb-2 text-luxury-gold" size={24} />
                    <p className="text-sm">Apple Pay</p>
                  </button>
                </div>

                {/* Card Details */}
                {paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm mb-2">Card Number</label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        required
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                        className="w-full px-4 py-3 border border-luxury-beige rounded-xl focus:outline-none focus:border-luxury-gold transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-sm mb-2">Cardholder Name</label>
                      <input
                        type="text"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleInputChange}
                        required
                        placeholder="John Doe"
                        className="w-full px-4 py-3 border border-luxury-beige rounded-xl focus:outline-none focus:border-luxury-gold transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm mb-2">Expiry Date</label>
                        <input
                          type="text"
                          name="expiryDate"
                          value={formData.expiryDate}
                          onChange={handleInputChange}
                          required
                          placeholder="MM/YY"
                          maxLength={5}
                          className="w-full px-4 py-3 border border-luxury-beige rounded-xl focus:outline-none focus:border-luxury-gold transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm mb-2">CVV</label>
                        <input
                          type="text"
                          name="cvv"
                          value={formData.cvv}
                          onChange={handleInputChange}
                          required
                          placeholder="123"
                          maxLength={4}
                          className="w-full px-4 py-3 border border-luxury-beige rounded-xl focus:outline-none focus:border-luxury-gold transition-colors"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'paypal' && (
                  <div className="text-center py-8">
                    <p className="text-luxury-gray mb-4">
                      You will be redirected to PayPal to complete your purchase
                    </p>
                  </div>
                )}

                {paymentMethod === 'apple' && (
                  <div className="text-center py-8">
                    <p className="text-luxury-gray mb-4">
                      You will be redirected to Apple Pay to complete your purchase
                    </p>
                  </div>
                )}

                <div className="flex items-center gap-2 mt-6 text-sm text-luxury-gray">
                  <Lock size={16} />
                  <span>Your payment information is secure and encrypted</span>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 shadow-soft sticky top-24">
                <h4 className="mb-6">Order Summary</h4>

                {/* Cart Items */}
                <div className="space-y-4 mb-6 pb-6 border-b border-luxury-beige max-h-64 overflow-y-auto">
                  {cartProducts.map((item) => {
                    if (!item.product) return null;

                    return (
                      <div key={item.productId} className="flex gap-3">
                        <div className="w-16 h-20 bg-luxury-beige rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm line-clamp-1 mb-1">{item.product.name}</p>
                          <p className="text-xs text-luxury-gray mb-2">
                            {item.size} × {item.quantity}
                          </p>
                          <p className="text-sm">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    );
                  })}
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
                  <div className="flex justify-between text-sm">
                    <span className="text-luxury-gray">Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                </div>

                {/* Total */}
                <div className="flex justify-between items-center mb-6">
                  <span className="text-lg">Total</span>
                  <span className="text-2xl">${total.toFixed(2)}</span>
                </div>

                {/* Place Order Button */}
                <Button type="submit" size="lg" fullWidth>
                  Place Order
                </Button>

                <p className="text-xs text-luxury-gray text-center mt-4">
                  By placing your order, you agree to our Terms & Conditions
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
