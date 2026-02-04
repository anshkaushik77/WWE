import { motion } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";

function getHeatStyles(heat) {
  return {
    bg: "bg-gradient-to-br from-[#060a18] to-[#040815]",
    glow:
      heat >= 90
        ? "shadow-[0_0_30px_rgba(0,229,255,0.45)]"
        : "shadow-[0_0_15px_rgba(0,229,255,0.2)]",
    bar: "bg-neonBlue",
  };
}

export default function Rivalries({ data }) {
  const navigate = useNavigate();
  const { slug } = useParams();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
      {data.map((rival, index) => {
        const styles = getHeatStyles(rival.heat);

        return (
          <motion.div
            key={index}
            onClick={() =>
              navigate(`/vs/${slug}/${rival.opponent.toLowerCase().replaceAll(" ", "-")}`)
            }
            whileHover={{ scale: 1.03 }}
            className={`cursor-pointer rounded-xl p-6
                        ${styles.bg}
                        border border-white/10
                        ${styles.glow}`}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold tracking-widest">
                {rival.opponent}
              </h3>

              <span className="text-sm text-white/60">
                {rival.heat}
              </span>
            </div>

            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className={`h-full ${styles.bar}`}
                style={{ width: `${rival.heat}%` }}
              />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
