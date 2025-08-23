"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/app/context/CartContext";

export default function ShopNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showCartModal, setShowCartModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const [formData, setFormData] = useState({
    address: "",
    cardNumber: "",
    expDate: "",
    cvv: "",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const { cart, total, checkout } = useCart();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { name: "Tienda", href: "/shop", scroll: false },
    { name: "Nosotros", href: "#footer", scroll: true },
    { name: "Contacto", href: "#footer", scroll: true },
  ];

  const handleScroll = (id: string) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    const cardRegex = /^[0-9]{16}$/;
    if (!cardRegex.test(formData.cardNumber.replace(/\s+/g, ""))) {
      newErrors.cardNumber = "Número de tarjeta inválido (16 dígitos).";
    }

    const expRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    if (!expRegex.test(formData.expDate)) {
      newErrors.expDate = "Formato inválido (MM/YY).";
    } else {
      const [month, year] = formData.expDate.split("/").map(Number);
      const currentDate = new Date();
      const expDate = new Date(2000 + year, month - 1);
      if (expDate < currentDate) {
        newErrors.expDate = "La tarjeta está vencida.";
      }
    }

    const cvvRegex = /^[0-9]{3,4}$/;
    if (!cvvRegex.test(formData.cvv)) {
      newErrors.cvv = "CVV inválido.";
    }

    if (!formData.address.trim()) {
      newErrors.address = "La dirección es requerida.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

const handleCheckout = () => {
  if (!validateForm()) return;

  checkout();

  setShowCartModal(false);
  setShowSuccessModal(true);
  setTimeout(() => setShowSuccessModal(false), 1500);
};


  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full bg-black text-white px-6 py-4 shadow-md"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Link href="/" className="flex items-center gap-2">
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="text-xl sm:text-2xl font-bold tracking-wide cursor-pointer"
            >
              ZapStore
            </motion.span>
          </Link>
        </motion.div>

        <div className="hidden md:flex gap-6 text-sm font-medium">
          {navLinks.map((link, i) =>
            link.scroll ? (
              <button
                key={link.name}
                onClick={() => handleScroll("footer")}
                className="relative group"
              >
                <span className="transition-colors group-hover:text-gray-300">
                  {link.name}
                </span>
                <motion.span
                  layoutId="underline"
                  className="absolute left-0 -bottom-1 w-0 h-[2px] bg-white group-hover:w-full transition-all duration-300"
                />
              </button>
            ) : (
              <Link
                key={link.name}
                href={link.href}
                className="relative group"
              >
                <span className="transition-colors group-hover:text-gray-300">
                  {link.name}
                </span>
                <motion.span
                  layoutId="underline"
                  className="absolute left-0 -bottom-1 w-0 h-[2px] bg-white group-hover:w-full transition-all duration-300"
                />
              </Link>
            )
          )}
        </div>

        <motion.div
          className="hidden md:block relative"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-black px-4 py-2 rounded-full shadow-md hover:bg-gray-200 transition-colors relative flex items-center gap-2"
            onClick={() => setShowCartModal(true)}
          >
            <ShoppingCart size={20} className="text-black" />
            <span className="text-black font-medium">Carrito</span>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </motion.button>
        </motion.div>

        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="md:hidden mt-4 flex flex-col items-center gap-4 bg-black text-white px-6 py-4 rounded-lg"
        >
          {navLinks.map((link) =>
            link.scroll ? (
              <button
                key={link.name}
                onClick={() => {
                  handleScroll("footer");
                  setIsOpen(false);
                }}
                className="hover:text-gray-300 transition text-left"
              >
                {link.name}
              </button>
            ) : (
              <Link
                key={link.name}
                href={link.href}
                className="hover:text-gray-300 transition"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            )
          )}

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-black px-4 py-2 rounded-full shadow-md hover:bg-gray-200 transition-colors relative flex items-center gap-2"
            onClick={() => setShowCartModal(true)}
          >
            <ShoppingCart size={20} className="text-black" />
            <span>Carrito</span>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </motion.button>
        </motion.div>
      )}

      <AnimatePresence>
        {showCartModal && (
          <motion.div
            className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-6 rounded-2xl shadow-2xl max-w-md w-full"
            >
              <h2 className="text-2xl font-bold mb-4 text-gray-800">
                Confirmar Compra
              </h2>

              {cart.length === 0 ? (
                <p className="text-gray-800 mb-4 text-center">
                  No hay productos en el carrito.
                </p>
              ) : (
                <>
                  <div className="max-h-60 overflow-y-auto mb-4 border border-gray-300 rounded p-2">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-between mb-2 border-b border-gray-200 pb-1 text-gray-800"
                      >
                        <span className="font-medium">
                          {item.name} x {item.quantity}
                        </span>
                        <span className="font-semibold">
                          Q{(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                    <div className="flex justify-between mt-2 font-bold text-gray-800">
                      <span>Total:</span>
                      <span>Q{total.toFixed(2)}</span>
                    </div>
                  </div>

                  <input
                    type="text"
                    placeholder="Dirección"
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                    className="w-full mb-1 p-2 border border-gray-300 rounded bg-white text-gray-800 placeholder-gray-600"
                  />
                  {errors.address && (
                    <p className="text-red-500 text-sm mb-2">
                      {errors.address}
                    </p>
                  )}

                  <input
                    type="text"
                    placeholder="Número de tarjeta"
                    value={formData.cardNumber}
                    onChange={(e) =>
                      setFormData({ ...formData, cardNumber: e.target.value })
                    }
                    className="w-full mb-1 p-2 border border-gray-300 rounded bg-white text-gray-800 placeholder-gray-600"
                  />
                  {errors.cardNumber && (
                    <p className="text-red-500 text-sm mb-2">
                      {errors.cardNumber}
                    </p>
                  )}

                  <div className="flex gap-2 mb-1">
                    <div className="w-1/2">
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={formData.expDate}
                        onChange={(e) =>
                          setFormData({ ...formData, expDate: e.target.value })
                        }
                        className="w-full p-2 border border-gray-300 rounded bg-white text-gray-800 placeholder-gray-600"
                      />
                      {errors.expDate && (
                        <p className="text-red-500 text-sm">
                          {errors.expDate}
                        </p>
                      )}
                    </div>
                    <div className="w-1/2">
                      <input
                        type="text"
                        placeholder="CVV"
                        value={formData.cvv}
                        onChange={(e) =>
                          setFormData({ ...formData, cvv: e.target.value })
                        }
                        className="w-full p-2 border border-gray-300 rounded bg-white text-gray-800 placeholder-gray-600"
                      />
                      {errors.cvv && (
                        <p className="text-red-500 text-sm">{errors.cvv}</p>
                      )}
                    </div>
                  </div>
                </>
              )}

              <div className="flex gap-3 mt-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCheckout}
                  disabled={cart.length === 0}
                  className={`flex-1 py-2 rounded-xl font-semibold transition ${
                    cart.length === 0
                      ? "bg-gray-400 text-white cursor-not-allowed"
                      : "bg-green-600 text-white hover:bg-green-700"
                  }`}
                >
                  Confirmar
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowCartModal(false)}
                  className="flex-1 py-2 bg-gray-300 text-gray-800 rounded-xl font-semibold hover:bg-gray-400 transition"
                >
                  Cancelar
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
  
      <AnimatePresence>
      {showSuccessModal && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center z-50 bg-black/30 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white p-6 rounded-2xl shadow-2xl max-w-sm w-full text-center"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              ✅ Compra realizada con éxito
            </h3>
            <p className="text-gray-600">Gracias por tu compra</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>

    </motion.nav>
  );
}
