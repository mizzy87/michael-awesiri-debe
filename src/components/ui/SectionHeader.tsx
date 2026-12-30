import { motion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  italicAccent?: string;
  rightMeta?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  italicAccent,
  rightMeta,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 md:mb-16"
    >
      <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4 mb-6">
        <div className="flex items-center gap-3 font-mono-tech text-xs tracking-[0.2em] uppercase">
          <span className="text-[#287BFF] font-medium">{index}</span>
          <span className="text-white/25">/</span>
          <span className="text-[#92959D]">{eyebrow}</span>
        </div>
        {rightMeta && (
          <span className="hidden sm:inline-block font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#92959D]">
            {rightMeta}
          </span>
        )}
      </div>

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-white leading-[1.08] max-w-4xl">
        {title}
        {italicAccent && (
          <>
            {' '}
            <span className="font-editorial italic font-normal text-[#92959D] tracking-normal text-[1.12em]">
              {italicAccent}
            </span>
          </>
        )}
      </h2>
    </motion.div>
  );
}
