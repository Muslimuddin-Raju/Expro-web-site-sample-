import { create } from 'zustand';
import { CartItem, Product } from './types';

interface User {
  name: string;
  email: string;
}

interface AppState {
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

export const useStore = create<AppState>((set) => ({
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
}));

export const getCartTotal = (cart: CartItem[]) => {
  return cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
};

export const getCartCount = (cart: CartItem[]) => {
  return cart.reduce((count, item) => count + item.quantity, 0);
};
