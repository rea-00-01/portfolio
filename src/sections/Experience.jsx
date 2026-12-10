import { motion, useReducedMotion } from "framer-motion";
import { experience } from "../data/portfolio";

export default function Experience() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative bg-ivory px-6 md:px-16 py-24"
    >
      {/* Section heading */}
      <div className="max-w-5xl mx-auto mb-20">
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-sm uppercase tracking-[0.25em] text-ink-soft mb-3"
        >
          My Journey
        </motion.p>

        <motion.h2
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-display font-semibold"
        >
          Experience
        </motion.h2>

        <p className="mt-4 text-ink-soft max-w-xl leading-relaxed">
          A collection of experiences, responsibilities and opportunities
          that have shaped my journey so far.
        </p>
      </div>

      {/* Stacking cards */}
      <div className="max-w-5xl mx-auto relative pb-20">

        {experience.map((item, index) => (
          <motion.article
            key={item.id}
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 70,
                    rotateX: 6,
                  }
            }
            whileInView={{
              opacity: 1,
              y: 0,
              rotateX: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.7,
              ease: "easeOut",
            }}
            style={{
              position: "sticky",
              top: "110px",
              zIndex: index + 1,
              transformOrigin: "top center",
            }}
            className={`
                rounded-card
                min-h-[390px]
                md:min-h-[430px]
                p-7 md:p-12
                ${index === experience.length - 1 ? "mb-0" : "mb-[2vh]"}
                shadow-xl
                border border-ink/5
                flex flex-col justify-between
              ${
                index % 3 === 0
                  ? "bg-nude"
                  : index % 3 === 1
                    ? "bg-sage"
                    : "bg-dustyrose"
              }
            `}
          >
            {/* Card top */}
            <div>
              <div className="flex flex-wrap justify-between items-start gap-4 mb-12">

                <span className="text-sm font-medium tracking-wider text-ink-soft uppercase">
                  Experience {String(index + 1).padStart(2, "0")}
                </span>

                <span className="px-4 py-2 rounded-full bg-ivory/60 text-ink text-sm font-medium">
                  {item.dates}
                </span>

              </div>

              {/* Role and company */}
              <h3 className="text-3xl md:text-4xl font-display font-semibold mb-3">
                {item.role}
              </h3>

              <p className="text-lg md:text-xl text-ink-soft font-medium">
                {item.company}
              </p>

              {item.location && (
                <p className="text-sm text-ink-soft mt-2">
                  {item.location}
                </p>
              )}
            </div>

            {/* Card bottom */}
            <div className="mt-12">

              <div className="w-16 h-[2px] bg-ink/40 mb-6" />

              {item.highlights ? (
                <ul className="space-y-3">
                  {item.highlights.map((highlight, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-sm md:text-base text-ink-soft leading-relaxed"
                    >
                      <span className="text-ink font-bold">✦</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm md:text-base text-ink-soft leading-relaxed">
                  {item.description}
                </p>
              )}

            </div>

          </motion.article>
        ))}

      </div>

    </section>
  );
}