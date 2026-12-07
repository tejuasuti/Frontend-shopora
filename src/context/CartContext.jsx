import { createContext, useContext, useState, useCallback } from 'react';

const CartContext = createContext(null);

/**
 * CartProvider manages the shopping cart state.
 * Prices are calculated dynamically. Ready for backend validation.
 */
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = useCallback((product, selectedSize, selectedColor, quantity = 1) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === selectedSize &&
          item.selectedColor === selectedColor
      );

      if (existingIdx !== -1) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + quantity,
        };
        return updated;
      }

      return [...prev, { product, selectedSize, selectedColor, quantity }];
    });
  }, []);

  const removeFromCart = useCallback((productId, selectedSize, selectedColor) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(item.product.id === productId &&
            item.selectedSize === selectedSize &&
            item.selectedColor === selectedColor)
      )
    );
  }, []);

  const updateQuantity = useCallback((productId, selectedSize, selectedColor, newQty) => {
    if (newQty < 1) return;
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId &&
        item.selectedSize === selectedSize &&
        item.selectedColor === selectedColor
          ? { ...item, quantity: newQty }
          : item
      )
    );
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  // Dynamic calculations
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalOriginal = cartItems.reduce(
    (sum, item) => sum + item.product.originalPrice * item.quantity,
    0
  );
  const totalDiscount = totalOriginal - subtotal;
  const deliveryCharges = subtotal > 999 ? 0 : 99;
  const totalAmount = subtotal + deliveryCharges;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        subtotal,
        totalOriginal,
        totalDiscount,
        deliveryCharges,
        totalAmount,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
