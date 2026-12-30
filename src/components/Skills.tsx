import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CONFIRMED_CV_SKILLS,
  PRACTICE_AREAS,
  type ConfirmedSkill,
} from '../data/skills';
import { SectionHeader } from './ui/SectionHeader';

type SkillGroupFilter = 'All' | ConfirmedSkill['group'];

const FILTERS: SkillGroupFilter[] = [
  'All',
  'Frontend Engineering',
  'AI Workflow',
  'Client & Delivery',
];

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<SkillGroupFilter>('All');
  const [hoveredArea, setHoveredArea] = useState<string>(PRACTICE_AREAS[0].index);

  const visibleConfirmed =
    activeFilter === 'All'
      ? CONFIRMED_CV_SKILLS
      : CONFIRMED_CV_SKILLS.filter((s) => s.group === activeFilter);

  return (
    <section
      id="skills"
      className="py-24 lg:py-32 border-b border-white/10 bg-[#0F1013]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="02"
          eyebrow="Skills & Expertise"
          title="Confirmed technical foundations"
          italicAccent="& creative disciplines."
          rightMeta="Verified Competencies + Practice Areas"
        />

        {/* TIER 1: Confirmed Technical Competencies from CV */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#287BFF] mb-2">
                <span className="w-2 h-2 bg-[#287BFF]" />
                Confirmed Competencies — Sourced From CV
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-[-0.02em]">
                Core Technical &amp; Professional Capabilities
              </h3>
            </div>

            {/* Minimalist Architectural Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter confirmed skills"
              className="flex flex-wrap gap-2"
            >
              {FILTERS.map((filter) => {
                const isSelected = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-3.5 py-2 font-mono-tech text-[11px] tracking-[0.14em] uppercase border transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#287BFF] bg-[#287BFF] text-white'
                        : 'border-white/12 bg-[#18191D] text-[#92959D] hover:text-white hover:border-white/30'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Precision Architectural Index Grid (No Progress Bars) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-white/10">
            {visibleConfirmed.map((skill, idx) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.03 }}
                className="group relative bg-[#0B0B0D] hover:bg-[#18191D] border-r border-b border-white/10 p-6 flex flex-col justify-between min-h-[156px] transition-colors duration-200"
              >
                <span className="absolute top-0 left-0 w-0 h-[2px] bg-[#287BFF] group-hover:w-full transition-all duration-300" />
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#92959D] group-hover:text-[#287BFF] transition-colors">
                    {skill.group}
                  </span>
                  <span className="font-mono-tech text-[10px] text-white/25">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <div>
                  <h4 className="text-base sm:text-lg font-semibold text-white tracking-[-0.01em]">
                    {skill.name}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#92959D]">
                    {skill.context}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* TIER 2: Eight Professional Skill Areas (Clear Distinction Between Core & Multidisciplinary Interests) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#92959D] mb-2">
                <span className="w-2 h-2 border border-white/40" />
                Eight Practice Domains
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-[-0.02em]">
                Multidisciplinary Spectrum
              </h3>
            </div>
            <p className="text-xs text-[#92959D] max-w-md">
              Confirmed CV competencies are marked as{' '}
              <span className="text-[#287BFF] font-medium">Confirmed Core</span>;
              expanding creative, media and business disciplines are marked as{' '}
              <span className="text-white/80 font-medium">
                Multidisciplinary Practice
              </span>
              .
            </p>
          </div>

          <div className="border-t border-white/10 divide-y divide-white/10">
            {PRACTICE_AREAS.map((area) => {
              const isHighlighted = hoveredArea === area.index;
              const isCore = area.tier === 'Confirmed Core';

              return (
                <div
                  key={area.index}
                  onMouseEnter={() => setHoveredArea(area.index)}
                  onFocus={() => setHoveredArea(area.index)}
                  tabIndex={0}
                  className={`group grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-6 px-4 sm:px-6 transition-colors duration-200 cursor-default ${
                    isHighlighted ? 'bg-[#18191D]' : 'bg-transparent hover:bg-[#18191D]/60'
                  }`}
                >
                  {/* Number & Discipline Title */}
                  <div className="lg:col-span-4 flex items-baseline gap-4">
                    <span
                      className={`font-mono-tech text-xs tracking-[0.14em] ${
                        isHighlighted ? 'text-[#287BFF]' : 'text-white/35'
                      }`}
                    >
                      {area.index}
                    </span>
                    <div>
                      <h4 className="text-lg sm:text-xl font-semibold text-white tracking-[-0.02em]">
                        {area.title}
                      </h4>
                      <span
                        className={`inline-block mt-1.5 font-mono-tech text-[10px] tracking-[0.16em] uppercase ${
                          isCore ? 'text-[#287BFF]' : 'text-[#92959D]'
                        }`}
                      >
                        {area.tier}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="lg:col-span-5 flex items-center">
                    <p className="text-sm leading-relaxed text-[#92959D] group-hover:text-white/85 transition-colors">
                      {area.summary}
                    </p>
                  </div>

                  {/* Key Capabilities */}
                  <div className="lg:col-span-3 flex flex-wrap items-center lg:justify-end gap-2">
                    {area.focusTags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-tech text-[10px] tracking-[0.08em] px-2.5 py-1 border border-white/10 text-[#92959D] bg-[#0B0B0D]/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
