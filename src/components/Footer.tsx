import { ArrowUp, Download } from 'lucide-react';
import type { SectionId } from '../data/navigation';
import { NAV_ITEMS, PROFILE } from '../data/profile';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  onNavigate: (id: SectionId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B0B0D] border-t border-white/10 pt-16 pb-12 no-print">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Identity */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <img
                src="/logo-mark.png"
                alt="Michael Awesiri Debe logo"
                className="h-10 w-auto object-contain"
              />
              <div className="flex items-baseline gap-1 text-base sm:text-lg font-bold tracking-[0.18em] text-white uppercase">
                <span>{PROFILE.fullName}</span>
                <span className="inline-block w-1.5 h-1.5 bg-[#287BFF]" />
              </div>
            </div>
            <p className="mt-3 text-sm text-[#92959D]">{PROFILE.title}</p>
            <p className="mt-2 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-white/50">
              {PROFILE.location}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-4">
            <p className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#287BFF] mb-4">
              Sections
            </p>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-6">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id as SectionId)}
                  className="text-left font-mono-tech text-xs tracking-[0.14em] uppercase text-[#92959D] hover:text-white transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => onNavigate('cv')}
                className="text-left font-mono-tech text-xs tracking-[0.14em] uppercase text-[#92959D] hover:text-white transition-colors cursor-pointer"
              >
                CV / RESUME
              </button>
            </div>
          </div>

          {/* Direct Actions */}
          <div className="lg:col-span-3 flex flex-col items-start lg:items-end justify-between gap-5">
            <a
              href={PROFILE.cvPdfPath}
              download="Michael_Awesiri_Debe_CV.pdf"
              className="inline-flex items-center gap-2 border border-white/15 hover:border-[#287BFF] bg-[#18191D] px-4 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-white transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#287BFF]" />
              <span>Download CV</span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#92959D] hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#287BFF]" />
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#92959D]">
          <p>
            © {CURRENT_YEAR} {PROFILE.fullName}. All rights reserved.
          </p>
          <p className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-white/40">
            Designed &amp; Engineered for Personal Identity
          </p>
        </div>
      </div>
    </footer>
  );
}
