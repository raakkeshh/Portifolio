import { motion } from 'framer-motion';
import {
  Atom,
  Box,
  Braces,
  Cloud,
  Code2,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  Network,
  Palette,
  PenTool,
  Server,
  Table2,
  Terminal,
} from 'lucide-react';
import { SKILLS_DATA } from '../data/portfolio';

const ICON_MAP = {
  python: Terminal,
  java: Code2,
  html: FileCode2,
  css: Palette,
  javascript: Braces,
  react: Atom,
  flask: Server,
  api: Network,
  mongodb: Database,
  mysql: Table2,
  firebase: Flame,
  aws: Cloud,
  docker: Box,
  github: GitBranch,
  figma: PenTool,
};

export default function Skills() {
  return (
    <section id="skills" className="border-b border-[#202D25]/15 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#202D25]/65">
            02 / TOOLKIT
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#202D25] sm:text-4xl">
            Technologies I Work With
          </h2>
        </motion.div>

        <div className="divide-y divide-[#202D25]/15 border-y border-[#202D25]/15">
          {SKILLS_DATA.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="grid gap-4 py-6 md:grid-cols-12 md:items-center md:gap-8"
            >
              <div className="flex items-baseline gap-3 md:col-span-4">
                <span className="font-mono text-xs text-[#202D25]/45">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-lg font-semibold text-[#202D25]">
                  {group.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5 md:col-span-8">
                {group.items.map((item) => {
                  const Icon = ICON_MAP[item.icon] || Code2;
                  return (
                    <span
                      key={item.name}
                      className="inline-flex items-center gap-2 border border-[#202D25]/20 bg-[#F0EFE5] px-3.5 py-2 text-sm font-medium text-[#202D25] transition-colors hover:border-[#202D25] hover:bg-[#D5ED70]"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-[#202D25]" aria-hidden="true" />
                      <span>{item.name}</span>
                    </span>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
