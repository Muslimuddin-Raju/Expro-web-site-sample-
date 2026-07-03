import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product, Review } from './types';

interface User {
  uid: string;
  name: string;
  email: string;
  photoURL?: string;
}

interface AppState {
  currency: string;
  setCurrency: (currency: string) => void;
  reviews: Review[];
  addReview: (review: Review) => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  clearWishlist: () => void;
  compareList: string[];
  toggleCompare: (productId: string) => void;
  clearCompare: () => void;
  cart: CartItem[];
  isCartOpen: boolean;
  user: User | null;
  addToCart: (product: Product, quantity?: number, color?: string, size?: string) => void;
  removeFromCart: (productId: string, color?: string, size?: string) => void;
  updateQuantity: (productId: string, quantity: number, color?: string, size?: string) => void;
  clearCart: () => void;
  toggleCart: () => void;
  closeCart: () => void;
  login: (user: User) => void;
  logout: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
  currency: 'USD',
  setCurrency: (currency) => set({ currency }),
  reviews: [],
  addReview: (review) => set((state) => ({ reviews: [review, ...state.reviews] })),
  wishlist: [],
  toggleWishlist: (productId) => set((state) => ({
    wishlist: state.wishlist.includes(productId)
      ? state.wishlist.filter(id => id !== productId)
      : [...state.wishlist, productId]
  })),
  clearWishlist: () => set({ wishlist: [] }),
  cart: [],
  isCartOpen: false,
  user: null,
  compareList: [],
  toggleCompare: (productId) => set((state) => ({
    compareList: state.compareList.includes(productId)
      ? state.compareList.filter(id => id !== productId)
      : state.compareList.length < 4 ? [...state.compareList, productId] : state.compareList
  })),
  clearCompare: () => set({ compareList: [] }),
  login: (user) => set({ user }),
  logout: () => set({ user: null }),
  addToCart: (product, quantity = 1, color, size) => set((state) => {
    const existingItemIndex = state.cart.findIndex(
      (item) => item.product.id === product.id && item.selectedColor === color && item.selectedSize === size
    );

    if (existingItemIndex >= 0) {
      const newCart = [...state.cart];
      newCart[existingItemIndex].quantity += quantity;
      return { cart: newCart, isCartOpen: true };
    }

    return { 
      cart: [...state.cart, { product, quantity, selectedColor: color, selectedSize: size }],
      isCartOpen: true 
    };
  }),
  removeFromCart: (productId, color, size) => set((state) => ({
    cart: state.cart.filter((item) => 
      !(item.product.id === productId && item.selectedColor === color && item.selectedSize === size)
    )
  })),
  updateQuantity: (productId, quantity, color, size) => set((state) => ({
    cart: state.cart.map((item) => 
      (item.product.id === productId && item.selectedColor === color && item.selectedSize === size)
        ? { ...item, quantity }
        : item
    )
  })),
  clearCart: () => set({ cart: [] }),
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
  closeCart: () => set({ isCartOpen: false })
    }),
    {
      name: 'ecommerce-storage',
      partialize: (state) => ({ wishlist: state.wishlist, reviews: state.reviews, currency: state.currency }), // Only persist wishlist
    }
  )
);

export const getCartTotal = (cart: CartItem[]) => {
  return cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
};

export const getCartCount = (cart: CartItem[]) => {
  return cart.reduce((count, item) => count + item.quantity, 0);
};
