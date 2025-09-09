
"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import type { Product } from "../lib/api";

type CartItem = Product & { quantity: number };

type CartContextType = {
    items: CartItem[];
    addToCart: (product: Product, qty?: number) => void;
    removeFromCart: (productId: number) => void;
    updateQty: (productId: number, quantity: number) => void;
    clearCart: () => void;
    total: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

const LOCAL_KEY = "ShopingNow_cart_v1";

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [items, setItems] = useState<CartItem[]>([]);

    useEffect(() => {
        try {
            const raw = localStorage.getItem(LOCAL_KEY);
            if (raw) setItems(JSON.parse(raw));
        } catch (e) {
            console.error("Failed to load cart", e);
        }
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem(LOCAL_KEY, JSON.stringify(items));
        } catch (e) {
            console.error("Failed to save cart", e);
        }
    }, [items]);

    const addToCart = (product: Product, qty = 1) => {
        setItems((prev) => {
            const found = prev.find((p) => p.id === product.id);
            if (found) {
                return prev.map((p) =>
                    p.id === product.id ? { ...p, quantity: p.quantity + qty } : p
                );
            }
            return [...prev, { ...product, quantity: qty }];
        });
    };

    const removeFromCart = (productId: number) => {
        setItems((prev) => prev.filter((p) => p.id !== productId));
    };

    const updateQty = (productId: number, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        setItems((prev) => prev.map((p) => (p.id === productId ? { ...p, quantity } : p)));
    };

    const clearCart = () => setItems([]);
    const total = items.reduce((s, it) => s + it.price * it.quantity, 0);

    return (
        <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQty, clearCart, total }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error("useCart must be used within CartProvider");
    return ctx;
};
