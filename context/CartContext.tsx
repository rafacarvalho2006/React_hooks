import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

interface Produto {
  id: string;
  nome: string;
  preco: number;
}

interface CartContextData {
  items: Produto[];
  addToCart: (item: Produto) => void;
  removeFromCart: (id: string) => void;
  totalCarrinho: number;
}

const CartContext = createContext<CartContextData>({} as CartContextData);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<Produto[]>([]);

  
  const addToCart = useCallback((item: Produto) => {
    setItems((state) => [...state, item]);
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setItems((state) => state.filter((item) => item.id !== id));
  }, []);

 
  const totalCarrinho = useMemo(() => {
    return items.reduce((acc, item) => acc + item.preco, 0);
  }, [items]);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, totalCarrinho }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);