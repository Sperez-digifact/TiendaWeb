"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { useRouter } from "next/navigation";
import React from "react";

function ParticlesBackground({ show }: { show: boolean }) {
  const [engineReady, setEngineReady] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setEngineReady(true));
  }, []);

  const particlesOptions = useMemo(
    () => ({
      fullScreen: { enable: false },
      background: { color: { value: "transparent" } },
      fpsLimit: 60,
      interactivity: {
        events: {
          onClick: { enable: true, mode: "push" },
          onHover: { enable: true, mode: "repulse" },
          resize: true,
        },
        modes: {
          push: { quantity: 4 },
          repulse: { distance: 100, duration: 0.4 },
        },
      },
      particles: {
        color: {
          value: ["#000000", "#06005cff", "#a5a5a5ff", "#005383ff"],
        },
        links: {
          color: "#9ca3af",
          distance: 150,
          enable: true,
          opacity: 0.4,
          width: 1,
        },
        move: { enable: true, speed: 2, outModes: { default: "bounce" } },
        number: { value: 60, density: { enable: true, area: 800 } },
        opacity: { value: 0.6, animation: { enable: true, speed: 1 } },
        shape: { type: "circle" },
        size: { value: { min: 2, max: 6 }, animation: { enable: true } },
      },
      detectRetina: true,
    }),
    []
  );

  if (!engineReady) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: show ? 1 : 0 }} 
      transition={{ duration: 1.5 }}
      className="absolute inset-0 z-0 pointer-events-none"
    >
      <Particles id="tsparticles" options={particlesOptions} />
    </motion.div>
  );
}

const MemoizedParticles = React.memo(ParticlesBackground);

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showParticles, setShowParticles] = useState(true); 
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      email === "samuelperez.digifact@gmail.com" &&
      password === "Digifact123"
    ) {
      setShowParticles(false);

      setTimeout(() => {
        router.push("/shop");
      }, 1500); 
    } else {
      setError("Credenciales incorrectas. Intenta de nuevo.");
    }
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 px-4 overflow-hidden">
      <MemoizedParticles show={showParticles} /> 

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative z-10"
      >
        <h1 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-6">
          Iniciar sesión
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-1 focus:ring-black text-gray-800 placeholder-gray-500"
          />

          <div className="relative w-full">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-1 focus:ring-black text-gray-800 placeholder-gray-500 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-black"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {error && (
            <p className="text-red-500 text-sm font-medium text-center">
              {error}
            </p>
          )}

          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
          >
            Entrar
          </motion.button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-sm font-medium text-gray-600 hover:text-black transition"
          >
            ← Volver al inicio
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
