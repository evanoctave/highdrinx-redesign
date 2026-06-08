'use client';

import { createContext, useContext, useEffect, useReducer } from 'react';

export type CartItem = {
    slug: string;
    name: string;
    price: number;
    quantity: number;
};

type CartState = { items: CartItem[] };

type CartAction =
    | { type: 'ADD'; item: Omit<CartItem, 'quantity'> }
    | { type: 'REMOVE'; slug: string }
    | { type: 'SET_QTY'; slug: string; quantity: number }
    | { type: 'CLEAR' };

function reducer(state: CartState, action: CartAction): CartState {
    switch (action.type) {
        case 'ADD': {
            const existing = state.items.find(i => i.slug === action.item.slug);
            if (existing) {
                return {
                    items: state.items.map(i =>
                        i.slug === action.item.slug ? { ...i, quantity: i.quantity + 1 } : i
                    ),
                };
            }
            return { items: [...state.items, { ...action.item, quantity: 1 }] };
        }
        case 'REMOVE':
            return { items: state.items.filter(i => i.slug !== action.slug) };
        case 'SET_QTY':
            if (action.quantity <= 0) {
                return { items: state.items.filter(i => i.slug !== action.slug) };
            }
            return {
                items: state.items.map(i =>
                    i.slug === action.slug ? { ...i, quantity: action.quantity } : i
                ),
            };
        case 'CLEAR':
            return { items: [] };
        default:
            return state;
    }
}

type CartContextValue = {
    items: CartItem[];
    add: (item: Omit<CartItem, 'quantity'>) => void;
    remove: (slug: string) => void;
    setQty: (slug: string, quantity: number) => void;
    clear: () => void;
    total: number;
    count: number;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = 'highdrinx-cart';

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [state, dispatch] = useReducer(reducer, { items: [] }, () => {
        if (typeof window === 'undefined') return { items: [] };
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            return stored ? JSON.parse(stored) : { items: [] };
        } catch {
            return { items: [] };
        }
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }, [state]);

    const total = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const count = state.items.reduce((sum, i) => sum + i.quantity, 0);

    return (
        <CartContext.Provider
            value={{
                items: state.items,
                add: (item) => dispatch({ type: 'ADD', item }),
                remove: (slug) => dispatch({ type: 'REMOVE', slug }),
                setQty: (slug, quantity) => dispatch({ type: 'SET_QTY', slug, quantity }),
                clear: () => dispatch({ type: 'CLEAR' }),
                total,
                count,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used inside CartProvider');
    return ctx;
}
