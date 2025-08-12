import React, { createContext, useState, useEffect, useContext } from 'react';
import { AuthContext } from './AuthProvider';

export const CartContext = createContext();

function CartProvider({ children }) {
  const { user } = useContext(AuthContext);

  const [cart, setCart] = useState(() => {
    if (user) {
      const savedCart = localStorage.getItem(`cart_user_${user.id}`);
      return savedCart ? JSON.parse(savedCart) : [];
    }
    return [];
  });

  useEffect(() => {
    if (user) {
      // When user logs in or changes, load cart from localStorage
      const savedCart = localStorage.getItem(`cart_user_${user.id}`);
      setCart(savedCart ? JSON.parse(savedCart) : []);
    } else {
      // When user logs out, clear cart state
      setCart([]);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(`cart_user_${user.id}`, JSON.stringify(cart));
    }
  }, [cart, user]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, amount: item.amount + 1 } : item
        );
      } else {
        return [...prevCart, { ...product, amount: 1 }];
      }
    });
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;
