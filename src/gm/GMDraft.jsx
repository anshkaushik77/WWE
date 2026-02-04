import { useEffect, useState } from "react";
import { wrestlerMarket } from "./wrestlerMarket";
import { aiDecideBid } from "./draftLogic";
import { useNavigate } from "react-router-dom";
import { GM_PROFILES } from "./gmData";

const BRAND_GLOW = {
  raw: "shadow-[0_0_40px_rgba(255,0,0,0.6)] border-red-500",
  smackdown: "shadow-[0_0_40px_rgba(0,100,255,0.6)] border-blue-500",
  nxt: "shadow-[0_0_40px_rgba(200,200,200,0.6)] border-gray-300",
};

const ALL_BRANDS = ["raw", "smackdown", "nxt"];

export default function GMDraft() {
  const navigate = useNavigate();

  /* ---------- SAFE LOAD PROFILE ---------- */
  const profile = JSON.parse(localStorage.getItem("gmProfile"));
  if (!profile) {
    navigate("/gm/setup");
    return null;
  }

  const playerGM = profile.gmType;
  const playerBrand = profile.brand;

  const aiBrands = ALL_BRANDS.filter(b => b !== playerBrand);
  const aiBookers = GM_PROFILES.filter(g => g.id !== playerGM).slice(0, 2);

  const AI_GMS = aiBookers.map((gm, i) => ({
    ...gm,
    brand: aiBrands[i],
    budget: 3_000_000,
  }));

  const [index, setIndex] = useState(0);
  const [budget, setBudget] = useState(profile.budget);
  const [roster, setRoster] = useState([]);

  const [timeLeft, setTimeLeft] = useState(12);
  const [yourBid, setYourBid] = useState(0);
  const [bids, setBids] = useState({});
  const [activeGM, setActiveGM] = useState(null);
  const [result, setResult] = useState(null);

  const wrestler = wrestlerMarket[index];
  const highestBid = Math.max(yourBid, ...Object.values(bids), 0);
  const youLead = yourBid === highestBid && yourBid > 0;

  /* ---------- TIMER ---------- */
  useEffect(() => {
    if (!wrestler || timeLeft <= 0) return;
    const t = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, wrestler]);

  /* ---------- AI BIDDING ---------- */
  useEffect(() => {
    if (!wrestler || timeLeft <= 0) return;

    const interval = setInterval(() => {
      const highest = Math.max(yourBid, ...Object.values(bids), wrestler.cost);

      AI_GMS.forEach(gm => {
        const bid = aiDecideBid({
          gm,
          wrestler,
          currentHighest: highest,
          timeLeft,
          aiBudget: gm.budget,
        });

        if (bid && bid > (bids[gm.id] || 0)) {
          setBids(prev => ({ ...prev, [gm.id]: bid }));
          setActiveGM(gm.id);
          setTimeout(() => setActiveGM(null), 400);
        }
      });
    }, 900);

    return () => clearInterval(interval);
  }, [bids, yourBid, timeLeft]);

  /* ---------- END AUCTION ---------- */
  useEffect(() => {
    if (timeLeft > 0 || !wrestler) return;

    const allBids = { You: yourBid, ...bids };
    const [winner, amount] = Object.entries(allBids).reduce((a, b) =>
      b[1] > a[1] ? b : a
    );

    if (winner === "You") {
      setRoster(r => [...r, wrestler]);
      setBudget(b => b - amount);
      setResult({
        wrestler: wrestler.name,
        brand: playerBrand,
        gm: "YOU",
        bid: amount,
      });
    } else {
      const gm = AI_GMS.find(g => g.id === winner);
      setResult({
        wrestler: wrestler.name,
        brand: gm.brand,
        gm: gm.name,
        bid: amount,
      });
    }

    setTimeout(() => {
      setIndex(i => i + 1);
      setTimeLeft(12);
      setYourBid(0);
      setBids({});
      setResult(null);
    }, 3000);
  }, [timeLeft]);

  /* ---------- FINISH DRAFT (CRITICAL FIX) ---------- */
  if (!wrestler) {
    const finalProfile = {
      ...profile,
      roster,
      budget,
      week: 1,
    };

    localStorage.setItem("gmProfile", JSON.stringify(finalProfile));

    const gmProgress = {
      currentWeek: 1,
      lastState: "idle",
      history: [],
    };

    localStorage.setItem("gmProgress", JSON.stringify(gmProgress));

    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center">
        <h1 className="text-4xl font-bold mb-6">DRAFT COMPLETE</h1>
        <p className="text-white/70 mb-8">
          Your roster is ready. Begin weekly booking.
        </p>
        <button
          onClick={() => navigate("/gm/week")}
          className="px-12 py-4 border border-neonBlue text-neonBlue"
        >
          CONTINUE TO WEEK 1
        </button>
      </div>
    );
  }

  /* ---------- UI (UNCHANGED WAR ROOM) ---------- */
  return (
    <div className="min-h-screen pt-28 pb-44 px-12 max-w-7xl mx-auto">

      {/* AUCTION HERO */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold">{wrestler.name}</h1>
        <p className="text-white/60 mt-1">
          Base Cost ${wrestler.cost.toLocaleString()}
        </p>

        <input
          type="range"
          min={wrestler.cost}
          max={budget}
          value={yourBid}
          onChange={e => setYourBid(Number(e.target.value))}
          className="w-full max-w-4xl mx-auto mt-10"
        />

        <p className="text-3xl font-bold mt-4">
          ${yourBid.toLocaleString()}
        </p>

        <p className="mt-2 text-sm tracking-widest">
          AUCTION ENDS IN <span className="text-neonBlue">{timeLeft}s</span>
        </p>

        {result && (
          <div className="mt-6 inline-block px-6 py-3 border border-white/20 bg-white/5">
            <p className="uppercase tracking-widest text-xs">
              {result.wrestler} → {result.brand.toUpperCase()}
            </p>
            <p className="font-bold">
              Signed by {result.gm} for ${result.bid.toLocaleString()}
            </p>
          </div>
        )}
      </div>

      {/* WAR ROOM */}
      <div className="grid grid-cols-3 gap-8">
        <div className="bg-white/5 border border-white/10 rounded-lg p-4">
          <p className="uppercase tracking-widest text-xs text-white/60 mb-3">
            Live Action Feed
          </p>

          <div className="space-y-2 text-sm">
            {Object.entries(bids).map(([gmId, bid]) => {
              const gm = AI_GMS.find(g => g.id === gmId);
              return (
                <p key={gmId}>
                  <span className="font-bold">{gm?.name}</span> →
                  ${bid.toLocaleString()}
                </p>
              );
            })}

            {yourBid > 0 && (
              <p>
                <span className="font-bold">YOU</span> →
                ${yourBid.toLocaleString()}
              </p>
            )}

            {Object.keys(bids).length === 0 && (
              <p className="text-white/40">Waiting for first move…</p>
            )}
          </div>
        </div>

        <div />

        <div className="space-y-6">
          <p className="uppercase tracking-widest text-xs text-white/60">
            AI War Board
          </p>

          {AI_GMS.map(gm => {
            const aggression = (bids[gm.id] || 0) / (wrestler.cost * 1.5);
            return (
              <div
                key={gm.id}
                className={`p-4 border rounded-lg transition
                  ${activeGM === gm.id ? BRAND_GLOW[gm.brand] : "border-white/20"}`}
              >
                <div className="flex items-center gap-4">
                  <img src={gm.img} className="w-14 h-14" />
                  <div className="flex-1">
                    <p className="font-bold tracking-widest">{gm.name}</p>
                    <img src={`/brands/${gm.brand}.png`} className="w-10 mt-1" />
                  </div>
                  <p className="text-sm">
                    ${bids[gm.id]?.toLocaleString() || "—"}
                  </p>
                </div>

                <div className="mt-3 h-1 bg-white/10 rounded">
                  <div
                    className="h-1 bg-neonBlue rounded transition-all"
                    style={{ width: `${Math.min(aggression * 100, 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* GM COMMAND HUD */}
      <div
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%]
          max-w-6xl p-4 border rounded-xl backdrop-blur-xl
          bg-black/40 flex items-center justify-between
          ${youLead ? BRAND_GLOW[playerBrand] : "border-white/20"}`}
      >
        <div className="flex items-center gap-4">
          <img src={`/gms/${playerGM}.png`} className="w-14 h-14" />
          <img src={`/brands/${playerBrand}.png`} className="w-12" />
          <div>
            <p className="tracking-widest font-bold">YOU</p>
            <p className="text-xs text-white/60">
              Budget ${budget.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="text-center">
          <p className="text-xs text-white/60">Current Bid</p>
          <p className="text-xl font-bold">${yourBid.toLocaleString()}</p>
        </div>

        <div className="text-right text-xs text-white/60">
          <p className="uppercase tracking-widest mb-1">Signed</p>
          {roster.slice(-3).map(w => (
            <p key={w.id}>{w.name}</p>
          ))}
        </div>
      </div>

    </div>
  );
}
