"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useCart } from "@/app/context/CartContext"; 
import { ShoppingCart } from "lucide-react";

type Product = {
  id: number;
  name: string;
  price: number; 
  description: string;
  image: string;
  stock: number;
};

const initialProducts: Product[] = [
  { id: 1, name: "Tenis deportivo Pro", price: 120.0, description: "Tenis de running ultraligeros con máxima amortiguación.", image: "/Zap1.webp", stock: 5 },
  { id: 2, name: "Zapatos de Vestir Clásicos", price: 150.0, description: "Elegancia y estilo para ocasiones formales.", image: "/Zap2.webp", stock: 3 },
  { id: 3, name: "Tenis Urban Street", price: 95.0, description: "Diseño urbano y moderno, perfectos para el día a día.", image: "/Zap3.webp", stock: 6 },
  { id: 4, name: "Zapatos de Vestir Premium", price: 180.0, description: "Zapatos premium de cuero genuino hechos a mano.", image: "/Zap4.webp", stock: 2 },
  { id: 5, name: "Tenis Retro negro con blanco", price: 130.0, description: "Estilo retro con tecnología moderna para mayor comodidad.", image: "/Zap5.webp", stock: 4 },
  { id: 6, name: "Zapatos de Vestir Cafe", price: 160.0, description: "Elegancia atemporal con un acabado sofisticado.", image: "/Zap6.jpg", stock: 1 },
  { id: 7, name: "Tenis Performance", price: 110.0, description: "Tenis diseñados para alto rendimiento deportivo.", image: "/Zap7.jpg", stock: 7 },
  { id: 8, name: "Zapatos de Vestir Modernos", price: 140.0, description: "Combinación de confort y diseño contemporáneo.", image: "/Zap8.jpg", stock: 2 },
  { id: 9, name: "Tenis Trail Outdoor", price: 160.0, description: "Tenis ideales para senderismo, resistentes y cómodos.", image: "/Zap9.jpg", stock: 3 },
];

export default function TiendaPage() {
  const [products] = useState<Product[]>(initialProducts);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showConfirmation, setShowConfirmation] = useState<Product | null>(null);

  const { addToCart, products: contextProducts } = useCart();

  const handleAddToCart = (product: Product) => {
    const productInContext = contextProducts.find(p => p.id === product.id);
    
    if (productInContext && productInContext.stock > 0) {
      addToCart(product);
      
      setSelectedProduct(null);
      setShowConfirmation(product);

      setTimeout(() => setShowConfirmation(null), 1500);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 py-12 px-6 md:px-12">
      <h1 className="text-3xl font-bold text-center mb-10 text-gray-800">
        Nuestros Productos
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {products.map((product) => {
          const productInContext = contextProducts.find(p => p.id === product.id);
          const currentStock = productInContext ? productInContext.stock : product.stock;
          
          return (
            <motion.div
              key={product.id}
              whileHover={{ scale: currentStock > 0 ? 1.05 : 1 }}
              whileTap={{ scale: currentStock > 0 ? 0.97 : 1 }}
              onClick={() => currentStock > 0 && setSelectedProduct(product)}
              className={`bg-white p-4 rounded-xl shadow-md transition cursor-pointer ${
                currentStock === 0 ? "opacity-50 cursor-not-allowed" : "hover:shadow-xl"
              }`}
            >
              <div className="w-full h-40 relative mb-3">
                <Image src={product.image} alt={product.name} fill className="object-cover rounded-lg" />
              </div>
              <h2 className="text-lg font-semibold text-gray-800 text-center">{product.name}</h2>
              <p className={`text-sm text-center mt-2 font-medium ${currentStock > 0 ? "text-green-600" : "text-red-500"}`}>
                {currentStock > 0 ? `${currentStock} en stock` : "Agotado"}
              </p>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedProduct && (
          <motion.div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} transition={{ duration: 0.3 }} className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 relative">
              <button onClick={() => setSelectedProduct(null)} className="absolute top-3 right-3 text-gray-500 hover:text-black text-lg">✕</button>
              <div className="w-full h-60 relative mb-4">
                <Image src={selectedProduct.image} alt={selectedProduct.name} fill className="object-cover rounded-xl" />
              </div>
              <h2 className="text-2xl text-gray-800 font-bold mb-2">{selectedProduct.name}</h2>
              <p className="text-gray-600 mb-4">{selectedProduct.description}</p>
              <p className="text-xl font-semibold text-black mb-6">Q{selectedProduct.price}</p>
              
              {(() => {
                const productInContext = contextProducts.find(p => p.id === selectedProduct.id);
                const currentStock = productInContext ? productInContext.stock : selectedProduct.stock;
                
                return (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleAddToCart(selectedProduct)}
                    disabled={currentStock === 0}
                    className={`w-full py-3 rounded-xl font-semibold transition ${
                      currentStock === 0
                        ? "bg-gray-400 text-white cursor-not-allowed"
                        : "bg-black text-white hover:bg-gray-800"
                    }`}
                  >
                    {currentStock === 0 ? "Agotado" : "Agregar al carrito"}
                  </motion.button>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showConfirmation && (
          <motion.div className="fixed inset-0 flex items-center justify-center z-50 bg-black/30 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} transition={{ duration: 0.3 }} className="bg-white p-6 rounded-2xl shadow-2xl max-w-sm w-full text-center">
              <h3 className="text-xl font-semibold text-gray-800 mb-2 flex items-center justify-center gap-2">
                <ShoppingCart className="text-green-500" />
                Producto agregado
              </h3>
              <p className="text-gray-600">{showConfirmation.name} fue agregado al carrito</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}