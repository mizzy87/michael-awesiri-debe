import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Camera,
  Clock,
  Download,
  FileText,
  FolderKanban,
  Home,
  Layers,
  LayoutGrid,
  Mail,
  MessageCircle,
  PanelLeftClose,
  PanelLeftOpen,
  ScrollText,
  Search,
  Smartphone,
  Sparkles,
  User,
  Wrench,
  X,
} from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}
import {
  APP_SECTIONS,
  MOBILE_PRIMARY_TABS,
  type LayoutMode,
  type SectionId,
} from '../data/navigation';
import { PROFILE } from '../data/profile';

interface AppShellProps {
  activeSection: SectionId;
  layoutMode: LayoutMode;
  onNavigate: (id: SectionId) => void;
  onSetLayoutMode: (mode: LayoutMode) => void;
  onOpenCommandPalette: () => void;
  children: ReactNode;
}

export function SectionIcon({
  id,
  className = 'w-4 h-4',
}: {
  id: SectionId;
  className?: string;
}) {
  switch (id) {
    case 'home':
      return <Home className={className} />;
    case 'about':
      return <User className={className} />;
    case 'skills':
      return <Sparkles className={className} />;
    case 'projects':
      return <FolderKanban className={className} />;
    case 'services':
      return <Wrench className={className} />;
    case 'experience':
      return <Clock className={className} />;
    case 'media':
      return <BookOpen className={className} />;
    case 'photography':
      return <Camera className={className} />;
    case 'ventures':
      return <Briefcase className={className} />;
    case 'cv':
      return <FileText className={className} />;
    case 'contact':
      return <Mail className={className} />;
  }
}

