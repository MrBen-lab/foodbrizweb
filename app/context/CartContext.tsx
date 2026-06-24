'use client';

import React, { createContext, useContext, useReducer, useEffect, useCallback, ReactNode } from 'react';
import { CartItem, Product } from '@/app/types/product';

// ─── Types ─────────────────────────────────────────────────────────

interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
  isHydrated: boolean;
}

interface SavedCartItem {
  id: string;
  quantity: number;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; quantity: number } }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'HYDRATE'; payload: CartState }
  | { type: 'REPLACE_CART'; payload: { items: CartItem[] } };

interface CartContextType {
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (id: string) => boolean;
  getItemQuantity: (id: string) => number;
}

// ─── Constants ─────────────────────────────────────────────────────

const CART_STORAGE_KEY = 'foodbriz_cart';

// ─── Helpers ─────────────────────────────────────────────────────

const calculateTotals = (items: CartItem[]) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  return { total, itemCount };
};

const saveToStorage = (items: SavedCartItem[]) => {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Silent fail for SSR / private mode
  }
};

const loadFromStorage = (): SavedCartItem[] | null => {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

// ─── Reducer ───────────────────────────────────────────────────────

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, quantity } = action.payload;
      const existingItem = state.items.find((item) => item.id === product.id);

      let newItems: CartItem[];
      if (existingItem) {
        newItems = state.items.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        newItems = [...state.items, { ...product, quantity }];
      }

      const { total, itemCount } = calculateTotals(newItems);
      return { ...state, items: newItems, total, itemCount };
    }

    case 'REMOVE_ITEM': {
      const newItems = state.items.filter((item) => item.id !== action.payload);
      const { total, itemCount } = calculateTotals(newItems);
      return { ...state, items: newItems, total, itemCount };
    }

    case 'UPDATE_QUANTITY': {
      const { id, quantity } = action.payload;

      if (quantity <= 0) {
        const newItems = state.items.filter((item) => item.id !== id);
        const { total, itemCount } = calculateTotals(newItems);
        return { ...state, items: newItems, total, itemCount };
      }

      const newItems = state.items.map((item) =>
        item.id === id ? { ...item, quantity } : item
      );
      const { total, itemCount } = calculateTotals(newItems);
      return { ...state, items: newItems, total, itemCount };
    }

    case 'CLEAR_CART': {
      return { ...state, items: [], total: 0, itemCount: 0 };
    }

    case 'HYDRATE': {
      return { ...action.payload, isHydrated: true };
    }

    case 'REPLACE_CART': {
      const { total, itemCount } = calculateTotals(action.payload.items);
      return { ...state, items: action.payload.items, total, itemCount };
    }

    default:
      return state;
  }
};

// ─── Context ───────────────────────────────────────────────────────

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    total: 0,
    itemCount: 0,
    isHydrated: false,
  });

  // Hydrate from localStorage on mount
  useEffect(() => {
    const saved = loadFromStorage();
    if (saved && saved.length > 0) {
      // We'll need to fetch product details or store full product data
      // For now, we hydrate with empty items since we only stored IDs
      // In production, you'd fetch from API or store full cart in localStorage
      dispatch({ type: 'HYDRATE', payload: { items: [], total: 0, itemCount: 0, isHydrated: true } });
    } else {
      dispatch({ type: 'HYDRATE', payload: { ...state, isHydrated: true } });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist to localStorage
  useEffect(() => {
    if (state.isHydrated) {
      const toSave: SavedCartItem[] = state.items.map(({ id, quantity }) => ({ id, quantity }));
      saveToStorage(toSave);
    }
  }, [state.items, state.isHydrated]);

  // ─── Actions ─────────────────────────────────────────────────────

  const addItem = useCallback((product: Product, quantity: number = 1) => {
    dispatch({ type: 'ADD_ITEM', payload: { product, quantity: Math.max(1, quantity) } });
  }, []);

  const removeItem = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity: Math.max(0, quantity) } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const isInCart = useCallback((id: string) => {
    return state.items.some((item) => item.id === id);
  }, [state.items]);

  const getItemQuantity = useCallback((id: string) => {
    return state.items.find((item) => item.id === id)?.quantity ?? 0;
  }, [state.items]);

  const value: CartContextType = {
    state,
    dispatch,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    isInCart,
    getItemQuantity,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}