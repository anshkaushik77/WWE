import WrestlerCard from "../components/WrestlerCard";
import { wrestlers } from "../data/wrestlers";

export default function Wrestlers() {
  return (
    <section className="pt-40 px-10">
      {/* PAGE TITLE */}
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-widest mb-20 text-center">
        WRESTLERS
      </h1>

      {/* WRESTLER GRID */}
      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-4
          gap-14
          justify-items-center
        "
      >
        {wrestlers.map((wrestler) => (
          <WrestlerCard
            key={wrestler.slug}
            name={wrestler.name}
            score={wrestler.score}
            tier={wrestler.tier}
            slug={wrestler.slug}
          />
        ))}
      </div>
    </section>
  );
}
