import { motion } from 'framer-motion';
import { EXPERIENCE_TIMELINE } from '../data/experience';
import { SectionHeader } from './ui/SectionHeader';

export function Experience() {
  return (
    <section
      id="experience"
      className="py-24 lg:py-32 border-b border-white/10 bg-[#0B0B0D]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="05"
          eyebrow="Experience & Education"
          title="Verified career timeline"
          italicAccent="& academic training."
          rightMeta="2019 — 2024"
        />

        <div className="relative">
          {/* Architectural Vertical Spine (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[210px] lg:left-[260px] top-0 bottom-0 w-px bg-white/10"
          />

          <div className="space-y-12 md:space-y-0">
            {EXPERIENCE_TIMELINE.map((entry, idx) => {
              const isWork = entry.type === 'Work Experience';
              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className="relative grid grid-cols-1 md:grid-cols-[210px_1fr] lg:grid-cols-[260px_1fr] gap-4 md:gap-12 md:py-10 border-b border-white/8 last:border-b-0 pb-10 md:pb-10"
                >
                  {/* Date & Classification Rail */}
                  <div className="md:pr-8 md:text-right">
                    <p className="font-mono-tech text-xs sm:text-sm font-medium tracking-[0.12em] text-white">
                      {entry.period}
                    </p>
                    <span
                      className={`inline-block mt-2 font-mono-tech text-[10px] tracking-[0.18em] uppercase ${
                        isWork ? 'text-[#287BFF]' : 'text-[#92959D]'
                      }`}
                    >
                      {entry.type}
                    </span>
                  </div>

                  {/* Timeline Node Marker */}
                  <span
                    aria-hidden="true"
                    className={`hidden md:block absolute left-[210px] lg:left-[260px] top-[46px] -translate-x-1/2 w-2.5 h-2.5 border ${
                      isWork
                        ? 'bg-[#287BFF] border-[#287BFF]'
                        : 'bg-[#0B0B0D] border-white/60'
                    }`}
                  />

                  {/* Role Details */}
                  <div className="md:pl-4">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-[-0.02em]">
                        {entry.role}
                      </h3>
                      <span className="text-white/25" aria-hidden="true">
                        —
                      </span>
                      <span className="text-base sm:text-lg text-[#92959D] font-medium">
                        {entry.organization}
                      </span>
                    </div>

                    {entry.location && (
                      <p className="mt-1.5 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#92959D]">
                        {entry.location}
                      </p>
                    )}

                    <ul className="mt-5 space-y-2.5 max-w-2xl">
                      {entry.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-[#92959D]"
                        >
                          <span className="mt-2.5 w-1.5 h-px bg-[#287BFF] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
