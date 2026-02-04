import { useState } from "react";
import { wrestlers } from "../data/wrestlers";
import { useNavigate } from "react-router-dom";

export default function Compare() {
  const [a, setA] = useState(null);
  const [b, setB] = useState(null);
  const navigate = useNavigate();

  function startBattle() {
    if (a && b) {
      navigate(`/vs/${a}/${b}`);
    }
  }

  return (
    <section className="pt-40 px-10 max-w-6xl mx-auto text-center">
      <h1 className="text-4xl font-extrabold tracking-widest mb-16">
        SELECT YOUR FIGHTERS
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-16">
        {[a, b].map((selected, idx) => (
          <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-6">
            <h2 className="mb-6 tracking-widest">
              {idx === 0 ? "PLAYER ONE" : "PLAYER TWO"}
            </h2>

            <div className="flex flex-col gap-3">
              {wrestlers.map((w) => (
                <button
                  key={w.slug}
                  onClick={() => (idx === 0 ? setA(w.slug) : setB(w.slug))}
                  className={`px-4 py-2 rounded-md border
                    ${
                      selected === w.slug
                        ? "border-neonBlue text-neonBlue"
                        : "border-white/10 text-white/70 hover:border-neonBlue"
                    }`}
                >
                  {w.name}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={startBattle}
        disabled={!a || !b}
        className="px-10 py-4 rounded-full bg-neonBlue text-bgMain
                   font-bold tracking-widest disabled:opacity-40"
      >
        START MATCH
      </button>
    </section>
  );
}
