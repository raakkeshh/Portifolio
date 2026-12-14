import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#F0EFE5]/15 bg-[#202D25] py-10 text-[#F0EFE5]">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div className="space-y-1">
          <p className="font-display text-lg font-bold text-[#F0EFE5]">
            {PERSONAL_INFO.name}
          </p>
          <p className="font-mono text-xs text-[#F0EFE5]/65">
            Designed &amp; Developed by Rakesh · © {new Date().getFullYear()}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono text-xs">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F0EFE5]/80 transition-colors hover:text-[#D5ED70]"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F0EFE5]/80 transition-colors hover:text-[#D5ED70]"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 border border-[#F0EFE5]/30 px-3 py-1.5 text-[#F0EFE5] transition-colors hover:border-[#D5ED70] hover:bg-[#D5ED70] hover:text-[#202D25]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
