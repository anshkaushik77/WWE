import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const linkClass = (path) =>
    `transition ${
      location.pathname === path
        ? "text-neonBlue"
        : "text-white/80 hover:text-neonBlue"
    }`;

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50
                 bg-white/5 backdrop-blur-xl border border-white/10
                 rounded-full px-10 py-4"
    >
      <ul className="flex items-center gap-10 text-sm uppercase tracking-widest">

        {/* BRAND */}
        <Link
          to="/"
          className="text-neonBlue font-bold tracking-[0.25em]"
        >
          Legacy
        </Link>

        {/* MAIN LINKS */}
        <Link to="/wrestlers" className={linkClass("/wrestlers")}>
          Wrestlers
        </Link>

        <Link to="/compare" className={linkClass("/compare")}>
          Compare
        </Link>

        {/* DIVIDER */}
        <span className="w-px h-6 bg-white/20" />

        {/* GM MODE */}
        <Link
          to="/gm/setup"
          className={`px-4 py-2 rounded-full border
            ${
              location.pathname.startsWith("/gm")
                ? "border-neonBlue text-neonBlue"
                : "border-white/20 text-white/80 hover:border-neonBlue hover:text-neonBlue"
            }
          `}
        >
          GM Mode
        </Link>

      </ul>
    </motion.nav>
  );
}