export function AppShell({
  activeSection,
  layoutMode,
  onNavigate,
  onSetLayoutMode,
  onOpenCommandPalette,
  children,
}: AppShellProps) {
  const [railCollapsed, setRailCollapsed] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    const installedHandler = () => setInstallPrompt(null);
    window.addEventListener('beforeinstallprompt', handler);
    window.addEventListener('appinstalled', installedHandler);
    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
      window.removeEventListener('appinstalled', installedHandler);
    };
  }, []);

  const handleInstallApp = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') {
      setInstallPrompt(null);
    }
  };

  const currentMeta =
    APP_SECTIONS.find((s) => s.id === activeSection) ?? APP_SECTIONS[0];

  const primarySections = APP_SECTIONS.filter((s) => s.group === 'primary');
  const archiveSections = APP_SECTIONS.filter((s) => s.group === 'archive');

  const handleMobileJump = (id: SectionId) => {
    setMobileSheetOpen(false);
    onNavigate(id);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-white flex">
      {/* DESKTOP APP SIDEBAR RAIL */}
      <aside
        aria-label="App Sidebar Navigation"
        className={`hidden lg:flex flex-col fixed inset-y-0 left-0 z-40 bg-[#0D0E12] border-r border-white/10 transition-[width] duration-200 no-print ${
          railCollapsed ? 'w-[74px]' : 'w-[244px]'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-4 border-b border-white/10 flex items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 min-w-0 cursor-pointer group text-left"
            aria-label="Go to Home"
          >
            <img
              src="/logo-mark.png"
              alt="Michael Awesiri Debe logo"
              className="h-8 w-auto object-contain shrink-0 transition-transform duration-200 group-hover:scale-[1.04]"
            />
            {!railCollapsed && (
              <div className="min-w-0">
                <span className="block text-xs font-semibold tracking-[0.12em] uppercase text-white truncate">
                  Michael Debe
                </span>
                <span className="flex items-center gap-1.5 font-mono-tech text-[10px] text-[#92959D] truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF] shrink-0" />
                  <span>Available</span>
                </span>
              </div>
            )}
          </button>
        </div>

        {/* Navigation Views List */}
        <div className="flex-1 overflow-y-auto py-4 px-2.5 space-y-6">
          <div>
            {!railCollapsed && (
              <p className="px-2.5 mb-2 font-mono-tech text-[10px] tracking-[0.2em] uppercase text-white/35">
                Workspace
              </p>
            )}
            <nav aria-label="Primary Views" className="space-y-1">
              {primarySections.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    title={railCollapsed ? item.label : undefined}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative w-full flex items-center gap-3 px-2.5 py-2.5 text-left transition-colors cursor-pointer ${
                      railCollapsed ? 'justify-center' : ''
                    } ${
                      isActive
                        ? 'bg-[#18191D] text-white'
                        : 'text-[#92959D] hover:text-white hover:bg-[#18191D]/60'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="app-rail-active"
                        transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                        className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] bg-[#287BFF]"
                      />
                    )}
                    <SectionIcon
                      id={item.id}
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-[#287BFF]' : 'text-[#92959D]'
                      }`}
                    />
                    {!railCollapsed && (
                      <>
                        <span className="text-[13px] font-medium truncate flex-1">
                          {item.label}
                        </span>
                        <span className="font-mono-tech text-[10px] text-white/25">
                          {item.index}
                        </span>
                      </>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="pt-4 border-t border-white/8">
            {!railCollapsed && (
              <p className="px-2.5 mb-2 font-mono-tech text-[10px] tracking-[0.2em] uppercase text-white/35">
                Archive &amp; Docs
              </p>
            )}
            <nav aria-label="Archive Views" className="space-y-1">
              {archiveSections.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    title={railCollapsed ? item.label : undefined}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative w-full flex items-center gap-3 px-2.5 py-2.5 text-left transition-colors cursor-pointer ${
                      railCollapsed ? 'justify-center' : ''
                    } ${
                      isActive
                        ? 'bg-[#18191D] text-white'
                        : 'text-[#92959D] hover:text-white hover:bg-[#18191D]/60'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="app-rail-active"
                        transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                        className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] bg-[#287BFF]"
                      />
                    )}
                    <SectionIcon
                      id={item.id}
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-[#287BFF]' : 'text-[#92959D]'
                      }`}
                    />
                    {!railCollapsed && (
                      <>
                        <span className="text-[13px] font-medium truncate flex-1">
                          {item.label}
                        </span>
                        <span className="font-mono-tech text-[10px] text-white/25">
                          {item.index}
                        </span>
                      </>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Bottom Dock Utility Actions */}
        <div className="p-3 border-t border-white/10 space-y-2 shrink-0 bg-[#0B0B0D]">
          <div className={`flex items-center gap-2 ${railCollapsed ? 'flex-col' : ''}`}>
            <a
              href={PROFILE.cvPdfPath}
              download="Michael_Awesiri_Debe_CV.pdf"
              title="Download CV (PDF)"
              className={`inline-flex items-center justify-center gap-2 border border-white/12 hover:border-[#287BFF] bg-[#18191D] text-white text-[11px] font-medium tracking-[0.12em] uppercase transition-colors ${
                railCollapsed ? 'w-10 h-10 p-0' : 'flex-1 py-2.5 px-3'
              }`}
            >
              <Download className="w-3.5 h-3.5 text-[#287BFF] shrink-0" />
              {!railCollapsed && <span>CV PDF</span>}
            </a>

            <a
              href={PROFILE.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              title={`WhatsApp (${PROFILE.contact.whatsappDisplay})`}
              aria-label="Message on WhatsApp"
              className="w-10 h-10 inline-flex items-center justify-center border border-white/12 hover:border-[#287BFF] bg-[#18191D] text-[#287BFF] hover:text-white transition-colors shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setRailCollapsed((prev) => !prev)}
            aria-label={railCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="w-full flex items-center justify-center gap-2 py-2 text-[11px] font-mono-tech uppercase tracking-[0.14em] text-[#92959D] hover:text-white transition-colors cursor-pointer"
          >
            {railCollapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <>
                <PanelLeftClose className="w-3.5 h-3.5" />
                <span>Collapse Rail</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* MAIN APP CANVAS */}
      <div
        className={`flex-1 min-w-0 flex flex-col transition-[padding] duration-200 ${
          railCollapsed ? 'lg:pl-[74px]' : 'lg:pl-[244px]'
        }`}
      >
        {/* TOP APP WORKSPACE BAR (Desktop + Mobile Native Header) */}
        <header className="sticky top-0 z-30 h-14 lg:h-16 bg-[#0B0B0D]/95 backdrop-blur-md border-b border-white/10 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 no-print">
          {/* Left: Mobile Logo + Active View Breadcrumb */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="lg:hidden flex items-center shrink-0 cursor-pointer"
              aria-label="Go to Home"
            >
              <img
                src="/logo-mark.png"
                alt="Michael Awesiri Debe logo"
                className="h-7 w-auto object-contain"
              />
            </button>

            <span className="lg:hidden h-4 w-px bg-white/15 shrink-0" />

            <div className="flex items-center gap-2.5 min-w-0 font-mono-tech text-xs">
              <span className="hidden lg:inline-block text-[#92959D] uppercase tracking-[0.16em]">
                M.A.D
              </span>
              <span className="hidden lg:inline-block text-white/25">/</span>
              <span className="text-[#287BFF] font-medium shrink-0">
                {currentMeta.index}
              </span>
              <span className="text-white font-medium uppercase tracking-[0.14em] truncate">
                {currentMeta.label}
              </span>
            </div>
          </div>

          {/* Right: App Controls (Command Palette, View Mode Switcher, Contact CTA, Mobile All-Views Sheet) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Native PWA Install Button when supported by phone/browser */}
            {installPrompt && (
              <button
                type="button"
                onClick={handleInstallApp}
                className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 bg-[#287BFF] hover:bg-[#1D6AE8] text-white font-mono-tech text-[10px] tracking-[0.14em] uppercase transition-colors cursor-pointer"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Install App</span>
              </button>
            )}

            {/* Quick Jump Command Palette Trigger */}
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open Quick Command Palette"
              className="inline-flex items-center gap-2.5 h-9 px-2.5 sm:px-3.5 border border-white/12 hover:border-[#287BFF] bg-[#141519] text-[#92959D] hover:text-white transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#287BFF]" />
              <span className="hidden md:inline text-xs">Quick jump...</span>
              <kbd className="hidden md:inline-block font-mono-tech text-[10px] px-1.5 py-0.5 bg-[#0B0B0D] border border-white/12 text-[#92959D]">
                Ctrl K
              </kbd>
            </button>

            {/* App Views vs Full Scroll Segmented Switcher */}
            <div
              role="group"
              aria-label="Display mode"
              className="hidden sm:inline-flex items-center border border-white/12 bg-[#141519] p-0.5"
            >
              <button
                type="button"
                onClick={() => onSetLayoutMode('app')}
                aria-pressed={layoutMode === 'app'}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                  layoutMode === 'app'
                    ? 'bg-[#287BFF] text-white'
                    : 'text-[#92959D] hover:text-white'
                }`}
              >
                <Layers className="w-3 h-3" />
                <span>App</span>
              </button>
              <button
                type="button"
                onClick={() => onSetLayoutMode('scroll')}
                aria-pressed={layoutMode === 'scroll'}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                  layoutMode === 'scroll'
                    ? 'bg-[#287BFF] text-white'
                    : 'text-[#92959D] hover:text-white'
                }`}
              >
                <ScrollText className="w-3 h-3" />
                <span>Scroll</span>
              </button>
            </div>

            {/* Visible Contact CTA (Desktop) */}
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hidden lg:inline-flex items-center gap-1.5 h-9 px-3.5 bg-[#287BFF] hover:bg-[#1D6AE8] text-white text-[11px] font-semibold tracking-[0.15em] uppercase transition-colors cursor-pointer"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile All-Views Sheet Trigger */}
            <button
              type="button"
              onClick={() => setMobileSheetOpen(true)}
              aria-label="Open all views menu"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 border border-white/15 bg-[#141519] text-white hover:border-[#287BFF] transition-colors cursor-pointer"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* APP WORKSPACE CONTENT */}
        <main
          id="main-content"
          className="flex-1 pb-[76px] lg:pb-0"
        >
          {children}
        </main>
      </div>

      {/* MOBILE NATIVE BOTTOM TAB BAR */}
      <nav
        aria-label="Mobile Bottom Tab Bar"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0D0E12]/96 backdrop-blur-md border-t border-white/10 pb-[env(safe-area-inset-bottom)] no-print"
      >
        <div className="grid grid-cols-5 h-16">
          {MOBILE_PRIMARY_TABS.map((tabId) => {
            const meta = APP_SECTIONS.find((s) => s.id === tabId)!;
            const isActive = activeSection === tabId;
            return (
              <button
                key={tabId}
                type="button"
                onClick={() => onNavigate(tabId)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                  isActive ? 'text-white' : 'text-[#92959D]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-tab-indicator"
                    className="absolute top-0 inset-x-3 h-[2px] bg-[#287BFF]"
                  />
                )}
                <SectionIcon
                  id={tabId}
                  className={`w-4 h-4 ${isActive ? 'text-[#287BFF]' : 'text-[#92959D]'}`}
                />
                <span className="font-mono-tech text-[9px] tracking-[0.12em] uppercase">
                  {meta.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* MOBILE NATIVE SLIDE-UP ALL VIEWS SHEET */}
      <AnimatePresence>
        {mobileSheetOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="All App Views"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileSheetOpen(false)}
            className="lg:hidden fixed inset-0 z-50 bg-[#0B0B0D]/80 backdrop-blur-sm flex items-end no-print"
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 36 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-h-[82vh] overflow-y-auto bg-[#121317] border-t border-white/15 p-5 pb-8"
            >
              {/* Drag Handle */}
              <div className="w-10 h-1 bg-white/20 mx-auto mb-4" />

              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#287BFF]">
                    App Navigation
                  </p>
                  <p className="text-base font-semibold text-white">
                    Michael Awesiri Debe
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileSheetOpen(false)}
                  aria-label="Close navigation sheet"
                  className="w-9 h-9 border border-white/15 bg-[#0B0B0D] flex items-center justify-center text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* View Mode Toggle on Mobile */}
              <div className="mb-5 grid grid-cols-2 border border-white/12 bg-[#0B0B0D] p-1">
                <button
                  type="button"
                  onClick={() => onSetLayoutMode('app')}
                  className={`py-2 font-mono-tech text-[10px] tracking-[0.16em] uppercase transition-colors ${
                    layoutMode === 'app'
                      ? 'bg-[#287BFF] text-white'
                      : 'text-[#92959D]'
                  }`}
                >
                  App Views
                </button>
                <button
                  type="button"
                  onClick={() => onSetLayoutMode('scroll')}
                  className={`py-2 font-mono-tech text-[10px] tracking-[0.16em] uppercase transition-colors ${
                    layoutMode === 'scroll'
                      ? 'bg-[#287BFF] text-white'
                      : 'text-[#92959D]'
                  }`}
                >
                  Full Scroll
                </button>
              </div>

              {/* All 11 Views Grid */}
              <div className="grid grid-cols-2 gap-2.5">
                {APP_SECTIONS.map((sec) => {
                  const isActive = activeSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => handleMobileJump(sec.id)}
                      className={`flex items-center gap-3 p-3.5 border text-left transition-colors ${
                        isActive
                          ? 'border-[#287BFF] bg-[#18191D] text-white'
                          : 'border-white/10 bg-[#0B0B0D] text-[#92959D]'
                      }`}
                    >
                      <SectionIcon
                        id={sec.id}
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-[#287BFF]' : 'text-[#92959D]'
                        }`}
                      />
                      <div className="min-w-0">
                        <span className="block text-xs font-medium text-white truncate">
                          {sec.label}
                        </span>
                        <span className="block font-mono-tech text-[9px] text-white/40">
                          {sec.index}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Quick Contact / CV Actions */}
              <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-2 gap-2.5">
                <a
                  href={PROFILE.cvPdfPath}
                  download="Michael_Awesiri_Debe_CV.pdf"
                  className="inline-flex items-center justify-center gap-2 py-3 border border-white/15 bg-[#0B0B0D] text-xs font-medium text-white"
                >
                  <Download className="w-3.5 h-3.5 text-[#287BFF]" />
                  <span>Download CV</span>
                </a>
                <a
                  href={PROFILE.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 bg-[#287BFF] text-xs font-semibold text-white"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
