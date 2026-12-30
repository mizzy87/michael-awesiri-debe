import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { About } from './components/About';
import { AppShell } from './components/AppShell';
import { CommandPalette } from './components/CommandPalette';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MediaJournalism } from './components/MediaJournalism';
import { PageLoader } from './components/PageLoader';
import { PhotographyGallery } from './components/PhotographyGallery';
import { Projects } from './components/Projects';
import { ResumeSection } from './components/ResumeSection';
import { Services } from './components/Services';
import { Skills } from './components/Skills';
import { Ventures } from './components/Ventures';
import {
  APP_SECTIONS,
  type LayoutMode,
  type SectionId,
} from './data/navigation';

function getInitialSection(): SectionId {
  const hash = window.location.hash.replace('#', '') as SectionId;
  if (APP_SECTIONS.some((s) => s.id === hash)) {
    return hash;
  }
  return 'home';
}

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>(getInitialSection);
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('app');
  const [commandOpen, setCommandOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState('');

  const handleNavigate = useCallback(
    (id: SectionId) => {
      setActiveSection(id);
      if (window.location.hash !== `#${id}`) {
        window.history.replaceState(null, '', `#${id}`);
      }

      if (layoutMode === 'app') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(id);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      }
    },
    [layoutMode]
  );

  // Global Cmd+K / Ctrl+K shortcut for App Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll-spy only when in Full Scroll mode
  useEffect(() => {
    if (layoutMode !== 'scroll') return;

    const handleScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.3;
      let current: SectionId = 'home';

      for (const sec of APP_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        if (marker >= el.offsetTop) {
          current = sec.id;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [layoutMode]);

  const currentIdx = APP_SECTIONS.findIndex((s) => s.id === activeSection);
  const prevSection = currentIdx > 0 ? APP_SECTIONS[currentIdx - 1] : null;
  const nextSection =
    currentIdx >= 0 && currentIdx < APP_SECTIONS.length - 1
      ? APP_SECTIONS[currentIdx + 1]
      : null;

  const renderSingleView = (id: SectionId) => {
    switch (id) {
      case 'home':
        return <Hero onNavigate={handleNavigate} />;
      case 'about':
        return <About />;
      case 'skills':
        return <Skills />;
      case 'projects':
        return <Projects onNavigate={handleNavigate} />;
      case 'services':
        return (
          <Services
            onSelectServiceEnquiry={setContactSubject}
            onNavigate={handleNavigate}
          />
        );
      case 'experience':
        return <Experience />;
      case 'media':
        return <MediaJournalism onNavigate={handleNavigate} />;
      case 'photography':
        return <PhotographyGallery />;
      case 'ventures':
        return <Ventures onNavigate={handleNavigate} />;
      case 'cv':
        return <ResumeSection />;
      case 'contact':
        return (
          <Contact
            subject={contactSubject}
            onSubjectChange={setContactSubject}
          />
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-[#287BFF] focus:text-white focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest"
      >
        Skip to main content
      </a>

      <PageLoader />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onNavigate={handleNavigate}
        layoutMode={layoutMode}
        onToggleLayoutMode={() =>
          setLayoutMode((prev) => (prev === 'app' ? 'scroll' : 'app'))
        }
      />

      <AppShell
        activeSection={activeSection}
        layoutMode={layoutMode}
        onNavigate={handleNavigate}
        onSetLayoutMode={setLayoutMode}
        onOpenCommandPalette={() => setCommandOpen(true)}
      >
        {layoutMode === 'app' ? (
          <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="flex-1"
              >
                {renderSingleView(activeSection)}
              </motion.div>
            </AnimatePresence>

            {/* Native App Next / Previous Screen Pager */}
            <div className="border-t border-white/10 bg-[#0B0B0D] px-5 sm:px-8 lg:px-12 py-5 no-print">
              <div className="max-w-[1380px] mx-auto flex items-center justify-between gap-4">
                {prevSection ? (
                  <button
                    type="button"
                    onClick={() => handleNavigate(prevSection.id)}
                    className="group inline-flex items-center gap-3 text-left cursor-pointer"
                  >
                    <span className="w-9 h-9 border border-white/12 group-hover:border-[#287BFF] bg-[#141519] flex items-center justify-center text-[#92959D] group-hover:text-white transition-colors">
                      <ArrowLeft className="w-4 h-4" />
                    </span>
                    <div>
                      <span className="block font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#92959D]">
                        Previous
                      </span>
                      <span className="block text-xs sm:text-sm font-medium text-white group-hover:text-[#287BFF] transition-colors">
                        {prevSection.label}
                      </span>
                    </div>
                  </button>
                ) : (
                  <span />
                )}

                {nextSection ? (
                  <button
                    type="button"
                    onClick={() => handleNavigate(nextSection.id)}
                    className="group inline-flex items-center gap-3 text-right cursor-pointer"
                  >
                    <div>
                      <span className="block font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#92959D]">
                        Next View
                      </span>
                      <span className="block text-xs sm:text-sm font-medium text-white group-hover:text-[#287BFF] transition-colors">
                        {nextSection.label}
                      </span>
                    </div>
                    <span className="w-9 h-9 border border-white/12 group-hover:border-[#287BFF] bg-[#141519] flex items-center justify-center text-[#92959D] group-hover:text-white transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleNavigate('home')}
                    className="group inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#92959D] hover:text-[#287BFF] transition-colors cursor-pointer"
                  >
                    <span>Return to Home</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <>
            <Hero onNavigate={handleNavigate} />
            <About />
            <Skills />
            <Projects onNavigate={handleNavigate} />
            <Services
              onSelectServiceEnquiry={setContactSubject}
              onNavigate={handleNavigate}
            />
            <Experience />
            <MediaJournalism onNavigate={handleNavigate} />
            <PhotographyGallery />
            <Ventures onNavigate={handleNavigate} />
            <ResumeSection />
            <Contact
              subject={contactSubject}
              onSubjectChange={setContactSubject}
            />
            <Footer onNavigate={handleNavigate} />
          </>
        )}
      </AppShell>
    </MotionConfig>
  );
}

export default App;
