import { motion, useMotionValue, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function WrestlerCard({ name, score, tier, slug }) {
  const navigate = useNavigate();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-50, 50], [12, -12]);
  const rotateY = useTransform(x, [-50, 50], [-12, 12]);

  return (
    <motion.div
      onClick={() => navigate(`/wrestler/${slug}`)}   // 🔥 CLICK ACTION
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left - r.width / 2);
        y.set(e.clientY - r.top - r.height / 2);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ rotateX, rotateY }}
      whileHover={{ scale: 1.05 }}
      className="cursor-pointer relative w-[320px] h-[420px]
                 rounded-2xl bg-gradient-to-b from-white/10 to-white/5
                 border border-neonBlue/30 backdrop-blur-xl
                 shadow-[0_0_60px_rgba(0,229,255,0.25)]
                 hologram-card"
    >
      <div className="scanline absolute inset-0" />

      <div className="relative z-10 h-full flex flex-col justify-between p-6 text-center">
        <div>
          <h3 className="text-2xl font-extrabold tracking-widest">{name}</h3>
          <p className="text-neonBlue text-xs tracking-[0.3em] mt-2">{tier}</p>
        </div>

        <div className="flex justify-center">
          <div className="w-24 h-24 rounded-full border-4 border-neonBlue
                          flex items-center justify-center shadow-[0_0_30px_#00E5FF]">
            <span className="text-2xl font-bold">{score}</span>
          </div>
        </div>

        <p className="text-xs uppercase tracking-widest text-white/60">
          Career Power Score
        </p>
      </div>
    </motion.div>
  );
}
