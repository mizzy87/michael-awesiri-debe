import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './ui/SectionHeader';

export function About() {
  return (
    <section
      id="about"
      className="py-24 lg:py-32 border-b border-white/10 bg-[#0B0B0D]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Computer Science grounding,"
          italicAccent="multidisciplinary digital craft."
          rightMeta="Biography & Education"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Column: Positioning & Education Monograph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="border-l border-white/15 pl-5">
              <p className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#287BFF] mb-3">
                Positioning
              </p>
              <p className="text-base leading-relaxed text-[#92959D]">
                {PROFILE.positioning}
              </p>
            </div>

            {/* Verified Education Monograph */}
            <div className="bg-[#18191D] border border-white/10 p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="w-4 h-4 text-[#287BFF]" />
                  <span className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-white">
                    Academic Foundation
                  </span>
                </div>
                <span className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#287BFF]">
                  {PROFILE.education.year}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-[-0.02em]">
                {PROFILE.education.degree}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#92959D] leading-relaxed">
                {PROFILE.education.institution}
              </p>
            </div>
          </motion.div>

          {/* Right Editorial Column: Biography & Architectural Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <p className="text-2xl sm:text-[26px] lg:text-[28px] font-light leading-[1.45] tracking-[-0.015em] text-white">
              {PROFILE.aboutLead}
            </p>

            <p className="mt-7 text-base sm:text-lg leading-[1.75] text-[#92959D]">
              {PROFILE.aboutExtended}
            </p>

            {/* Hairline Editorial Ledger (No Repetitive Rounded Cards) */}
            <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div className="sm:border-r sm:border-white/10 sm:pr-6">
                <p className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#287BFF] mb-2">
                  Core Foundation
                </p>
                <p className="text-sm text-white font-medium">
                  Frontend Web Development
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#92959D]">
                  React.js, HTML5, CSS3, JavaScript and responsive interface engineering.
                </p>
              </div>

              <div className="sm:border-r sm:border-white/10 sm:pr-6">
                <p className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#287BFF] mb-2">
                  Modern Workflow
                </p>
                <p className="text-sm text-white font-medium">
                  AI-Assisted Creation
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#92959D]">
                  Practical collaboration with Claude and Gemini for structured coding and layout delivery.
                </p>
              </div>

              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#287BFF] mb-2">
                  Creative Horizon
                </p>
                <p className="text-sm text-white font-medium">
                  Media &amp; Ventures
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#92959D]">
                  Extending technical discipline into digital marketing, writing, photography and entrepreneurship.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
