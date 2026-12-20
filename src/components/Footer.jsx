import { socials } from '../data/content';

const Footer = () => (
  <footer className="border-t border-[#D8D8D5] bg-[#F5F5F3] py-8">
    <div className="mx-auto flex w-[95%] max-w-6xl flex-col gap-4 text-sm sm:text-base text-[#777777] md:flex-row md:items-center md:justify-between">
      <p>© {new Date().getFullYear()} Dharshini B. Crafted with passion.</p>
      <div className="flex items-center gap-4">
        {socials.map(({ label, url, icon: Icon }) => (
          <a
            key={label}
            href={url}
            target="_blank"
            rel="noreferrer"
            className="text-[#777777] transition-colors duration-200 hover:text-[#F04432]"
            aria-label={label}
          >
            <Icon className="h-5 w-5" />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
