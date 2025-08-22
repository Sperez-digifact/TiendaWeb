"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

type Product = {
  id: number;
  name: string;
  price: string;
  description: string;
  image: string;
  stock: number;
};

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Tenis deportivo Pro",
    price: "Q120.00",
    description: "Tenis de running ultraligeros con máxima amortiguación.",
    image: "/Zap1.webp",
    stock: 5,
  },
  {
    id: 2,
    name: "Zapatos de Vestir Clásicos",
    price: "Q150.00",
    description: "Elegancia y estilo para ocasiones formales.",
    image: "/Zap2.webp",
    stock: 3,
  },
  {
    id: 3,
    name: "Tenis Urban Street",
    price: "Q95.00",
    description: "Diseño urbano y moderno, perfectos para el día a día.",
    image: "/Zap3.webp",
    stock: 6,
  },
  {
    id: 4,
    name: "Zapatos de Vestir Premium",
    price: "Q180.00",
    description: "Zapatos premium de cuero genuino hechos a mano.",
    image: "/Zap4.webp",
    stock: 2,
  },
  {
    id: 5,
    name: "Tenis Retro negro con blanco",
    price: "Q130.00",
    description: "Estilo retro con tecnología moderna para mayor comodidad.",
    image: "/Zap5.webp",
    stock: 4,
  },
  {
    id: 6,
    name: "Zapatos de Vestir Cafe",
    price: "Q160.00",
    description: "Elegancia atemporal con un acabado sofisticado.",
    image: "/Zap6.jpg",
    stock: 1,
  },
  {
    id: 7,
    name: "Tenis Performance",
    price: "Q110.00",
    description: "Tenis diseñados para alto rendimiento deportivo.",
    image: "/Zap7.jpg",
    stock: 7,
  },
  {
    id: 8,
    name: "Zapatos de Vestir Modernos",
    price: "Q140.00",
    description: "Combinación de confort y diseño contemporáneo.",
    image: "/Zap8.jpg",
    stock: 2,
  },
  {
    id: 9,
    name: "Tenis Trail Outdoor",
    price: "$160.00",
    description: "Tenis ideales para senderismo, resistentes y cómodos.",
    image: "/Zap9.jpg",
    stock: 3,
  },
];

export default function TiendaPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleBuy = (product: Product) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === product.id
          ? { ...p, stock: p.stock > 0 ? p.stock - 1 : 0 }
          : p
      )
    );
    setSelectedProduct(null);
    alert(`¡Gracias por tu compra de: ${product.name}!`);
  };

  return (
    <main className="min-h-screen bg-gray-100 py-12 px-6 md:px-12">
      <h1 className="text-3xl font-bold text-center mb-10">Nuestra Tienda</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {products.map((product) => (
          <motion.div
            key={product.id}
            whileHover={{ scale: product.stock > 0 ? 1.05 : 1 }}
            whileTap={{ scale: product.stock > 0 ? 0.97 : 1 }}
            onClick={() =>
              product.stock > 0 ? setSelectedProduct(product) : null
            }
            className={`bg-white p-4 rounded-xl shadow-md transition cursor-pointer ${
              product.stock === 0 ? "opacity-50 cursor-not-allowed" : "hover:shadow-xl"
            }`}
          >
            <div className="w-full h-40 relative mb-3">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover rounded-lg"
              />
            </div>
            <h2 className="text-lg font-semibold text-gray-800 text-center">
              {product.name}
            </h2>
            <p
              className={`text-sm text-center mt-2 font-medium ${
                product.stock > 0 ? "text-green-600" : "text-red-500"
              }`}
            >
              {product.stock > 0
                ? `${product.stock} en stock`
                : "Agotado"}
            </p>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 relative"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-3 right-3 text-gray-500 hover:text-black text-lg"
              >
                ✕
              </button>

              <div className="w-full h-60 relative mb-4">
                <Image
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  fill
                  className="object-cover rounded-xl"
                />
              </div>

              {/* Info */}
              <h2 className="text-2xl font-bold mb-2">
                {selectedProduct.name}
              </h2>
              <p className="text-gray-600 mb-4">
                {selectedProduct.description}
              </p>
              <p className="text-xl font-semibold text-black mb-6">
                {selectedProduct.price}
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleBuy(selectedProduct)}
                disabled={selectedProduct.stock === 0}
                className={`w-full py-3 rounded-xl font-semibold transition ${
                  selectedProduct.stock === 0
                    ? "bg-gray-400 text-white cursor-not-allowed"
                    : "bg-black text-white hover:bg-gray-800"
                }`}
              >
                {selectedProduct.stock === 0 ? "Agotado" : "Comprar"}
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
