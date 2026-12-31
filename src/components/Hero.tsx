import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react';
import type { SectionId } from '../data/navigation';
import { PROFILE } from '../data/profile';

interface HeroProps {
  onNavigate: (id: SectionId) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);

  // Subtle 3D interactive tilt on the architectural portrait frame
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 180,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 180,
    damping: 24,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToSection = (id: SectionId) => {
    onNavigate(id);
  };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-4rem)] pt-8 pb-12 lg:pt-12 lg:pb-16 flex flex-col justify-between border-b border-white/10"
    >
      <div className="max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-12 flex-1 flex flex-col justify-between">
        {/* Top Editorial Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-wrap items-center justify-between gap-y-3 gap-x-6 border-b border-white/10 pb-5 mb-10 lg:mb-14"
        >
          <div className="flex items-center gap-3">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#287BFF] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#287BFF]" />
            </span>
            <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.16em] uppercase text-white/90">
              {PROFILE.availability}
            </span>
          </div>

          <div className="flex items-center gap-4 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#92959D]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#287BFF]" />
              {PROFILE.location}
            </span>
            <span className="hidden md:inline-block text-white/20">|</span>
            <span className="hidden md:inline-block">{PROFILE.coordinates}</span>
          </div>
        </motion.div>

        {/* Main Asymmetric Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-14 items-center my-auto">
          {/* Left Typography & Identity Column */}
          <div className="lg:col-span-7 flex flex-col">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-mono-tech text-xs tracking-[0.22em] uppercase text-[#287BFF] mb-5"
            >
              Portfolio Monograph — Edition 2026
            </motion.p>

            {/* Stacked Classic Editorial Display Name */}
            <h1 className="font-semibold tracking-[0.015em] leading-[1.02] text-white uppercase">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-[clamp(2.5rem,8.5vw,5.4rem)]"
                >
                  {PROFILE.firstName}
                </motion.span>
              </span>
              <span className="block overflow-hidden mt-1">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-[clamp(1.85rem,4.9vw,4.05rem)] text-white/95"
                >
                  {PROFILE.lastName}
                  <span className="text-[#287BFF]">.</span>
                </motion.span>
              </span>
            </h1>

            {/* Professional Title Line */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.45 }}
              className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 border-l-2 border-[#287BFF] pl-4"
            >
              <span className="text-sm sm:text-base font-medium tracking-[0.04em] text-white">
                Digital Creative
              </span>
              <span className="text-[#92959D]" aria-hidden="true">
                |
              </span>
              <span className="text-sm sm:text-base font-medium tracking-[0.04em] text-white">
                Web Developer
              </span>
              <span className="text-[#92959D]" aria-hidden="true">
                |
              </span>
              <span className="text-sm sm:text-base font-medium tracking-[0.04em] text-white">
                Media Professional
              </span>
            </motion.div>

            {/* Personal Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.54 }}
              className="mt-7 text-lg sm:text-xl lg:text-[22px] font-light leading-[1.55] text-[#92959D] max-w-2xl"
            >
              &ldquo;{PROFILE.heroIntro}&rdquo;
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.62 }}
              className="mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#287BFF] hover:bg-[#1D6AE8] text-white px-6 py-4 text-xs font-semibold tracking-[0.16em] uppercase transition-colors cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border border-white/25 hover:border-white bg-[#18191D] hover:bg-white hover:text-[#0B0B0D] text-white px-6 py-4 text-xs font-semibold tracking-[0.16em] uppercase transition-colors cursor-pointer"
              >
                <span>Let&apos;s Work Together</span>
              </button>

              <a
                href={PROFILE.cvPdfPath}
                download="Michael_Awesiri_Debe_CV.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/12 hover:border-[#287BFF] text-[#92959D] hover:text-white px-5 py-4 text-xs font-medium tracking-[0.16em] uppercase transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#287BFF]" />
                <span>Download CV</span>
              </a>
            </motion.div>
          </div>

          {/* Right Architectural Portrait Placeholder (Subtle 3D Tilt, Zero Stock/AI Face) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
            style={{ perspective: 1100 }}
          >
            <motion.div
              ref={frameRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={prefersReducedMotion ? undefined : { rotateX, rotateY }}
              className="relative bg-[#18191D] border border-white/12 p-4 sm:p-5"
            >
              {/* Frame Header Metadata */}
              <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#92959D] mb-3.5">
                <span>Plate 00 — Portrait</span>
                <span className="text-[#287BFF]">4 : 5 Frame</span>
              </div>

              {/* Official Portrait Photograph */}
              <div className="relative aspect-[4/5] w-full bg-[#0F1013] border border-white/10 overflow-hidden group">
                <img
                  src="/portrait.jpg?v=2"
                  alt="Michael Awesiri Debe — Digital Creative, Web Developer & Media Professional"
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-[50%_12%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />

                {/* Subtle editorial vignette at lower edge for dark-frame cohesion */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0B0D]/60 via-[#0B0B0D]/15 to-transparent"
                />

                {/* Subtle Corner Registration Hairlines */}
                <span className="pointer-events-none absolute top-3.5 left-3.5 w-4 h-4 border-t border-l border-[#287BFF]" />
                <span className="pointer-events-none absolute top-3.5 right-3.5 w-4 h-4 border-t border-r border-white/40" />
                <span className="pointer-events-none absolute bottom-3.5 left-3.5 w-4 h-4 border-b border-l border-white/40" />
                <span className="pointer-events-none absolute bottom-3.5 right-3.5 w-4 h-4 border-b border-r border-[#287BFF]" />
              </div>

              {/* Frame Footer Caption */}
              <div className="mt-3.5 flex items-center justify-between text-[11px] text-[#92959D]">
                <span>Michael Awesiri Debe — Lagos</span>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-white/45">
                  Digital Creative
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Editorial Index Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="mt-14 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#92959D]">
            <span>Web Development</span>
            <span className="text-white/20">/</span>
            <span>AI-Assisted Workflows</span>
            <span className="text-white/20">/</span>
            <span>Media &amp; Content</span>
            <span className="text-white/20">/</span>
            <span>Entrepreneurship</span>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.18em] uppercase text-white/75 hover:text-[#287BFF] transition-colors cursor-pointer"
          >
            <span>Open Biography</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
