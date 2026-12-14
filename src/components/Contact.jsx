import { motion } from 'framer-motion';
import { ArrowDownToLine, ArrowUpRight, Mail } from 'lucide-react';
import { CONTACT_DATA } from '../data/portfolio';

export default function Contact() {
  return (
    <section id="contact" className="bg-[#202D25] py-20 text-[#F0EFE5] sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid gap-12 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#D5ED70]">
              {CONTACT_DATA.label}
            </p>

            <h2 className="mt-4 font-display text-3xl leading-[1.06] font-bold tracking-tight text-[#F0EFE5] sm:text-5xl">
              {CONTACT_DATA.heading}
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F0EFE5]/80 sm:text-lg">
              {CONTACT_DATA.supportingText}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="inline-flex items-center gap-2.5 border border-[#D5ED70] bg-[#D5ED70] px-6 py-3 text-sm font-medium text-[#202D25] transition-colors hover:bg-[#F0EFE5] hover:border-[#F0EFE5]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <a
                href={CONTACT_DATA.resumePath}
                download="RakeshCV.pdf"
                className="inline-flex items-center gap-2.5 border border-[#F0EFE5]/35 bg-transparent px-6 py-3 text-sm font-medium text-[#F0EFE5] transition-colors hover:border-[#D5ED70] hover:text-[#D5ED70]"
              >
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          <div className="border-t border-[#F0EFE5]/15 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F0EFE5]/55">
              Connect Directly
            </p>

            <div className="mt-5 divide-y divide-[#F0EFE5]/15 border-y border-[#F0EFE5]/15">
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="group flex items-center justify-between py-4 text-sm transition-colors hover:text-[#D5ED70]"
              >
                <span className="font-mono text-xs uppercase tracking-wider text-[#F0EFE5]/60">
                  Email
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span>{CONTACT_DATA.email}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              <a
                href={CONTACT_DATA.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-4 text-sm transition-colors hover:text-[#D5ED70]"
              >
                <span className="font-mono text-xs uppercase tracking-wider text-[#F0EFE5]/60">
                  GitHub
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span>github.com/raakkeshh</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              <a
                href={CONTACT_DATA.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-4 text-sm transition-colors hover:text-[#D5ED70]"
              >
                <span className="font-mono text-xs uppercase tracking-wider text-[#F0EFE5]/60">
                  LinkedIn
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span>Pandigunta Rakesh</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
