"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  stock: number;
};

export type CartItem = Product & { quantity: number };

type CartContextType = {
  cart: CartItem[];
  products: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  increaseQuantity: (id: number) => void;
  decreaseQuantity: (id: number) => void;
  clearCart: () => void;
  checkout: () => void;
  total: number;
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

const initialProducts: Product[] = [
  { id: 1, name: "Tenis deportivo Pro", price: 120, description: "Tenis de running ultraligeros con máxima amortiguación.", image: "/Zap1.webp", stock: 5 },
  { id: 2, name: "Zapatos de Vestir Clásicos", price: 150, description: "Elegancia y estilo para ocasiones formales.", image: "/Zap2.webp", stock: 3 },
  { id: 3, name: "Tenis Urban Street", price: 95, description: "Diseño urbano y moderno, perfectos para el día a día.", image: "/Zap3.webp", stock: 6 },
  { id: 4, name: "Zapatos de Vestir Premium", price: 180, description: "Zapatos premium de cuero genuino hechos a mano.", image: "/Zap4.webp", stock: 2 },
  { id: 5, name: "Tenis Retro negro con blanco", price: 130, description: "Estilo retro con tecnología moderna para mayor comodidad.", image: "/Zap5.webp", stock: 4 },
  { id: 6, name: "Zapatos de Vestir Cafe", price: 160, description: "Elegancia atemporal con un acabado sofisticado.", image: "/Zap6.jpg", stock: 1 },
  { id: 7, name: "Tenis Performance", price: 110, description: "Tenis diseñados para alto rendimiento deportivo.", image: "/Zap7.jpg", stock: 7 },
  { id: 8, name: "Zapatos de Vestir Modernos", price: 140, description: "Combinación de confort y diseño contemporáneo.", image: "/Zap8.jpg", stock: 2 },
  { id: 9, name: "Tenis Trail Outdoor", price: 160, description: "Tenis ideales para senderismo, resistentes y cómodos.", image: "/Zap9.jpg", stock: 3 },
];

export function CartProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    const productInStock = products.find(p => p.id === product.id);
    
    if (productInStock && productInStock.stock > 0) {
      setCart((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          if (existing.quantity < productInStock.stock) {
            return prev.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            );
          }
          return prev; 
        }
        return [...prev, { ...product, quantity: 1 }];
      });
    }
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const increaseQuantity = (id: number) => {
    const productInStock = products.find(p => p.id === id);
    const itemInCart = cart.find(item => item.id === id);
    
    if (productInStock && itemInCart && itemInCart.quantity < productInStock.stock) {
      setCart((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    }
  };

  const decreaseQuantity = (id: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 }
          : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const checkout = () => {
    setProducts((prev) =>
      prev.map((p) => {
        const itemInCart = cart.find((c) => c.id === p.id);
        if (itemInCart) {
          const newStock = Math.max(0, p.stock - itemInCart.quantity);
          return { ...p, stock: newStock };
        }
        return p;
      })
    );
    clearCart();
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        products,
        setProducts,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        checkout,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de CartProvider");
  return ctx;
};