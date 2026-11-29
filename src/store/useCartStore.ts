import { create } from 'zustand';
import { Cart, Product } from '../types';
import { api } from '../services/api';

interface CartState {
  cart: Cart | null;
  isLoading: boolean;
  itemCount: number;
  fetchCart: () => Promise<void>;
  addItem: (product: Product, variant?: string, quantity?: number) => Promise<void>;
  updateItemQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
}

export const useCartStore = create<CartState>((set, get) => ({
  cart: null,
  isLoading: false,
  itemCount: 0,

  fetchCart: async () => {
    set({ isLoading: true });
    try {
      const res = await api.get('/cart');
      const cart: Cart = res.data.cart;
      const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
      set({ cart, itemCount, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  addItem: async (product: Product, variant = '', quantity = 1) => {
    set({ isLoading: true });
    try {
      const res = await api.post('/cart/add', {
        productId: product._id,
        variant,
        quantity,
      });
      const cart: Cart = res.data.cart;
      const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
      set({ cart, itemCount, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  updateItemQuantity: async (itemId: string, quantity: number) => {
    try {
      const res = await api.put(`/cart/items/${itemId}`, { quantity });
      const cart: Cart = res.data.cart;
      const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
      set({ cart, itemCount });
    } catch (error) {
      console.error('Failed to update cart item quantity:', error);
    }
  },

  removeItem: async (itemId: string) => {
    try {
      const res = await api.delete(`/cart/items/${itemId}`);
      const cart: Cart = res.data.cart;
      const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
      set({ cart, itemCount });
    } catch (error) {
      console.error('Failed to remove cart item:', error);
    }
  },

  clearCart: async () => {
    try {
      await api.delete('/cart/clear');
      set({ cart: null, itemCount: 0 });
    } catch (error) {
      console.error('Failed to clear cart:', error);
    }
  },
}));
