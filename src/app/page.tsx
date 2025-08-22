"use client";

import Link from "next/link"
import { motion } from "framer-motion";
import Image from "next/image";
import { FaShoePrints } from "react-icons/fa";
import Carousel from "@/components/Carousel";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center w-full text-white overflow-hidden ">
      <section className="relative flex flex-col items-center justify-center min-h-screen w-full text-center">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/banner.webp"
            alt="Imagen del banner"
            fill
            priority
            style={{ objectFit: "cover" }}
            className="brightness-75"
          />
        </div>
        <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-white to-transparent z-0"></div>

        <div className="flex flex-col items-center px-4 z-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-extrabold flex items-center gap-3 drop-shadow-[2px_2px_2px_black]"
          >
            Bienvenido a <span className="text-gray-300">ZapStore</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 0.5,
              duration: 1.5,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            className="mt-4 text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-gray-200 max-w-xl flex items-center justify-center gap-2 drop-shadow-[2px_2px_2px_black]"
          >
            <FaShoePrints className="text-gray-400" />
            Descuento del 30% en el segundo par
            <FaShoePrints className="text-gray-400" />
          </motion.p>
        </div>
      </section>

      <section className="w-full bg-white py-12">
        <Carousel />

      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="w-full bg-white py-16 flex flex-col items-center text-center px-4 "
      >
        <motion.h2
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-2xl md:text-3xl font-bold text-gray-800 mb-4"
        >
          Para ver nuestros productos inicia sesión
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-gray-600 mb-6 max-w-md"
        >
          Accede a tu cuenta para explorar nuestro catálogo completo y disfrutar de las mejores ofertas.
        </motion.p>

        <Link href="/login">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="px-6 py-3 bg-black text-white rounded-xl shadow-lg hover:bg-gray-800 transition font-semibold"
        >
          Iniciar sesión
        </motion.button>
      </Link>
      </motion.section>
            </section>

    </main>
  );
}
