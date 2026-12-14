import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownToLine, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolio';

export default function Navbar({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#202D25]/15 bg-[#F0EFE5]">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8"
      >
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="font-display text-2xl font-bold tracking-tight text-[#202D25] transition-opacity hover:opacity-75"
        >
          {PERSONAL_INFO.wordmark}
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative pb-1 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#202D25]'
                        : 'text-[#202D25]/60 hover:text-[#202D25]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#202D25]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href={PERSONAL_INFO.resumePath}
            download="RakeshCV.pdf"
            className="inline-flex items-center gap-2 border border-[#202D25] bg-[#D5ED70] px-4 py-2 text-xs font-medium tracking-wide text-[#202D25] transition-colors hover:bg-[#202D25] hover:text-[#F0EFE5]"
          >
            <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center border border-[#202D25]/25 text-[#202D25] transition-colors hover:bg-[#202D25] hover:text-[#F0EFE5] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden border-t border-[#202D25]/15 bg-[#F0EFE5] md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col px-5 py-4 sm:px-8">
              <ul className="divide-y divide-[#202D25]/10">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => handleNavClick(e, item.id)}
                        className={`flex items-center justify-between py-3.5 text-base font-medium transition-colors ${
                          isActive ? 'text-[#202D25]' : 'text-[#202D25]/65'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-xs text-[#202D25]/45">
                            0{idx + 1}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        {isActive && (
                          <span className="h-2 w-2 bg-[#D5ED70] ring-1 ring-[#202D25]" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <a
                href={PERSONAL_INFO.resumePath}
                download="RakeshCV.pdf"
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 border border-[#202D25] bg-[#D5ED70] px-4 py-3 text-sm font-medium text-[#202D25] transition-colors hover:bg-[#202D25] hover:text-[#F0EFE5]"
              >
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
