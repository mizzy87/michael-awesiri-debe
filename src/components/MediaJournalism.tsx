import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, BookOpen, Film, PenLine } from 'lucide-react';
import { MEDIA_PILLARS, type MediaCategory } from '../data/mediaAndGallery';
import type { SectionId } from '../data/navigation';
import { SectionHeader } from './ui/SectionHeader';

const MEDIA_FILTERS: Array<'All' | Exclude<MediaCategory, 'Photography'>> = [
  'All',
  'Content Writing',
  'Content Creation',
  'Media Projects',
];

function CategoryIcon({ category }: { category: MediaCategory }) {
  const cls = 'w-4 h-4 text-[#287BFF]';
  switch (category) {
    case 'Content Writing':
      return <PenLine className={cls} />;
    case 'Content Creation':
      return <Film className={cls} />;
    default:
      return <BookOpen className={cls} />;
  }
}

interface MediaJournalismProps {
  onNavigate: (id: SectionId) => void;
}

export function MediaJournalism({ onNavigate }: MediaJournalismProps) {
  const [selectedFilter, setSelectedFilter] = useState<
    'All' | Exclude<MediaCategory, 'Photography'>
  >('All');

  const items =
    selectedFilter === 'All'
      ? MEDIA_PILLARS
      : MEDIA_PILLARS.filter((item) => item.category === selectedFilter);

  return (
    <section
      id="media"
      className="py-24 lg:py-32 border-b border-white/10 bg-[#0F1013]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="06"
          eyebrow="Content Writing & Media"
          title="Editorial voice, storytelling"
          italicAccent="& visual media archive."
          rightMeta="Extensible Publication Index"
        />

        {/* Intro & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <p className="text-base leading-relaxed text-[#92959D] max-w-2xl">
            A dedicated editorial hub spanning content writing, content creation,
            media projects and photography. Built as a live publishing index ready to
            feature articles, brand copy and visual productions as they are released.
          </p>

          <div
            role="tablist"
            aria-label="Filter media categories"
            className="flex flex-wrap gap-2"
          >
            {MEDIA_FILTERS.map((cat) => {
              const active = selectedFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFilter(cat)}
                  className={`px-3.5 py-2 font-mono-tech text-[11px] tracking-[0.14em] uppercase border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#287BFF] bg-[#287BFF] text-white'
                      : 'border-white/12 bg-[#18191D] text-[#92959D] hover:text-white hover:border-white/30'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Ledger Rows */}
        <div className="border-t border-white/10 divide-y divide-white/10">
          {items.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-5 py-8 items-start hover:bg-[#18191D]/60 px-4 sm:px-6 transition-colors"
            >
              <div className="lg:col-span-3 flex items-center gap-3">
                <div className="w-9 h-9 border border-white/12 bg-[#0B0B0D] flex items-center justify-center shrink-0">
                  <CategoryIcon category={entry.category} />
                </div>
                <div>
                  <span className="block font-mono-tech text-[11px] tracking-[0.16em] uppercase text-white">
                    {entry.category}
                  </span>
                  <span className="block font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[#92959D]">
                    {entry.format}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <h3 className="text-xl font-semibold text-white tracking-[-0.02em]">
                  {entry.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#92959D]">
                  {entry.summary}
                </p>
              </div>

              <div className="lg:col-span-3 lg:text-right flex lg:flex-col items-start lg:items-end justify-between gap-2">
                <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 border border-white/12 text-[#92959D] bg-[#0B0B0D]">
                  {entry.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Link to Photography Portfolio Directly Below */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#92959D]">
            Photography is curated in the dedicated visual portfolio below
          </span>
          <button
            type="button"
            onClick={() => onNavigate('photography')}
            className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.18em] uppercase text-white hover:text-[#287BFF] transition-colors cursor-pointer"
          >
            <span>View Photography Gallery</span>
            <ArrowDownRight className="w-4 h-4 text-[#287BFF]" />
          </button>
        </div>
      </div>
    </section>
  );
}
