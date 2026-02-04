import { useParams } from "react-router-dom";
import { wrestlers } from "../data/wrestlers";
import { careerTimeline } from "../data/timeline";
import { rivalries } from "../data/rivalries";

import CareerTimeline from "../components/CareerTimeline";
import Rivalries from "../components/Rivalries";

export default function WrestlerProfile() {
  const { slug } = useParams();

  const wrestler = wrestlers.find((w) => w.slug === slug);
  const timelineEvents = careerTimeline[slug] || [];
  const rivalryData = rivalries[slug] || [];

  if (!wrestler) {
    return (
      <div className="pt-40 text-center text-red-400 text-xl">
        Wrestler not found
      </div>
    );
  }

  return (
    <section className="pt-40 px-8 max-w-6xl mx-auto">

      {/* HEADER */}
      <div className="mb-20">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-widest">
          {wrestler.name}
        </h1>
        <p className="mt-4 text-neonBlue tracking-[0.4em] uppercase">
          {wrestler.tier}
        </p>
      </div>

      {/* POWER SCORE */}
      <div className="flex flex-col md:flex-row items-center gap-10 mb-28">
        <div className="w-36 h-36 rounded-full border-4 border-neonBlue
                        flex items-center justify-center
                        shadow-[0_0_60px_#00E5FF]">
          <span className="text-5xl font-bold">{wrestler.score}</span>
        </div>

        <p className="text-white/70 max-w-xl leading-relaxed">
          Career Power Score reflects championships, longevity,
          influence, and main-event impact across eras.
        </p>
      </div>

      {/* TIMELINE */}
      <div className="mb-32">
        <h2 className="text-3xl font-extrabold tracking-widest mb-16 text-center">
          CAREER TIMELINE
        </h2>

        {timelineEvents.length > 0 ? (
          <CareerTimeline events={timelineEvents} />
        ) : (
          <div className="text-white/50 text-center">
            Career timeline coming soon
          </div>
        )}
      </div>

      {/* RIVALRIES */}
      <div className="mb-32">
        <h2 className="text-3xl font-extrabold tracking-widest mb-16 text-center">
          RIVALRIES
        </h2>

        <Rivalries data={rivalryData} />
      </div>

    </section>
  );
}
