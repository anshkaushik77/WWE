import { useParams } from "react-router-dom";
import { wrestlers } from "../data/wrestlers";
import { matchTypes } from "../data/matchTypes";
import { useState, useMemo } from "react";

/* ---------- ERA PROFILES ---------- */
const eras = {
  early: { name: "Early Career", weights: { early: 1.3, mid: 1.0, late: 0.7 } },
  prime: { name: "Prime", weights: { early: 1.0, mid: 1.2, late: 1.0 } },
  late: { name: "Late Career", weights: { early: 0.8, mid: 1.0, late: 1.3 } },
};

/* ---------- LEGEND PERKS (LATE PHASE ONLY) ---------- */
function applyPerk(wrestler, phase, value) {
  if (phase !== "late") return value;

  if (wrestler.slug === "john-cena") return value * 1.15; // Never Give Up
  if (wrestler.slug === "roman-reigns") return value * 1.1; // Acknowledge Me
  if (wrestler.slug === "undertaker") return value * 1.2; // Streak Aura
  if (wrestler.slug === "logan-paul")
    return value * (0.9 + Math.random() * 0.3); // Wildcard

  return value;
}

/* ---------- PHASE SCORE ---------- */
function phaseScore(w, phase, matchType) {
  const d = w.dna;
  const m = matchType.modifiers || {};
  const apply = (k) => d[k] * (m[k] || 1);

  let base =
    phase === "early"
      ? apply("dominance") * 1.3 + apply("ring") + w.weight * 0.015
      : phase === "mid"
      ? apply("ring") * 1.4 + apply("adaptability") * 1.2
      : apply("longevity") * 1.5 + apply("crowd") * 1.2 + apply("mic");

  return applyPerk(w, phase, base);
}

/* ---------- SIMULATION ---------- */
function simulate(A, B, matchType, era) {
  const phases = ["early", "mid", "late"];
  const breakdown = {};
  let totalA = 0;
  let totalB = 0;

  phases.forEach((p) => {
    const w = era.weights[p];
    const a = phaseScore(A, p, matchType) * w;
    const b = phaseScore(B, p, matchType) * w;

    breakdown[p] = { A: a, B: b };
    totalA += a;
    totalB += b;
  });

  const swing = 0.1;
  totalA *= 1 + (Math.random() * swing - swing / 2);
  totalB *= 1 + (Math.random() * swing - swing / 2);

  const favorite =
    A.championships + A.wrestlemaniaWins >=
    B.championships + B.wrestlemaniaWins
      ? A.name
      : B.name;

  const winner = totalA >= totalB ? A.name : B.name;

  return {
    winner,
    probA: Math.round((totalA / (totalA + totalB)) * 100),
    probB: 100 - Math.round((totalA / (totalA + totalB)) * 100),
    breakdown,
    upset: winner !== favorite,
  };
}

/* ---------- STORY ---------- */
function generateStory(result, A, B, matchType, era) {
  return `
This ${matchType.name.toLowerCase()} takes place during the ${era.name.toLowerCase()} phase.

${result.breakdown.early.A > result.breakdown.early.B ? A.name : B.name}
controls the early moments with intensity.

Momentum shifts in the middle stages as
${result.breakdown.mid.A > result.breakdown.mid.B ? A.name : B.name}
finds rhythm.

In the final stretch,
${result.breakdown.late.A > result.breakdown.late.B ? A.name : B.name}
thrives under pressure.

${result.winner} ultimately secures the victory.
${result.upset ? "This result marks a major upset." : ""}
`;
}

/* ---------- COMPONENT ---------- */
export default function VsArena() {
  const { a, b } = useParams();
  const A = wrestlers.find((w) => w.slug === a);
  const B = wrestlers.find((w) => w.slug === b);

  const [matchKey, setMatchKey] = useState("singles");
  const [eraKey, setEraKey] = useState("prime");
  const [history, setHistory] = useState([]);

  if (!A || !B) return <div className="pt-40 text-center">Invalid matchup</div>;

  const matchType = matchTypes[matchKey];
  const era = eras[eraKey];

  const result = useMemo(
    () => simulate(A, B, matchType, era),
    [A, B, matchType, era, history.length]
  );

  const story = generateStory(result, A, B, matchType, era);

  function rematch() {
    setHistory((h) => [...h, result.winner]);
  }

  return (
    <section className="min-h-screen w-full pt-28 px-12">

      {/* TITLE */}
      <h1 className="text-center text-6xl font-extrabold tracking-[0.3em] uppercase mb-14">
        {A.name} <span className="text-neonBlue mx-6">VS</span> {B.name}
      </h1>

      {/* CONTROLS */}
      <div className="flex justify-center gap-4 mb-16 flex-wrap">
        {Object.entries(matchTypes).map(([k, t]) => (
          <button
            key={k}
            onClick={() => setMatchKey(k)}
            className={`px-5 py-2 uppercase tracking-widest text-xs border
              ${matchKey === k ? "border-neonBlue text-neonBlue" : "border-white/20 text-white/50"}`}
          >
            {t.name}
          </button>
        ))}
        {Object.entries(eras).map(([k, e]) => (
          <button
            key={k}
            onClick={() => setEraKey(k)}
            className={`px-4 py-2 uppercase tracking-widest text-xs border
              ${eraKey === k ? "border-white text-white" : "border-white/20 text-white/40"}`}
          >
            {e.name}
          </button>
        ))}
      </div>

      {/* ARENA */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-20 items-center mb-20">

        {/* LEFT */}
        <div className="text-center">
          <img src={`/wrestlers/${A.slug}.png`} className="w-72 mx-auto mb-4" />
          <h2 className="text-3xl font-bold">{A.name}</h2>
        </div>

        {/* RESULT */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center">
          {result.upset && <p className="text-red-400 mb-2">⚠ MAJOR UPSET</p>}
          <p className="text-4xl font-extrabold mb-2">{result.winner}</p>
          <p className="text-sm text-white/60">
            Probability: {result.probA}% / {result.probB}%
          </p>
          <button
            onClick={rematch}
            className="mt-6 px-6 py-2 border border-neonBlue text-neonBlue tracking-widest"
          >
            REMATCH
          </button>
        </div>

        {/* RIGHT */}
        <div className="text-center">
          <img src={`/wrestlers/${B.slug}.png`} className="w-72 mx-auto mb-4" />
          <h2 className="text-3xl font-bold">{B.name}</h2>
        </div>

      </div>

      {/* DNA PHASE BARS */}
      <div className="max-w-5xl mx-auto grid grid-cols-3 gap-8 mb-20 text-center">
        {["early", "mid", "late"].map((p) => (
          <div key={p}>
            <p className="uppercase tracking-widest text-white/50 mb-2">{p}</p>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-neonBlue"
                style={{
                  width: `${
                    (result.breakdown[p].A /
                      (result.breakdown[p].A + result.breakdown[p].B)) *
                    100
                  }%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* STORY */}
      <div className="max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-xl p-8 text-center">
        <p className="uppercase tracking-widest text-white/50 mb-4">
          Match Story
        </p>
        <p className="text-white/80 whitespace-pre-line">{story}</p>
      </div>

      {/* HISTORY */}
      {history.length > 0 && (
        <div className="text-center mt-10 text-white/40 text-sm">
          Match History: {history.join(" → ")}
        </div>
      )}

    </section>
  );
}
