import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Globe, Layers, Monitor, Smartphone } from 'lucide-react';
import type { SectionId } from '../data/navigation';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { SectionHeader } from './ui/SectionHeader';

function LiveWebsitePreview({ url, name }: { url: string; name: string }) {
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [iframeLoaded, setIframeLoaded] = useState(false);

  return (
    <div className="bg-[#18191D] border border-white/12 flex flex-col">
      {/* Architectural Browser Bar */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10 bg-[#121317]">
        <div className="flex items-center gap-2 min-w-0">
          <Globe className="w-3.5 h-3.5 text-[#287BFF] shrink-0" />
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-tech text-[11px] text-[#92959D] hover:text-white truncate transition-colors"
          >
            {url.replace(/^https?:\/\//, '')}
          </a>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setViewportMode('desktop')}
            aria-label="Desktop preview frame"
            className={`p-1.5 border transition-colors cursor-pointer ${
              viewportMode === 'desktop'
                ? 'border-[#287BFF] text-[#287BFF] bg-[#0B0B0D]'
                : 'border-white/10 text-[#92959D] hover:text-white'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setViewportMode('mobile')}
            aria-label="Mobile preview frame"
            className={`p-1.5 border transition-colors cursor-pointer ${
              viewportMode === 'mobile'
                ? 'border-[#287BFF] text-[#287BFF] bg-[#0B0B0D]'
                : 'border-white/10 text-[#92959D] hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
          </button>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${name} in new tab`}
            className="p-1.5 border border-white/10 text-[#92959D] hover:text-white hover:border-[#287BFF] transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Live Preview Viewport */}
      <div className="relative bg-[#0B0B0D] h-[360px] sm:h-[430px] flex items-center justify-center overflow-hidden p-3 sm:p-4">
        <div
          className={`relative h-full transition-all duration-300 border border-white/10 bg-[#0B0B0D] overflow-hidden ${
            viewportMode === 'mobile' ? 'w-[280px] sm:w-[320px]' : 'w-full'
          }`}
        >
          {!iframeLoaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#0F1013] registration-grid z-10 pointer-events-none">
              <span className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#287BFF] mb-2">
                Live Website Preview
              </span>
              <p className="text-lg font-semibold text-white">{name}</p>
              <p className="mt-2 text-xs text-[#92959D] max-w-xs">
                Loading live deployment from {url.replace(/^https?:\/\//, '')}
              </p>
            </div>
          )}
          <iframe
            src={url}
            title={`${name} live website preview`}
            loading="lazy"
            onLoad={() => setIframeLoaded(true)}
            className="w-full h-full border-0 bg-white"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          />
        </div>
      </div>

      <div className="px-4 py-2.5 border-t border-white/10 flex items-center justify-between text-[11px] text-[#92959D]">
        <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase">
          Live Deployment Preview
        </span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-white hover:text-[#287BFF] transition-colors"
        >
          <span>Open Full Screen</span>
          <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}

function EditorialArchitectureDiagram() {
  return (
    <div className="bg-[#18191D] border border-white/12 flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#121317]">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-[#287BFF]" />
          <span className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#92959D]">
            Responsive Publishing Layout — Schematic
          </span>
        </div>
        <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#287BFF]">
          React + AI Workflow
        </span>
      </div>

      {/* Honest architectural schematic — no fabricated blog screenshots */}
      <div className="p-6 sm:p-8 bg-[#0B0B0D] registration-grid min-h-[360px] sm:min-h-[430px] flex flex-col justify-between">
        {/* Wireframe Header */}
        <div className="border border-white/12 bg-[#121317] p-4">
          <div className="flex items-center justify-between border-b border-white/8 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#287BFF]" />
              <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-white">
                React Blog Shell
              </span>
            </div>
            <div className="flex items-center gap-3 font-mono-tech text-[9px] uppercase text-[#92959D]">
              <span>Articles</span>
              <span>Categories</span>
              <span>Archive</span>
            </div>
          </div>

          {/* Responsive Content Grid Wireframe */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
            <div className="sm:col-span-8 border border-white/10 bg-[#0B0B0D] p-4 space-y-2.5">
              <span className="inline-block font-mono-tech text-[9px] uppercase tracking-[0.16em] text-[#287BFF]">
                Featured Publication Area
              </span>
              <div className="h-3 w-4/5 bg-white/15" />
              <div className="h-2 w-full bg-white/8" />
              <div className="h-2 w-5/6 bg-white/8" />
              <div className="pt-2 grid grid-cols-2 gap-2.5">
                <div className="border border-white/8 p-2.5">
                  <div className="h-2 w-2/3 bg-white/15 mb-1.5" />
                  <div className="h-1.5 w-full bg-white/6" />
                </div>
                <div className="border border-white/8 p-2.5">
                  <div className="h-2 w-2/3 bg-white/15 mb-1.5" />
                  <div className="h-1.5 w-full bg-white/6" />
                </div>
              </div>
            </div>

            <div className="sm:col-span-4 border border-white/10 bg-[#0B0B0D] p-4 flex flex-col justify-between gap-3">
              <div>
                <span className="inline-block font-mono-tech text-[9px] uppercase tracking-[0.16em] text-[#92959D] mb-2">
                  Index Rail
                </span>
                <div className="space-y-2">
                  <div className="h-2 w-full bg-white/10" />
                  <div className="h-2 w-3/4 bg-white/10" />
                  <div className="h-2 w-5/6 bg-white/10" />
                </div>
              </div>
              <div className="pt-2 border-t border-white/8 font-mono-tech text-[9px] uppercase text-[#287BFF]">
                Responsive Breakpoints
              </div>
            </div>
          </div>
        </div>

        {/* Workflow Attribution Bar */}
        <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
          <div>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#287BFF]">
              01 · Code
            </p>
            <p className="mt-1 text-xs text-white/85">React.js Components</p>
          </div>
          <div>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#287BFF]">
              02 · AI Assist
            </p>
            <p className="mt-1 text-xs text-white/85">Claude &amp; Gemini</p>
          </div>
          <div>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#287BFF]">
              03 · Layout
            </p>
            <p className="mt-1 text-xs text-white/85">Responsive Publishing</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 border-t border-white/10 flex items-center justify-between text-[11px] text-[#92959D]">
        <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase">
          Architectural Representation — No Synthetic Screenshots
        </span>
      </div>
    </div>
  );
}

function ProjectSpread({ project, reversed }: { project: ProjectItem; reversed: boolean }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start py-14 lg:py-20 border-t border-white/10 first:border-t-0 first:pt-0"
    >
      {/* Visual Preview Column */}
      <div
        className={`lg:col-span-7 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
      >
        {project.previewType === 'live-embed' && project.liveUrl ? (
          <LiveWebsitePreview url={project.liveUrl} name={project.name} />
        ) : (
          <EditorialArchitectureDiagram />
        )}
      </div>

      {/* Editorial Narrative & Specifications Column */}
      <div
        className={`lg:col-span-5 flex flex-col justify-between ${
          reversed ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-4 mb-5">
            <span className="font-mono-tech text-xs tracking-[0.2em] uppercase text-[#287BFF]">
              Project {project.index}
            </span>
            <span className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#92959D]">
              {project.year}
            </span>
          </div>

          <h3 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-white leading-tight">
            {project.name}
          </h3>
          <p className="mt-1.5 font-editorial italic text-2xl text-[#92959D]">
            {project.subtitle}
          </p>

          <p className="mt-4 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-white/65 border-l-2 border-[#287BFF] pl-3">
            {project.category}
          </p>

          <p className="mt-6 text-sm sm:text-base leading-[1.75] text-[#92959D]">
            {project.overview}
          </p>

          {/* Role */}
          <div className="mt-7 pt-5 border-t border-white/10">
            <p className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#92959D] mb-1.5">
              Role
            </p>
            <p className="text-sm font-medium text-white">{project.role}</p>
          </div>

          {/* Development Process Notes */}
          <div className="mt-6 pt-5 border-t border-white/10">
            <p className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#92959D] mb-3">
              Approach &amp; Execution
            </p>
            <ul className="space-y-2.5">
              {project.processNotes.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#92959D]"
                >
                  <span className="mt-2 w-1.5 h-1.5 bg-[#287BFF] shrink-0" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Confirmed Technologies */}
          <div className="mt-6 pt-5 border-t border-white/10">
            <p className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#92959D] mb-3">
              Confirmed Stack &amp; Platform
            </p>
            <div className="flex flex-wrap gap-2">
              {project.confirmedTechnologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech text-[11px] px-3 py-1.5 bg-[#18191D] border border-white/12 text-white/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action Button */}
        {project.liveUrl && (
          <div className="mt-8">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 bg-[#287BFF] hover:bg-[#1D6AE8] text-white px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase transition-colors"
            >
              <span>Visit Live Website</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        )}
      </div>
    </motion.article>
  );
}

interface ProjectsProps {
  onNavigate: (id: SectionId) => void;
}

export function Projects({ onNavigate }: ProjectsProps) {
  return (
    <section
      id="projects"
      className="py-24 lg:py-32 border-b border-white/10 bg-[#0B0B0D]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="03"
          eyebrow="Selected Projects"
          title="Digital brands & web builds"
          italicAccent="in practice."
          rightMeta={`${String(PROJECTS.length).padStart(2, '0')} Featured Works`}
        />

        <div>
          {PROJECTS.map((project, idx) => (
            <ProjectSpread
              key={project.id}
              project={project}
              reversed={idx % 2 === 1}
            />
          ))}
        </div>

        {/* Extensible Portfolio Footer Strip */}
        <div className="mt-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#92959D]">
            Archive Architecture · Ready for upcoming commissions &amp; case studies
          </p>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-white hover:text-[#287BFF] transition-colors cursor-pointer"
          >
            <span>Discuss a Project</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#287BFF]" />
          </button>
        </div>
      </div>
    </section>
  );
}
