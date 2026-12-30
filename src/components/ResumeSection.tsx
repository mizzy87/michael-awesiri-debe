import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Eye, EyeOff, FileText, Printer } from 'lucide-react';
import { CV_DOCUMENT } from '../data/cv';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './ui/SectionHeader';

export function ResumeSection() {
  const [expanded, setExpanded] = useState(true);

  return (
    <section
      id="cv"
      className="py-24 lg:py-32 border-b border-white/10 bg-[#0B0B0D]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="09"
          eyebrow="Curriculum Vitae"
          title="Official CV &"
          italicAccent="verified credentials."
          rightMeta="Source: Michael_Debe_CV.docx"
        />

        {/* Action Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10 no-print">
          <div className="flex items-center gap-3">
            <FileText className="w-4 h-4 text-[#287BFF]" />
            <span className="text-sm text-[#92959D]">
              Accurate, unembellished curriculum vitae ready for online viewing or PDF download.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-2 border border-white/15 hover:border-white/40 bg-[#18191D] text-white px-4 py-3 text-xs font-medium tracking-[0.14em] uppercase transition-colors cursor-pointer"
            >
              {expanded ? (
                <>
                  <EyeOff className="w-3.5 h-3.5 text-[#92959D]" />
                  <span>Collapse Online CV</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5 text-[#287BFF]" />
                  <span>View CV Online</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 border border-white/15 hover:border-white/40 bg-[#18191D] text-white px-4 py-3 text-xs font-medium tracking-[0.14em] uppercase transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[#92959D]" />
              <span>Print</span>
            </button>

            <a
              href={PROFILE.cvPdfPath}
              download="Michael_Awesiri_Debe_CV.pdf"
              className="inline-flex items-center gap-2 bg-[#287BFF] hover:bg-[#1D6AE8] text-white px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV (PDF)</span>
            </a>
          </div>
        </div>

        {/* Online Editorial CV Sheet */}
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-[#121317] border border-white/12 p-6 sm:p-10 lg:p-14"
          >
            {/* CV Document Header */}
            <div className="border-b border-white/15 pb-7 mb-9 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-[0.06em] text-white">
                  {CV_DOCUMENT.fullName}
                </h3>
                <p className="mt-2 text-sm sm:text-base font-medium text-[#287BFF]">
                  {CV_DOCUMENT.headline}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-tech text-xs text-[#92959D]">
                <span>{CV_DOCUMENT.contactLine.email}</span>
                <span className="text-white/20">|</span>
                <span>{CV_DOCUMENT.contactLine.phone}</span>
                <span className="text-white/20">|</span>
                <span>{CV_DOCUMENT.contactLine.location}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              {/* Left Column: Profile, Skills, Education */}
              <div className="lg:col-span-5 space-y-9">
                <div>
                  <h4 className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#287BFF] border-b border-white/10 pb-2.5 mb-4">
                    Profile
                  </h4>
                  <p className="text-sm leading-[1.75] text-[#92959D]">
                    {CV_DOCUMENT.profile}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#287BFF] border-b border-white/10 pb-2.5 mb-4">
                    Skills
                  </h4>
                  <ul className="space-y-2">
                    {CV_DOCUMENT.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-2.5 text-sm text-white/90"
                      >
                        <span className="w-1.5 h-1.5 bg-[#287BFF] shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#287BFF] border-b border-white/10 pb-2.5 mb-4">
                    Education
                  </h4>
                  <p className="text-base font-semibold text-white">
                    {CV_DOCUMENT.education.degree}
                  </p>
                  <p className="mt-1 text-sm text-[#92959D]">
                    {CV_DOCUMENT.education.institution}
                  </p>
                  <p className="mt-1.5 font-mono-tech text-xs text-white/70">
                    {CV_DOCUMENT.education.period}
                  </p>
                </div>
              </div>

              {/* Right Column: Work Experience & Featured CV Project */}
              <div className="lg:col-span-7 space-y-9 lg:border-l lg:border-white/10 lg:pl-12">
                <div>
                  <h4 className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#287BFF] border-b border-white/10 pb-2.5 mb-5">
                    Work Experience
                  </h4>
                  <div className="space-y-7">
                    {CV_DOCUMENT.workExperience.map((job) => (
                      <div key={job.role}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
                          <p className="text-base font-semibold text-white">
                            {job.role}{' '}
                            <span className="font-normal text-[#92959D]">
                              | {job.organization}
                            </span>
                          </p>
                          <span className="font-mono-tech text-xs text-[#92959D]">
                            {job.period}
                          </span>
                        </div>
                        <ul className="space-y-2">
                          {job.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#92959D]"
                            >
                              <span className="mt-2 w-1.5 h-px bg-[#287BFF] shrink-0" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#287BFF] border-b border-white/10 pb-2.5 mb-5">
                    Projects
                  </h4>
                  {CV_DOCUMENT.projects.map((proj) => (
                    <div key={proj.name}>
                      <p className="text-base font-semibold text-white mb-2.5">
                        {proj.name}
                      </p>
                      <ul className="space-y-2">
                        {proj.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#92959D]"
                          >
                            <span className="mt-2 w-1.5 h-px bg-[#287BFF] shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
