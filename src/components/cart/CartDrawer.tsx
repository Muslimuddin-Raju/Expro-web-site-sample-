import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useStore, getCartTotal } from '../../store';
import { cn } from '../../lib/utils';
import { Price } from '../ui/Price';
import { Button } from '../ui/Button';

export function CartDrawer() {
  const { isCartOpen, closeCart, cart, updateQuantity, removeFromCart } = useStore();
  const navigate = useNavigate();
  const cartTotal = getCartTotal(cart);

  // Prevent scrolling when cart is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isCartOpen]);

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <>
      {/* Backdrop */}
      {isCartOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/40 transition-opacity"
          onClick={closeCart}
        />
      )}

      {/* Drawer */}
      <div 
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white shadow-2xl transition-transform duration-300 ease-in-out flex flex-col",
          isCartOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-medium text-gray-900 flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" /> Your Cart
          </h2>
          <button onClick={closeCart} className="p-2 -mr-2 text-gray-400 hover:text-gray-900 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4 text-gray-500">
              <ShoppingBag className="h-12 w-12 text-gray-300" />
              <p>Your cart is empty.</p>
              <Button variant="outline" onClick={closeCart}>Continue Shopping</Button>
            </div>
          ) : (
            <ul className="space-y-6">
              {cart.map((item, index) => (
                <li key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}-${index}`} className="flex gap-4">
                  <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-100 bg-gray-50">
                    <img 
                      src={item.product.images[0]} 
                      alt={item.product.name}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between text-base font-medium text-gray-900">
                      <h3 className="line-clamp-2 leading-tight">{item.product.name}</h3>
                      <p className="ml-4"><Price amount={item.product.price * item.quantity} /></p>
                    </div>
                    {(item.selectedColor || item.selectedSize) && (
                      <p className="mt-1 text-sm text-gray-500">
                        {item.selectedColor} {item.selectedSize ? `| ${item.selectedSize}` : ''}
                      </p>
                    )}
                    <div className="flex flex-1 items-end justify-between text-sm">
                      <div className="flex items-center border border-gray-200 rounded-md">
                        <button 
                          className="px-2 py-1 text-gray-500 hover:text-gray-900 disabled:opacity-50"
                          onClick={() => updateQuantity(item.product.id, Math.max(1, item.quantity - 1), item.selectedColor, item.selectedSize)}
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2 py-1 text-center min-w-[2rem] font-medium">{item.quantity}</span>
                        <button 
                          className="px-2 py-1 text-gray-500 hover:text-gray-900"
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.selectedColor, item.selectedSize)}
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button 
                        type="button" 
                        className="font-medium text-gray-500 hover:text-red-600 transition-colors"
                        onClick={() => removeFromCart(item.product.id, item.selectedColor, item.selectedSize)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-gray-100 px-6 py-6 bg-gray-50">
            <div className="flex justify-between text-base font-medium text-gray-900 mb-4">
              <p>Subtotal</p>
              <p><Price amount={cartTotal} /></p>
            </div>
            <p className="text-sm text-gray-500 mb-6">Shipping and taxes calculated at checkout.</p>
            <Button className="w-full" size="lg" onClick={handleCheckout}>
              Checkout
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
