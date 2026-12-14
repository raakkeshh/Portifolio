import { motion } from 'framer-motion';
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

export default function Hero() {
  const scrollToProjects = (e) => {
    e.preventDefault();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="border-b border-[#202D25]/15 py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex items-center justify-between border-b border-[#202D25]/15 pb-3 font-mono text-xs uppercase tracking-[0.16em] text-[#202D25]/65">
          <span>01 / INTRODUCTION</span>
          <span>PORTFOLIO EDITION — {new Date().getFullYear()}</span>
        </div>

        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-14">
          {/* Left Column: 60% width */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="w-full lg:w-[60%]"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#202D25]/70">
              {PERSONAL_INFO.greeting}
            </p>

            <h1 className="mt-3 font-display text-4xl leading-[1.02] font-bold tracking-tight text-[#202D25] sm:text-5xl lg:text-6xl">
              {PERSONAL_INFO.headlineName}
            </h1>

            <p className="mt-4 inline-block border border-[#202D25] bg-[#D5ED70] px-3 py-1 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#202D25]">
              {PERSONAL_INFO.role}
            </p>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-[#202D25]/85 sm:text-lg">
              {PERSONAL_INFO.introduction}
            </p>

            {/* Primary Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2.5 border border-[#202D25] bg-[#D5ED70] px-6 py-3 text-sm font-medium text-[#202D25] transition-colors hover:bg-[#202D25] hover:text-[#F0EFE5]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                download="RakeshCV.pdf"
                className="inline-flex items-center gap-2.5 border border-[#202D25] bg-[#F0EFE5] px-6 py-3 text-sm font-medium text-[#202D25] transition-colors hover:bg-[#202D25] hover:text-[#F0EFE5]"
              >
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-12 border-t border-[#202D25]/15 pt-6">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#202D25]/55">
                Direct Links
              </p>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-[#202D25]">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border-b border-transparent pb-0.5 transition-colors hover:border-[#202D25]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border-b border-transparent pb-0.5 transition-colors hover:border-[#202D25]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-1.5 border-b border-transparent pb-0.5 transition-colors hover:border-[#202D25]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 40% width — Editorial Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="w-full lg:w-[40%]"
          >
            <figure className="border border-[#202D25] bg-[#F0EFE5] p-3">
              <div className="mb-2.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#202D25]/70">
                <span>FIG. 01 — PORTRAIT</span>
                <span>KL UNIVERSITY</span>
              </div>

              <div className="overflow-hidden border border-[#202D25]/20 bg-[#202D25]">
                <img
                  src={PERSONAL_INFO.portraitPath}
                  alt={PERSONAL_INFO.portraitAlt}
                  className="block h-auto w-full object-contain transition-transform duration-500 ease-out hover:scale-[1.02]"
                  loading="eager"
                />
              </div>

              <figcaption className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-[#202D25]/65">
                <span>{PERSONAL_INFO.name}</span>
                <span>B.Tech AI &amp; DS</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
