"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { CartItem, Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity: number, options?: { size?: string; color?: string }) => void;
  removeFromCart: (productId: string, options?: { size?: string; color?: string }) => void;
  updateQuantity: (productId: string, quantity: number, options?: { size?: string; color?: string }) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { toast } = useToast();

  const addToCart = (product: Product, quantity: number, options?: { size?: string; color?: string }) => {
    setCartItems(prevItems => {
      const existingItemIndex = prevItems.findIndex(
        item =>
          item.id === product.id &&
          item.selectedSize === options?.size &&
          item.selectedColor === options?.color
      );

      if (existingItemIndex > -1) {
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex].quantity += quantity;
        return updatedItems;
      } else {
        return [...prevItems, { ...product, quantity, selectedSize: options?.size, selectedColor: options?.color }];
      }
    });

    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const removeFromCart = (productId: string, options?: { size?: string; color?: string }) => {
    setCartItems(prevItems =>
      prevItems.filter(
        item =>
          !(item.id === productId &&
            item.selectedSize === options?.size &&
            item.selectedColor === options?.color)
      )
    );
     toast({
      title: "Item removed",
      description: "The item has been removed from your cart.",
      variant: 'destructive',
    });
  };

  const updateQuantity = (productId: string, quantity: number, options?: { size?: string; color?: string }) => {
    if (quantity <= 0) {
      removeFromCart(productId, options);
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.id === productId &&
          item.selectedSize === options?.size &&
          item.selectedColor === options?.color
            ? { ...item, quantity }
            : item
        )
      );
    }
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);


  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
