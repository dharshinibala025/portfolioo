import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { socials } from '../data/content';

const pageLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Skills', to: '/skills' },
  { label: 'Certificates', to: '/certificates' },
  { label: 'Contact', to: '/contact' },
];

const Footer = () => (
  <footer className="bg-[#111111] text-[#FFFFFF] border-t border-[#D8D8D5]">
    <div className="section-shell py-12 sm:py-14">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-md space-y-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center rounded-[10px] border-[1.5px] border-[#FFFFFF] px-2.5 py-1 font-display text-[17px] font-bold text-[#FFFFFF]">
              DB
            </span>
            <span className="h-5 w-[1px] bg-[#D8D8D5]/40" aria-hidden="true" />
            <span className="font-display text-[15px] font-semibold">Dharshini B</span>
          </div>
          <p className="text-sm text-[#FFFFFF]/70 leading-relaxed">
            Computer Science student building thoughtful backend systems, full-stack web applications, and intelligent AI experiences.
          </p>
          <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F04432]">
            <span className="h-[2px] w-8 bg-[#F04432]" />
            Learn · Build · Innovate
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:gap-16">
          <div>
            <h3 className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-[#F04432] mb-4">
              Pages
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FFFFFF]/75">
              {pageLinks.map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className="transition-colors hover:text-[#FFFFFF]">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-[#F04432] mb-4">
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FFFFFF]/75">
              {socials.map(({ label, url }) => (
                <li key={label}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#FFFFFF]"
                  >
                    {label}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-[#FFFFFF]/15 flex flex-col gap-3 text-xs text-[#FFFFFF]/55 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Dharshini B. All rights reserved.</p>
        <p>Designed &amp; built with focus on clarity and craft.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
