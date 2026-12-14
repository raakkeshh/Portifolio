import { motion } from 'framer-motion';
import { EDUCATION_DATA, EXPERIENCE_DATA } from '../data/portfolio';
import Certification from './Certification';

export default function Experience() {
  return (
    <section id="experience" className="border-b border-[#202D25]/15 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#202D25]/65">
            03 / EXPERIENCE
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#202D25] sm:text-4xl">
            My Journey
          </h2>
        </motion.div>

        {/* Internship Timeline */}
        <div className="grid gap-6 border-t border-[#202D25]/15 pt-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#202D25]/60">
              03.1 / WORK
            </p>
            <h3 className="mt-2 font-display text-xl font-bold text-[#202D25]">
              Industry Experience
            </h3>
          </div>

          <div className="space-y-8 md:col-span-8">
            {EXPERIENCE_DATA.map((exp) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4 }}
                className="relative border-l-2 border-[#202D25] pl-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[7px] h-3 w-3 border border-[#202D25] bg-[#D5ED70]"
                />

                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h4 className="font-display text-2xl font-bold text-[#202D25]">
                      {exp.role}
                    </h4>
                    <p className="mt-1 text-base font-medium text-[#202D25]/85">
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                  <span className="border border-[#202D25]/20 px-3 py-1 font-mono text-xs text-[#202D25]">
                    {exp.period}
                  </span>
                </div>

                <div className="mt-6">
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#202D25]/55">
                    Responsibilities
                  </p>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[#202D25]/85 sm:text-base">
                    {exp.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#202D25]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#202D25]/55">
                    Technologies:
                  </span>
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#202D25]/25 bg-[#F0EFE5] px-3 py-1 font-mono text-xs text-[#202D25]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Education Timeline */}
        <div className="mt-14 grid gap-6 border-t border-[#202D25]/15 pt-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#202D25]/60">
              03.2 / EDUCATION
            </p>
            <h3 className="mt-2 font-display text-xl font-bold text-[#202D25]">
              Academic Background
            </h3>
          </div>

          <div className="space-y-8 md:col-span-8">
            {EDUCATION_DATA.map((edu, idx) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="relative border-l-2 border-[#202D25]/35 pl-6"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 -left-[7px] h-3 w-3 border border-[#202D25] ${
                    idx === 0 ? 'bg-[#D5ED70]' : 'bg-[#F0EFE5]'
                  }`}
                />

                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h4 className="font-display text-xl font-bold text-[#202D25]">
                      {edu.institution}
                    </h4>
                    <p className="mt-1 text-base text-[#202D25]/85">{edu.program}</p>
                  </div>

                  <span className="font-mono text-xs text-[#202D25]/70">
                    {edu.period}
                  </span>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-4 font-mono text-xs text-[#202D25]/65">
                  <span>{edu.location}</span>
                  {edu.gpa && (
                    <span className="border border-[#202D25] bg-[#D5ED70] px-2.5 py-0.5 font-medium text-[#202D25]">
                      {edu.gpa}
                    </span>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Compact Certification Subsection */}
        <Certification />
      </div>
    </section>
  );
}
