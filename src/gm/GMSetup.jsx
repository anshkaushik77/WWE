import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GM_PROFILES, STARTING_BUDGET } from "./gmData";

const BRANDS = [
  { id: "raw", name: "RAW", logo: "/brands/raw.png" },
  { id: "smackdown", name: "SMACKDOWN", logo: "/brands/smackdown.png" },
  { id: "nxt", name: "NXT", logo: "/brands/nxt.png" },
];

export default function GMSetup() {
  const navigate = useNavigate();

  const [gm, setGm] = useState(null);
  const [brand, setBrand] = useState(null);
  const [name, setName] = useState("");

  function startGMMode() {
    if (!gm || !brand) return;

    const profile = {
      name: name || "YOU",
      gmType: gm.id,
      gmName: gm.name,
      brand: brand.id,
      budget: STARTING_BUDGET,
      roster: [],
      week: 1,
    };

    localStorage.setItem("gmProfile", JSON.stringify(profile));
    navigate("/gm/draft");
  }

  return (
    <section className="min-h-screen pt-28 px-12 max-w-6xl mx-auto">

      <h1 className="text-5xl font-bold text-center mb-12">
        GM MODE SETUP
      </h1>

      {/* ===== PLAYER NAME ===== */}
      <div className="text-center mb-10">
        <input
          type="text"
          placeholder="Enter GM Name (optional)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="bg-transparent border border-white/20 px-6 py-3
                     text-center outline-none w-80"
        />
      </div>

      {/* ===== GM SELECTION ===== */}
      <h2 className="text-xl tracking-widest text-center mb-6">
        SELECT BOOKER
      </h2>

      <div className="grid grid-cols-5 gap-6 mb-16">
        {GM_PROFILES.map((g) => (
          <button
            key={g.id}
            onClick={() => setGm(g)}
            className={`p-4 border rounded-lg text-center transition
              ${
                gm?.id === g.id
                  ? "border-neonBlue shadow-[0_0_30px_#00e5ff]"
                  : "border-white/20 hover:border-white/40"
              }`}
          >
            <img
              src={g.img}
              className="w-24 h-24 mx-auto mb-3 object-cover"
            />
            <p className="tracking-widest font-bold">{g.name}</p>
            <p className="text-xs text-white/60 mt-1">{g.perk}</p>
          </button>
        ))}
      </div>

      {/* ===== BRAND SELECTION ===== */}
      <h2 className="text-xl tracking-widest text-center mb-6">
        SELECT BRAND
      </h2>

      <div className="grid grid-cols-3 gap-8 mb-20">
        {BRANDS.map((b) => (
          <button
            key={b.id}
            onClick={() => setBrand(b)}
            className={`p-6 border rounded-lg transition
              ${
                brand?.id === b.id
                  ? "border-neonBlue shadow-[0_0_30px_#00e5ff]"
                  : "border-white/20 hover:border-white/40"
              }`}
          >
            <img src={b.logo} className="w-40 mx-auto" />
          </button>
        ))}
      </div>

      {/* ===== START BUTTON ===== */}
      <div className="text-center">
        <button
          onClick={startGMMode}
          disabled={!gm || !brand}
          className={`px-14 py-4 tracking-widest border
            ${
              gm && brand
                ? "border-neonBlue text-neonBlue"
                : "border-white/20 text-white/30 cursor-not-allowed"
            }`}
        >
          START GM MODE
        </button>
      </div>
    </section>
  );
}
