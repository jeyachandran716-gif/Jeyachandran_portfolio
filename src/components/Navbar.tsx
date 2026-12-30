import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#F7F3EB]/95 backdrop-blur-md border-b border-[#D8D3C9]'
          : 'bg-[#F7F3EB] border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#1D2636] whitespace-nowrap shrink-0 transition-colors hover:text-[#8A6132]"
        >
          Jeyachandran<span className="text-[#9E7342]">.</span>
        </a>

        {/* Zone 2: 4 clean single-line text links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#555F6E] whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors hover:border-[#9E7342] hover:text-[#1D2636]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (plus mobile menu trigger on small screens) */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#1D2636] px-5 py-2 text-sm font-medium text-[#F7F3EB] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#8A6132]"
          >
            Contact
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#1D2636] transition-colors hover:bg-[#D8D3C9]/50 md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="border-t border-[#D8D3C9] bg-[#F7F3EB] px-6 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex h-11 items-center text-base font-medium text-[#1D2636] transition-colors hover:text-[#8A6132]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-3 inline-flex h-11 items-center justify-center rounded-lg bg-[#1D2636] px-5 text-sm font-medium text-[#F7F3EB] transition-colors hover:bg-[#8A6132]"
            >
              Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
