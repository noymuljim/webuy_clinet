import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "cart";

const loadCart = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
};

export const CartProvider = ({ children }) => {
    const [items, setItems] = useState(loadCart);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        } catch {
            // storage full or blocked: cart stays in memory
        }
    }, [items]);

    // Same product + same variant = one line, quantity added
    const addToCart = (newItem) => {
        setItems((prev) =>
            prev.some((item) => item.id === newItem.id)
                ? prev.map((item) =>
                      item.id === newItem.id
                          ? { ...newItem, quantity: item.quantity + newItem.quantity }
                          : item
                  )
                : [...prev, newItem]
        );
    };

    const changeQuantity = (id, delta) => {
        setItems((prev) =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, quantity: Math.max(1, item.quantity + delta) }
                    : item
            )
        );
    };

    const removeItem = (id) => setItems((prev) => prev.filter((item) => item.id !== id));
    const clearCart = () => setItems([]);

    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <CartContext.Provider
            value={{
                items,
                itemCount,
                subtotal,
                addToCart,
                changeQuantity,
                removeItem,
                clearCart,
                isOpen,
                openCart: () => setIsOpen(true),
                closeCart: () => setIsOpen(false),
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext);
