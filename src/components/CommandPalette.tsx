import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Layers,
  MessageCircle,
  ScrollText,
  Search,
  X,
} from 'lucide-react';
import { APP_SECTIONS, type LayoutMode, type SectionId } from '../data/navigation';
import { PROFILE } from '../data/profile';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: SectionId) => void;
  layoutMode: LayoutMode;
  onToggleLayoutMode: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onNavigate,
  layoutMode,
  onToggleLayoutMode,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const trimmed = query.trim().toLowerCase();
  const filteredSections = trimmed
    ? APP_SECTIONS.filter(
        (s) =>
          s.label.toLowerCase().includes(trimmed) ||
          s.id.toLowerCase().includes(trimmed) ||
          s.index.includes(trimmed)
      )
    : APP_SECTIONS;

  const handleSelectSection = (id: SectionId) => {
    setQuery('');
    onClose();
    onNavigate(id);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick Command Palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-[#0B0B0D]/80 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4 no-print"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-[#121317] border border-white/15 shadow-2xl overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search className="w-4 h-4 text-[#287BFF] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to view or run a quick action..."
                className="w-full bg-transparent text-sm text-white placeholder:text-[#92959D] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1 text-[#92959D] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[62vh] overflow-y-auto divide-y divide-white/8">
              {/* Views List */}
              <div className="p-2">
                <p className="px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#92959D]">
                  App Views
                </p>
                {filteredSections.length > 0 ? (
                  filteredSections.map((sec) => (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => handleSelectSection(sec.id)}
                      className="w-full flex items-center justify-between px-3 py-2.5 text-left text-sm text-white/90 hover:bg-[#18191D] hover:text-white transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono-tech text-[11px] text-[#287BFF]">
                          {sec.index}
                        </span>
                        <span className="font-medium">{sec.label}</span>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-white/25 group-hover:text-[#287BFF]" />
                    </button>
                  ))
                ) : (
                  <p className="px-3 py-4 text-xs text-[#92959D]">
                    No matching views found.
                  </p>
                )}
              </div>

              {/* Quick Actions */}
              <div className="p-2">
                <p className="px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#92959D]">
                  Quick Actions
                </p>

                <button
                  type="button"
                  onClick={() => {
                    onToggleLayoutMode();
                    onClose();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-left text-sm text-white/90 hover:bg-[#18191D] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    {layoutMode === 'app' ? (
                      <ScrollText className="w-4 h-4 text-[#287BFF]" />
                    ) : (
                      <Layers className="w-4 h-4 text-[#287BFF]" />
                    )}
                    <span>
                      Switch to {layoutMode === 'app' ? 'Full Scroll View' : 'App View Mode'}
                    </span>
                  </div>
                  <span className="font-mono-tech text-[10px] uppercase text-[#92959D]">
                    Mode
                  </span>
                </button>

                <a
                  href={PROFILE.cvPdfPath}
                  download="Michael_Awesiri_Debe_CV.pdf"
                  onClick={onClose}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-sm text-white/90 hover:bg-[#18191D] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Download className="w-4 h-4 text-[#287BFF]" />
                    <span>Download Official CV (PDF)</span>
                  </div>
                  <span className="font-mono-tech text-[10px] uppercase text-[#92959D]">
                    PDF
                  </span>
                </a>

                <a
                  href={PROFILE.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-sm text-white/90 hover:bg-[#18191D] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-4 h-4 text-[#287BFF]" />
                    <span>Message on WhatsApp ({PROFILE.contact.whatsappDisplay})</span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#92959D]" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-left text-sm text-white/90 hover:bg-[#18191D] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-[#287BFF]" />
                    ) : (
                      <Copy className="w-4 h-4 text-[#287BFF]" />
                    )}
                    <span>
                      {copiedEmail
                        ? 'Copied michaeldebe25@gmail.com'
                        : `Copy Email (${PROFILE.contact.email})`}
                    </span>
                  </div>
                  <span className="font-mono-tech text-[10px] uppercase text-[#92959D]">
                    Clipboard
                  </span>
                </button>
              </div>
            </div>

            <div className="px-4 py-2.5 border-t border-white/10 bg-[#0B0B0D] flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#92959D]">
              <span>Michael Awesiri Debe — App Navigation</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
