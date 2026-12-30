import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  Code2,
  Cpu,
  Film,
  Megaphone,
  PenTool,
  Share2,
  Sparkles,
} from 'lucide-react';
import type { SectionId } from '../data/navigation';
import { SERVICES, type ServiceItem } from '../data/services';
import { SectionHeader } from './ui/SectionHeader';

interface ServicesProps {
  onSelectServiceEnquiry: (subject: string) => void;
  onNavigate: (id: SectionId) => void;
}

function ServiceEmblem({ id }: { id: string }) {
  const iconClass = 'w-5 h-5 text-[#287BFF]';
  switch (id) {
    case 'web-design-dev':
      return <Code2 className={iconClass} />;
    case 'ai-assisted-web':
      return <Cpu className={iconClass} />;
    case 'digital-marketing':
      return <Megaphone className={iconClass} />;
    case 'social-media':
      return <Share2 className={iconClass} />;
    case 'video-content':
      return <Film className={iconClass} />;
    case 'prompt-engineering':
      return <Sparkles className={iconClass} />;
    default:
      return <PenTool className={iconClass} />;
  }
}

export function Services({ onSelectServiceEnquiry, onNavigate }: ServicesProps) {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);

  const activeService: ServiceItem =
    SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  const handleEnquire = (subject: string) => {
    onSelectServiceEnquiry(subject);
    onNavigate('contact');
  };

  return (
    <section
      id="services"
      className="py-24 lg:py-32 border-b border-white/10 bg-[#0F1013]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="04"
          eyebrow="Services"
          title="Focused digital services"
          italicAccent="built around clarity."
          rightMeta="07 Offerings"
        />

        {/* Desktop Split-Stage Editorial Index */}
        <div className="hidden lg:grid lg:grid-cols-12 border border-white/10 bg-[#0B0B0D]">
          {/* Left Directory */}
          <div
            role="tablist"
            aria-label="Services directory"
            className="lg:col-span-5 border-r border-white/10 divide-y divide-white/10"
          >
            {SERVICES.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(service.id)}
                  onMouseEnter={() => setActiveId(service.id)}
                  className={`w-full text-left px-7 py-5 flex items-center justify-between gap-4 transition-colors cursor-pointer relative ${
                    isSelected
                      ? 'bg-[#18191D] text-white'
                      : 'bg-transparent text-[#92959D] hover:text-white hover:bg-[#18191D]/50'
                  }`}
                >
                  {isSelected && (
                    <span className="absolute left-0 inset-y-0 w-[3px] bg-[#287BFF]" />
                  )}
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={`font-mono-tech text-xs ${
                        isSelected ? 'text-[#287BFF]' : 'text-white/30'
                      }`}
                    >
                      {service.index}
                    </span>
                    <span className="text-base font-medium tracking-[-0.01em] truncate">
                      {service.title}
                    </span>
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected
                        ? 'text-[#287BFF] translate-x-0.5 -translate-y-0.5'
                        : 'text-white/20'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Specification Stage */}
          <div className="lg:col-span-7 p-10 xl:p-12 flex flex-col justify-between bg-[#121317] relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col h-full justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-8">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 border border-white/15 bg-[#0B0B0D] flex items-center justify-center">
                        <ServiceEmblem id={activeService.id} />
                      </div>
                      <div>
                        <span className="block font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#287BFF]">
                          Service {activeService.index}
                        </span>
                        <span className="block font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#92959D]">
                          {activeService.discipline}
                        </span>
                      </div>
                    </div>

                    <span className="font-editorial italic text-5xl text-white/12 select-none">
                      {activeService.index}
                    </span>
                  </div>

                  <h3 className="text-3xl font-semibold text-white tracking-[-0.025em]">
                    {activeService.title}
                  </h3>

                  <p className="mt-5 text-base leading-[1.75] text-[#92959D] max-w-2xl">
                    {activeService.description}
                  </p>

                  <div className="mt-8 pt-6 border-t border-white/10">
                    <p className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-white/65 mb-4">
                      Relevant Capabilities
                    </p>
                    <ul className="grid grid-cols-1 xl:grid-cols-2 gap-3.5">
                      {activeService.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2.5 text-sm text-white/85"
                        >
                          <span className="mt-2 w-1.5 h-1.5 bg-[#287BFF] shrink-0" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-between gap-4">
                  <span className="text-xs text-[#92959D]">
                    Interested in working together on this scope?
                  </span>
                  <button
                    type="button"
                    onClick={() => handleEnquire(activeService.enquirySubject)}
                    className="inline-flex items-center gap-2 bg-[#287BFF] hover:bg-[#1D6AE8] text-white px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase transition-colors cursor-pointer"
                  >
                    <span>Enquire About Service</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Tablet & Mobile Intentional Accordion */}
        <div className="lg:hidden border-t border-white/10 divide-y divide-white/10">
          {SERVICES.map((service) => {
            const isOpen = service.id === activeId;
            return (
              <div key={service.id} className="bg-[#0B0B0D]">
                <button
                  type="button"
                  onClick={() => setActiveId(isOpen ? '' : service.id)}
                  aria-expanded={isOpen}
                  className="w-full py-5 px-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div className="flex items-baseline gap-3.5">
                    <span
                      className={`font-mono-tech text-xs ${
                        isOpen ? 'text-[#287BFF]' : 'text-white/35'
                      }`}
                    >
                      {service.index}
                    </span>
                    <div>
                      <span className="block text-base sm:text-lg font-semibold text-white">
                        {service.title}
                      </span>
                      <span className="block font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#92959D] mt-0.5">
                        {service.discipline}
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[#92959D] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#287BFF]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-6 pt-2 space-y-5 bg-[#121317] border-t border-white/8">
                        <p className="text-sm leading-relaxed text-[#92959D]">
                          {service.description}
                        </p>
                        <ul className="space-y-2">
                          {service.capabilities.map((cap) => (
                            <li
                              key={cap}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-white/85"
                            >
                              <span className="mt-1.5 w-1.5 h-1.5 bg-[#287BFF] shrink-0" />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                        <button
                          type="button"
                          onClick={() => handleEnquire(service.enquirySubject)}
                          className="inline-flex items-center gap-2 bg-[#287BFF] text-white px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase"
                        >
                          <span>Enquire About Service</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
