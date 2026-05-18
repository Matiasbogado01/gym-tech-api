import { motion } from "framer-motion";
import QRCode from "react-qr-code";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const [token, setToken] = useState("");

  useEffect(() => {
    createQr();
  }, []);

  const createQr = async () => {
    try {
      const res = await fetch("http://localhost:3001/qr");
      const data = await res.json();

      setToken(data.token);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <section className="px-10 py-24 flex justify-between items-center flex-wrap gap-10">
      
      {/* TEXTO */}
      <div className="max-w-xl">
        <p className="text-xs text-yellow-400 mb-4">
          SAAS PARA GIMNASIOS
        </p>

        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-6xl font-extrabold leading-tight"
        >
          GESTIÓN <br />
          <span className="text-yellow-400">TOTAL</span> <br />
          DE TU GYM
        </motion.h1>

        <p className="text-gray-400 max-w-xl mb-10 text-lg mt-6">
          Reservá clases, gestioná tu progreso y entrená como un profesional.
        </p>

        <div className="flex gap-4 flex-wrap">
          <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-bold hover:scale-105 transition">
            Primer clase de prueba
          </button>

          <a
            href="/login"
            className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-bold hover:scale-105 transition"
          >
            Empezar ahora
          </a>

          <a
            href="#clases"
            className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-bold hover:scale-105 transition"
          >
            Ver clases
          </a>
        </div>
      </div>

      {/* CARD QR */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-zinc-900 p-6 rounded-2xl w-[350px] border border-zinc-800 shadow-2xl"
      >
        <div className="bg-white h-56 rounded-xl mb-4 flex items-center justify-center">
          {token ? (
  <QRCode
  value={`http://localhost:5173/qr-login/${token}`}
  size={180}
/>
          ) : (
            <span className="text-black">Generando QR...</span>
          )}
        </div>

        <div className="text-center mb-4">
          <p className="text-lg font-bold">
            Login rápido con QR
          </p>

          <p className="text-gray-400 text-sm mt-2">
            Escaneá el código desde tu celular para ingresar automáticamente.
          </p>
        </div>

        <div className="flex justify-between text-sm text-gray-400">
          <span>12 sesiones</span>
          <span>8KG progreso</span>
        </div>
      </motion.div>
    </section>
  );
}