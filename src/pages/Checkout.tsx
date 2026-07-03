import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, CreditCard } from 'lucide-react';
import { useStore, getCartTotal } from '../store';
import { Price, useCurrencyConverter } from '../components/ui/Price';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export function Checkout() {
  const { format } = useCurrencyConverter();
  const { cart, clearCart } = useStore();
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);

  const subtotal = getCartTotal(cart);
  const shipping = subtotal > 150 ? 0 : 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate order processing
    setTimeout(() => {
      setIsSuccess(true);
      clearCart();
    }, 1500);
  };

  if (cart.length === 0 && !isSuccess) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Add some items to your cart to checkout.</p>
        <Button onClick={() => navigate('/shop')}>Return to Shop</Button>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="container mx-auto px-4 py-32 text-center max-w-lg">
        <div className="flex justify-center mb-6">
          <CheckCircle2 className="h-20 w-20 text-green-500" />
        </div>
        <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">Order Confirmed!</h1>
        <p className="text-gray-600 mb-8">
          Thank you for your purchase. We've received your order and will notify you when it ships.
          Order #ORD-{Math.floor(Math.random() * 1000000)}
        </p>
        <Button onClick={() => navigate('/')} size="lg" className="w-full">
          Return Home
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900 mb-8">Secure Checkout</h1>
        
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Checkout Form */}
          <div className="flex-1 space-y-8">
            <form id="checkout-form" onSubmit={handleSubmit} className="space-y-8 bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm">
              
              {/* Contact Info */}
              <section>
                <h2 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                      <Input required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                      <Input required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <Input type="email" required />
                  </div>
                </div>
              </section>

              <hr className="border-gray-100" />

              {/* Shipping Address */}
              <section>
                <h2 className="text-lg font-medium text-gray-900 mb-4">Shipping Address</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Street Address</label>
                    <Input required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                      <Input required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">State / Province</label>
                      <Input required />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">ZIP / Postal Code</label>
                      <Input required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                      <select className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2">
                        <option>United States</option>
                        <option>Canada</option>
                        <option>United Kingdom</option>
                        <option>Australia</option>
                      </select>
                    </div>
                  </div>
                </div>
              </section>

              <hr className="border-gray-100" />

              {/* Payment Info */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-medium text-gray-900">Payment Method</h2>
                  <div className="flex gap-2 text-gray-400">
                    <CreditCard className="h-5 w-5" />
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-md border border-gray-200 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                    <Input placeholder="0000 0000 0000 0000" required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Expiration Date</label>
                      <Input placeholder="MM/YY" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">CVC</label>
                      <Input placeholder="123" required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name on Card</label>
                    <Input required />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                  <ShieldCheck className="h-4 w-4 text-green-600" />
                  Your payment information is encrypted and secure.
                </div>
              </section>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:w-96 flex-shrink-0">
            <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm sticky top-24">
              <h2 className="text-lg font-medium text-gray-900 mb-6">Order Summary</h2>
              
              <ul className="space-y-4 mb-6 divide-y divide-gray-100">
                {cart.map((item, index) => (
                  <li key={index} className="flex gap-4 pt-4 first:pt-0">
                    <div className="h-16 w-16 flex-shrink-0 bg-gray-100 rounded border border-gray-200">
                      <img src={item.product.images[0]} alt={item.product.name} className="h-full w-full object-cover rounded" />
                    </div>
                    <div className="flex-1 text-sm">
                      <h4 className="font-medium text-gray-900 line-clamp-2">{item.product.name}</h4>
                      <div className="text-gray-500 mt-1">
                        Qty: {item.quantity} {item.selectedColor ? `| ${item.selectedColor}` : ''}
                      </div>
                      <div className="font-medium text-gray-900 mt-1">
                        <Price amount={item.product.price * item.quantity} />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="space-y-3 pt-6 border-t border-gray-100 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span><Price amount={subtotal} /></span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : format(shipping)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Estimated Tax</span>
                  <span><Price amount={tax} /></span>
                </div>
                <div className="flex justify-between text-base font-bold text-gray-900 pt-3 border-t border-gray-100">
                  <span>Total</span>
                  <span><Price amount={total} /></span>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <Button type="submit" form="checkout-form" size="lg" className="w-full text-base">
                  Pay {format(total)}
                </Button>
                <div className="text-center text-xs text-gray-500">
                  By confirming your order, you agree to our Terms of Service and Privacy Policy.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
