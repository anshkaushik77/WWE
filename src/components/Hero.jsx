import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col justify-center items-center overflow-hidden">

      {/* BACKGROUND GRADIENT */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#050B1E] to-[#020617]" />

      {/* GLOW BLOBS */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-neonBlue/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-neonPurple/20 rounded-full blur-3xl animate-pulse" />

      {/* CONTENT */}
      <div className="relative z-10 flex flex-col items-center text-center">

        {/* WWE LOGO */}
        <motion.img
          src="/wwe-logo.png"
          alt="WWE Logo"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="w-28 mb-8 drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]"
        />

        {/* GLITCH TITLE */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative text-5xl md:text-7xl font-extrabold tracking-widest text-white glitch"
        >
          LEGACIES ARE NOT TOLD
        </motion.h1>

        {/* SUBTITLE */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-6 text-neonBlue text-lg tracking-[0.3em] uppercase"
        >
          They are measured
        </motion.p>

      </div>
    </section>
  );
}
