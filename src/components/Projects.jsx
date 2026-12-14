import { motion } from 'framer-motion';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolio';

function TypographicProjectCover({ project }) {
  return (
    <div className="flex h-full min-h-[290px] flex-col justify-between border border-[#202D25] bg-[#202D25] p-6 text-[#F0EFE5] sm:p-8">
      <div className="flex items-center justify-between border-b border-[#F0EFE5]/15 pb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F0EFE5]/70">
        <span>PROJECT {project.number}</span>
        <span className="bg-[#D5ED70] px-2 py-0.5 font-medium text-[#202D25]">
          {project.category}
        </span>
      </div>

      <div className="my-8">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#D5ED70]">
          SEMANTIC SEARCH // FLASK
        </p>
        <h4 className="mt-3 font-display text-2xl leading-tight font-bold text-[#F0EFE5] sm:text-3xl">
          {project.title}
        </h4>
      </div>

      <div className="flex items-center justify-between border-t border-[#F0EFE5]/15 pt-3 font-mono text-[11px] text-[#F0EFE5]/60">
        <span>TYPOGRAPHIC SPECIMEN</span>
        <span>PYTHON / ML / FLASK</span>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="border-b border-[#202D25]/15 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-14"
        >
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#202D25]/65">
            04 / SELECTED WORK
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#202D25] sm:text-4xl">
            Things I&apos;ve Built
          </h2>
        </motion.div>

        <div className="space-y-16">
          {PROJECTS_DATA.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="grid items-stretch gap-8 border-t border-[#202D25]/15 pt-10 lg:grid-cols-12 lg:gap-12"
            >
              {/* Cover Column */}
              <div className="lg:col-span-5">
                {project.coverType === 'image' ? (
                  <figure className="flex h-full flex-col justify-between border border-[#202D25] bg-[#202D25] p-5">
                    <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#F0EFE5]/70">
                      <span>PROJECT {project.number}</span>
                      <span className="bg-[#D5ED70] px-2 py-0.5 font-medium text-[#202D25]">
                        BRAND MARK
                      </span>
                    </div>

                    <div className="flex flex-1 items-center justify-center overflow-hidden border border-[#F0EFE5]/15 bg-[#202D25] p-6">
                      <img
                        src={project.coverImage}
                        alt={project.coverAlt}
                        loading="lazy"
                        className="max-h-56 w-auto object-contain transition-transform duration-500 ease-out hover:scale-[1.03]"
                      />
                    </div>

                    <figcaption className="mt-3 flex items-center justify-between font-mono text-[11px] text-[#F0EFE5]/60">
                      <span>{project.coverCaption}</span>
                      <span>LOGO</span>
                    </figcaption>
                  </figure>
                ) : (
                  <TypographicProjectCover project={project} />
                )}
              </div>

              {/* Editorial Details Column */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-[#202D25]/65">
                    <span>Project {project.number}</span>
                    <span>/</span>
                    <span>{project.category}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#202D25] sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[#202D25]/85">
                    {project.description}
                  </p>

                  {/* Key Features */}
                  <div className="mt-6">
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#202D25]/55">
                      Key Features
                    </p>
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-[#202D25]/85"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#202D25]"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mt-6">
                    <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#202D25]/55">
                      Technologies
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#202D25]/25 bg-[#F0EFE5] px-3 py-1 font-mono text-xs text-[#202D25]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Project Actions */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5 border-t border-[#202D25]/15 pt-6">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#202D25] bg-[#D5ED70] px-5 py-2.5 text-sm font-medium text-[#202D25] transition-colors hover:bg-[#202D25] hover:text-[#F0EFE5]"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#202D25] bg-[#F0EFE5] px-5 py-2.5 text-sm font-medium text-[#202D25] transition-colors hover:bg-[#202D25] hover:text-[#F0EFE5]"
                  >
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                    <span>Source Code</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
