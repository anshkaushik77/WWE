import { motion } from "framer-motion";

export default function CareerTimeline({ events }) {
  return (
    <div className="relative mt-20">

      {/* VERTICAL LINE */}
      <div className="absolute left-1/2 top-0 h-full w-[2px] bg-neonBlue/30" />

      <div className="flex flex-col gap-20">
        {events.map((event, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className={`relative w-full flex ${
              index % 2 === 0 ? "justify-start" : "justify-end"
            }`}
          >
            {/* DOT */}
            <div className="absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full
                            bg-neonBlue shadow-[0_0_20px_#00E5FF]" />

            {/* CARD */}
            <div className="w-[90%] sm:w-[45%]
                            bg-white/5 backdrop-blur-xl
                            border border-white/10
                            rounded-xl p-6">
              <span className="text-neonBlue text-sm tracking-widest">
                {event.year}
              </span>
              <h3 className="text-xl font-bold mt-2">
                {event.title}
              </h3>
              <p className="text-white/70 mt-2 text-sm">
                {event.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
