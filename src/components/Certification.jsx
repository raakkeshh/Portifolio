import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Check, Copy, ExternalLink, FileText } from 'lucide-react';
import { CERTIFICATION_DATA } from '../data/portfolio';

export default function Certification() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CERTIFICATION_DATA.credentialNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback selection if clipboard API is unavailable
      const el = document.createElement('textarea');
      el.value = CERTIFICATION_DATA.credentialNumber;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4 }}
      className="mt-14 border-t border-[#202D25]/15 pt-10"
    >
      <div className="grid gap-6 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#202D25]/60">
            03.3 / CERTIFICATION
          </p>
          <h3 className="mt-2 font-display text-xl font-bold text-[#202D25]">
            Cloud Credential
          </h3>
        </div>

        <div className="md:col-span-8">
          <div className="border border-[#202D25] bg-[#F0EFE5] p-6 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#202D25]/15 pb-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#202D25] bg-[#D5ED70] text-[#202D25]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-display text-xl font-bold text-[#202D25]">
                    {CERTIFICATION_DATA.title}
                  </h4>
                  <p className="mt-0.5 text-sm text-[#202D25]/75">
                    {CERTIFICATION_DATA.issuer}
                  </p>
                </div>
              </div>

              <div className="font-mono text-xs text-[#202D25]/75 sm:text-right">
                <p>Issued: {CERTIFICATION_DATA.issued}</p>
                <p className="mt-0.5">Valid until: {CERTIFICATION_DATA.validUntil}</p>
              </div>
            </div>

            {/* Credential Number + Copy */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border border-[#202D25]/15 bg-[#202D25]/[0.03] px-4 py-3">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#202D25]/55">
                  Credential Verification Number
                </p>
                <p className="mt-0.5 truncate font-mono text-xs font-medium text-[#202D25] sm:text-sm">
                  {CERTIFICATION_DATA.credentialNumber}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy credential verification number"
                className="inline-flex shrink-0 items-center gap-1.5 border border-[#202D25] bg-[#F0EFE5] px-3 py-1.5 font-mono text-xs text-[#202D25] transition-colors hover:bg-[#202D25] hover:text-[#F0EFE5]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy ID</span>
                  </>
                )}
              </button>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={CERTIFICATION_DATA.certificateFile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#202D25] bg-[#D5ED70] px-4 py-2.5 text-xs font-medium text-[#202D25] transition-colors hover:bg-[#202D25] hover:text-[#F0EFE5]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View Certificate</span>
              </a>

              <a
                href={CERTIFICATION_DATA.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#202D25] bg-[#F0EFE5] px-4 py-2.5 text-xs font-medium text-[#202D25] transition-colors hover:bg-[#202D25] hover:text-[#F0EFE5]"
              >
                <span>Verify Credential</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
