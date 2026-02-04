import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

/*
  ==================================
  GM WEEK — FINAL STABLE VERSION
  ==================================
  - No hook order bugs
  - Persistent history
  - Safe reloads
  - Week progression guaranteed
*/

export default function GMWeek() {
  const navigate = useNavigate();

  /* ===== GLOBAL STATUS ===== */
  const [status, setStatus] = useState("loading"); 
  // loading | ready | error

  /* ===== CORE DATA ===== */
  const [profile, setProfile] = useState(null);
  const [progress, setProgress] = useState(null);

  /* ===== UI STATE ===== */
  const [showBooked, setShowBooked] = useState(false);
  const [rating, setRating] = useState(null);
  const [log, setLog] = useState([]);

  /* ===== LOAD DATA (ONCE) ===== */
  useEffect(() => {
    try {
      const rawProfile = localStorage.getItem("gmProfile");
      const rawProgress = localStorage.getItem("gmProgress");

      if (!rawProfile) {
        setStatus("error");
        return;
      }

      const parsedProfile = JSON.parse(rawProfile);
      if (!parsedProfile || !Array.isArray(parsedProfile.roster)) {
        setStatus("error");
        return;
      }

      let parsedProgress;

      if (rawProgress) {
        parsedProgress = JSON.parse(rawProgress);
      } else {
        parsedProgress = {
          currentWeek: parsedProfile.week || 1,
          lastState: "idle",
          history: [],
        };
        localStorage.setItem(
          "gmProgress",
          JSON.stringify(parsedProgress)
        );
      }

      setProfile(parsedProfile);
      setProgress(parsedProgress);

      if (parsedProgress.lastState === "booked") {
        const last = parsedProgress.history.at(-1);
        setShowBooked(true);
        setRating(last?.rating ?? null);
        setLog(last?.log ?? []);
      }

      setStatus("ready");
    } catch (e) {
      console.error("GM LOAD ERROR:", e);
      setStatus("error");
    }
  }, []);

  /* ===== ACTIONS ===== */
  function bookShow() {
    if (!profile || profile.roster.length < 2) {
      setLog(["Not enough wrestlers to book a show"]);
      return;
    }

    const baseRating =
      profile.roster.slice(0, 6).reduce((sum, w) => {
        return sum + (typeof w.star === "number" ? w.star : 5);
      }, 0) / 6;

    const finalRating = Math.min(
      10,
      Math.max(1, baseRating + Math.random())
    ).toFixed(2);

    const weekLog = [
      "Show booked successfully",
      `Rating achieved: ${finalRating}`,
    ];

    const updatedProgress = {
      ...progress,
      lastState: "booked",
      history: [
        ...progress.history,
        {
          week: progress.currentWeek,
          rating: finalRating,
          log: weekLog,
        },
      ],
    };

    setProgress(updatedProgress);
    setShowBooked(true);
    setRating(finalRating);
    setLog(weekLog);

    localStorage.setItem(
      "gmProgress",
      JSON.stringify(updatedProgress)
    );
  }

  function nextWeek() {
    const updatedProfile = {
      ...profile,
      week: progress.currentWeek + 1,
    };

    const updatedProgress = {
      currentWeek: progress.currentWeek + 1,
      lastState: "idle",
      history: progress.history,
    };

    localStorage.setItem(
      "gmProfile",
      JSON.stringify(updatedProfile)
    );
    localStorage.setItem(
      "gmProgress",
      JSON.stringify(updatedProgress)
    );

    setProfile(updatedProfile);
    setProgress(updatedProgress);
    setShowBooked(false);
    setRating(null);
    setLog([]);
  }

  /* ===== RENDER STATES ===== */
  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-white/60 tracking-widest">
          LOADING GM MODE…
        </p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center">
        <h1 className="text-3xl font-bold mb-4">GM MODE ERROR</h1>
        <p className="text-white/70 mb-6">
          GM data missing or corrupted.
        </p>
        <button
          onClick={() => navigate("/gm/setup")}
          className="px-10 py-4 border border-neonBlue text-neonBlue"
        >
          RESTART GM MODE
        </button>
      </div>
    );
  }

  /* ===== MAIN UI ===== */
  return (
    <section className="min-h-screen pt-28 px-12 max-w-4xl mx-auto">

      <div className="text-center mb-10">
        <h1 className="text-5xl font-bold">
          WEEK {progress.currentWeek}
        </h1>
        <p className="text-white/60 mt-2">
          Brand: {profile.brand.toUpperCase()}
        </p>
        <p className="text-white/60">
          Budget: ${profile.budget.toLocaleString()}
        </p>
      </div>

      {!showBooked && (
        <div className="text-center">
          <p className="mb-6 text-white/70">
            Book your weekly show to compete for ratings.
          </p>
          <button
            onClick={bookShow}
            className="px-12 py-4 border border-neonBlue text-neonBlue"
          >
            BOOK SHOW
          </button>
        </div>
      )}

      {showBooked && (
        <div className="mt-12 border border-white/20 p-6 rounded-lg">
          <h2 className="text-xl font-bold mb-4">
            WEEK {progress.currentWeek} REPORT
          </h2>

          {log.map((l, i) => (
            <p key={i} className="mb-2">{l}</p>
          ))}

          <p className="text-3xl mt-6">
            ⭐ {rating}
          </p>

          <div className="text-center mt-8">
            <button
              onClick={nextWeek}
              className="px-10 py-3 border border-white/30"
            >
              PROCEED TO WEEK {progress.currentWeek + 1}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
