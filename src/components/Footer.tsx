import { COMPANY_INFO } from '../data/pharexcelData';

export function Footer() {
  return (
    <footer className="bg-[#072230] text-[#CBD8E0] border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/12">
          <div className="md:col-span-5">
            <p className="font-display text-[19px] font-bold tracking-[-0.02em] text-white">
              {COMPANY_INFO.name}
            </p>
            <p className="mt-2.5 text-[14px] leading-[1.6] text-[#A6BDCB] max-w-sm">
              {COMPANY_INFO.legalName} — Clinical research, regulatory affairs, toxicology, quality
              systems, and global market access consulting from {COMPANY_INFO.location}.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-display text-[13px] font-semibold text-white mb-3">Navigation</p>
            <ul className="space-y-2 text-[14px]">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-white transition-colors">
                  Industries
                </a>
              </li>
              <li>
                <a href="#market-access" className="hover:text-white transition-colors">
                  Market Access
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-display text-[13px] font-semibold text-white mb-3">Contact &amp; Links</p>
            <ul className="space-y-2 text-[14px]">
              <li>
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/-/g, '')}`}
                  className="hover:text-white transition-colors tab-nums"
                >
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.primaryEmail}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {COMPANY_INFO.primaryEmail}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.secondaryEmail}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {COMPANY_INFO.secondaryEmail}
                </a>
              </li>
              <li className="pt-2 flex items-center gap-5 text-[13px]">
                <a
                  href={COMPANY_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 hover:text-white underline underline-offset-4"
                >
                  LinkedIn
                </a>
                <a
                  href={COMPANY_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 hover:text-white underline underline-offset-4"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12.5px] text-[#8DA7B8]">
          <p>
            © {COMPANY_INFO.foundedYear}–2026 {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          <p>{COMPANY_INFO.website}</p>
        </div>
      </div>
    </footer>
  );
}
