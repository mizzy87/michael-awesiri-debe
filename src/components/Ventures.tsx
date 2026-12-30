import { motion } from 'framer-motion';
import { ArrowUpRight, Briefcase, Plus } from 'lucide-react';
import { VENTURES } from '../data/mediaAndGallery';
import type { SectionId } from '../data/navigation';
import { SectionHeader } from './ui/SectionHeader';

interface VenturesProps {
  onNavigate: (id: SectionId) => void;
}

export function Ventures({ onNavigate }: VenturesProps) {
  return (
    <section
      id="ventures"
      className="py-24 lg:py-32 border-b border-white/10 bg-[#0F1013]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="08"
          eyebrow="Business & Entrepreneurship"
          title="Building independent"
          italicAccent="digital ventures."
          rightMeta="Founder Initiatives"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Active Flagship Ventures */}
          {VENTURES.map((venture) => (
            <motion.article
              key={venture.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-8 bg-[#0B0B0D] border border-white/12 p-8 sm:p-10 lg:p-12 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5 mb-8">
                  <div className="flex items-center gap-3">
                    <Briefcase className="w-4 h-4 text-[#287BFF]" />
                    <span className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#287BFF]">
                      Venture {venture.index} · {venture.status}
                    </span>
                  </div>
                  <span className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#92959D]">
                    {venture.sector}
                  </span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-semibold text-white tracking-[-0.03em]">
                  {venture.name}
                </h3>
                <p className="mt-2 font-editorial italic text-2xl text-[#92959D]">
                  {venture.tagline}
                </p>

                <p className="mt-6 text-sm sm:text-base leading-[1.75] text-[#92959D] max-w-2xl">
                  {venture.description}
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-white/10">
                  {venture.pillars.map((pillar) => (
                    <div
                      key={pillar}
                      className="flex items-center gap-2.5 text-sm text-white/85"
                    >
                      <span className="w-1.5 h-1.5 bg-[#287BFF] shrink-0" />
                      <span>{pillar}</span>
                    </div>
                  ))}
                </div>
              </div>

              {venture.url && (
                <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#92959D]">
                    {venture.url.replace(/^https?:\/\//, '')}
                  </span>
                  <a
                    href={venture.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 bg-[#287BFF] hover:bg-[#1D6AE8] text-white px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase transition-colors"
                  >
                    <span>Explore AWÉMIC</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              )}
            </motion.article>
          ))}

          {/* Scalable Future Venture Slot */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-4 bg-[#18191D] border border-dashed border-white/15 p-8 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 border border-white/15 bg-[#0B0B0D] flex items-center justify-center mb-6">
                <Plus className="w-4 h-4 text-[#287BFF]" />
              </div>
              <p className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#92959D] mb-3">
                Venture Pipeline
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-[-0.02em]">
                Future Digital Initiatives
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#92959D]">
                Entrepreneurship is an ongoing pillar of my work. This portfolio architecture
                is designed to expand seamlessly as new digital brands, media concepts and
                collaborative business ventures launch.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-white hover:text-[#287BFF] transition-colors cursor-pointer"
              >
                <span>Propose a Collaboration</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#287BFF]" />
              </button>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
