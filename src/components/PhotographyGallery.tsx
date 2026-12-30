import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { PHOTOGRAPHY_FRAMES, type PhotoFrame } from '../data/mediaAndGallery';
import { SectionHeader } from './ui/SectionHeader';

export function PhotographyGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const activeFrame: PhotoFrame | null =
    selectedIndex !== null ? PHOTOGRAPHY_FRAMES[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % PHOTOGRAPHY_FRAMES.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + PHOTOGRAPHY_FRAMES.length) % PHOTOGRAPHY_FRAMES.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex]);

  return (
    <section
      id="photography"
      className="py-24 lg:py-32 border-b border-white/10 bg-[#0B0B0D]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="07"
          eyebrow="Photography Portfolio"
          title="Asymmetrical visual studies"
          italicAccent="& editorial frames."
          rightMeta="Placeholders Pending Original Uploads"
        />

        <p className="text-sm sm:text-base text-[#92959D] max-w-2xl mb-12 leading-relaxed">
          Structured for large editorial compositions with interactive full-frame preview.
          Each plate below is a clearly labelled placeholder awaiting Michael Awesiri
          Debe&apos;s original photographs.
        </p>

        {/* Asymmetrical 12-Column Editorial Composition Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
          {PHOTOGRAPHY_FRAMES.map((frame, idx) => (
            <motion.figure
              key={frame.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.06 }}
              className={`${frame.gridSpanClass} group`}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Inspect ${frame.frameNumber}: ${frame.seriesLabel}`}
                className="w-full text-left block cursor-pointer focus-visible:outline-[#287BFF]"
              >
                <div
                  className={`relative w-full ${frame.aspectClass} bg-[#18191D] border border-white/12 group-hover:border-[#287BFF]/70 overflow-hidden transition-colors duration-300`}
                >
                  {frame.imageSrc ? (
                    <img
                      src={frame.imageSrc}
                      alt={frame.seriesLabel}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#121317] registration-grid relative flex flex-col items-center justify-center p-6 text-center transition-transform duration-500 group-hover:scale-[1.015]">
                      {/* Corner Registration Hairlines */}
                      <span className="absolute top-3.5 left-3.5 w-3.5 h-3.5 border-t border-l border-white/25 group-hover:border-[#287BFF] transition-colors" />
                      <span className="absolute top-3.5 right-3.5 w-3.5 h-3.5 border-t border-r border-white/25 group-hover:border-[#287BFF] transition-colors" />
                      <span className="absolute bottom-3.5 left-3.5 w-3.5 h-3.5 border-b border-l border-white/25 group-hover:border-[#287BFF] transition-colors" />
                      <span className="absolute bottom-3.5 right-3.5 w-3.5 h-3.5 border-b border-r border-white/25 group-hover:border-[#287BFF] transition-colors" />

                      <Camera className="w-6 h-6 text-[#92959D] group-hover:text-[#287BFF] transition-colors mb-3.5" />
                      <span className="font-mono-tech text-[10px] tracking-[0.22em] uppercase text-[#287BFF]">
                        {frame.frameNumber} · Placeholder
                      </span>
                      <span className="mt-2 text-base sm:text-lg font-medium text-white">
                        {frame.seriesLabel}
                      </span>
                      <span className="mt-1.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#92959D]">
                        {frame.locationNote}
                      </span>
                    </div>
                  )}

                  {/* Subtle Inspect Indicator */}
                  <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 bg-[#0B0B0D]/90 border border-white/15 px-2.5 py-1.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-white opacity-80 group-hover:opacity-100 group-hover:border-[#287BFF] transition-all">
                    <Maximize2 className="w-3 h-3 text-[#287BFF]" />
                    <span>Preview</span>
                  </span>
                </div>

                <figcaption className="mt-3.5 flex items-baseline justify-between gap-4 border-t border-white/8 pt-3">
                  <div>
                    <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#287BFF] mr-3">
                      {frame.frameNumber}
                    </span>
                    <span className="text-sm font-medium text-white">
                      {frame.seriesLabel}
                    </span>
                  </div>
                  <span className="font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[#92959D] shrink-0">
                    {frame.locationNote}
                  </span>
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Interactive Editorial Lightbox Modal */}
      <AnimatePresence>
        {activeFrame && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeFrame.frameNumber} — ${activeFrame.seriesLabel}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-[#0B0B0D]/95 flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-[#18191D] border border-white/15"
            >
              {/* Lightbox Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <div className="flex items-center gap-3 font-mono-tech text-xs tracking-[0.16em] uppercase">
                  <span className="text-[#287BFF]">{activeFrame.frameNumber}</span>
                  <span className="text-white/25">/</span>
                  <span className="text-white">{activeFrame.seriesLabel}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close photo preview"
                  className="w-9 h-9 border border-white/15 flex items-center justify-center text-white hover:border-[#287BFF] hover:text-[#287BFF] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Lightbox Frame */}
              <div className="p-6 sm:p-10 bg-[#0B0B0D] flex items-center justify-center min-h-[320px] sm:min-h-[440px] registration-grid">
                {activeFrame.imageSrc ? (
                  <img
                    src={activeFrame.imageSrc}
                    alt={activeFrame.seriesLabel}
                    className="max-h-[60vh] w-auto object-contain"
                  />
                ) : (
                  <div className="max-w-md text-center space-y-4 py-8">
                    <div className="w-16 h-16 mx-auto border border-white/15 flex items-center justify-center">
                      <Camera className="w-7 h-7 text-[#287BFF]" />
                    </div>
                    <p className="font-mono-tech text-xs tracking-[0.2em] uppercase text-[#287BFF]">
                      Image Placeholder — {activeFrame.locationNote}
                    </p>
                    <h4 className="text-2xl font-semibold text-white">
                      {activeFrame.seriesLabel}
                    </h4>
                    <p className="text-sm text-[#92959D] leading-relaxed">
                      {activeFrame.caption}
                    </p>
                  </div>
                )}
              </div>

              {/* Lightbox Navigation Footer */}
              <div className="px-5 py-4 border-t border-white/10 flex items-center justify-between gap-4">
                <span className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#92959D]">
                  {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                  {String(PHOTOGRAPHY_FRAMES.length).padStart(2, '0')}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + PHOTOGRAPHY_FRAMES.length) %
                          PHOTOGRAPHY_FRAMES.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-white/15 text-xs text-white hover:border-[#287BFF] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex + 1) % PHOTOGRAPHY_FRAMES.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-white/15 text-xs text-white hover:border-[#287BFF] transition-colors cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
