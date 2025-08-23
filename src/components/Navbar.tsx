"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Nosotros", href: "#footer", scroll: true },
    { name: "Contacto", href: "#footer", scroll: true },
  ];

  const handleScroll = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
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
          {navLinks.map((link, i) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
            >
              {link.scroll ? (
                <button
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
                <Link href={link.href} className="relative group">
                  <span className="transition-colors group-hover:text-gray-300">
                    {link.name}
                  </span>
                  <motion.span
                    layoutId="underline"
                    className="absolute left-0 -bottom-1 w-0 h-[2px] bg-white group-hover:w-full transition-all duration-300"
                  />
                </Link>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          className="hidden md:block"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <Link href="/login">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-black px-6 py-2 rounded-full shadow-md hover:bg-gray-200 transition-colors"
          >
            <div className="flex items-center justify-center h-full gap-2">
              <span className="text-black font-medium">Login</span>
            </div>
          </motion.button>
          </Link>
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
        <Link href="/login">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-black px-6 py-2 rounded-full shadow-md hover:bg-gray-200 transition-colors"
          >
            <div className="flex items-center justify-center h-full gap-2">
              <span className="text-black font-medium">Login</span>
            </div>
          </motion.button>
        </Link>
        </motion.div>
      )}
    </motion.nav>
  );
}
