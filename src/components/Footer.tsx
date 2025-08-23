"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  const enlaces = [
    { name: "Tienda", href: "/" },
    { name: "Nosotros", href: "/" },
    { name: "Contacto", href: "/" },
  ];

  const redes = [
    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  ];

  return (
  <motion.footer
    id="footer"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    viewport={{ once: true }}
    className="bg-black text-gray-400 mt-12"
  >
  <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
      <motion.div
        id="nosotros"
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        viewport={{ once: true }}
        className="flex flex-col items-center md:items-start gap-3"
      >
        <div className="flex items-center gap-2">
          <Image
            src="/favicon.ico"
            alt="Logo ZapStore"
            width={32}
            height={32}
            className="w-10 h-10"
          />
          <span className="text-white text-xl font-bold">ZapStore</span>
        </div>
        <p className="text-sm text-center md:text-left">
          Tu tienda de zapatos favorita. Estilo, comodidad y calidad.
        </p>
      </motion.div>

        <motion.div
          id="contacto"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col items-center md:items-start gap-3"
        >
          <div className="flex items-center gap-2">
            <span className="text-white text-xl font-bold">Contactos</span>
          </div>
          <p className="text-sm text-center md:text-left">ZapShop@gmail.com</p>
          <p className="text-sm text-center md:text-left">7458-2145</p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col items-center md:items-start gap-2"
        >
          <h3 className="text-white font-semibold mb-2">Enlaces</h3>
          {enlaces.map((link, i) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1, duration: 0.4 }}
              viewport={{ once: true }}
            >
              <Link
                href={link.href}
                className="relative group transition-colors"
              >
                <span className="group-hover:text-white">{link.name}</span>
                <motion.span
                  layoutId="underlineFooter"
                  className="absolute left-0 -bottom-1 w-0 h-[2px] bg-white group-hover:w-full transition-all duration-300"
                />
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col items-center md:items-start gap-2"
        >
          <h3 className="text-white font-semibold mb-2">Síguenos</h3>
          <div className="flex gap-4">
            {redes.map((red, i) => {
              const Icon = red.icon;
              return (
                <motion.div
                  key={red.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
                  viewport={{ once: true }}
                >
                  <Link
                    href={red.href}
                    target="_blank"
                    aria-label={red.label}
                  >
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      <Icon />
                    </motion.div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        viewport={{ once: true }}
        className="border-t border-gray-700 mt-6 py-4 text-center text-xs text-gray-500"
      >
        © {new Date().getFullYear()} ZapStore. Todos los derechos reservados.
      </motion.div>
    </motion.footer>
  );
}
