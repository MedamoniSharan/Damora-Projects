import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar({ onOpenModal, onScrollTo }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: 'Projects', target: 'featured-projects' },
    { label: 'Portfolio', target: 'properties' },
    { label: 'Services', target: 'services' },
    { label: 'About Us', target: 'about-us' },
    { label: 'Process', target: 'how-it-works' },
    { label: 'Contact', target: 'footer' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/92 backdrop-blur-md border-b border-[#EAEAEA] text-[#111111]'
          : 'bg-transparent text-[#111111]'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between px-5 sm:px-6 md:px-10">
        {/* Brand Logo & Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onScrollTo('top');
          }}
          className="flex items-center gap-2.5 text-[14px] font-extrabold uppercase tracking-[0.12em] text-[#111111] sm:text-[15px]"
        >
          <img
            src="/images/damaru-logo.png"
            alt="Damaru Projects logo"
            className="h-7 w-auto object-contain sm:h-8"
          />
          <span>DAMARU PROJECTS</span>
        </a>

        {/* Centered Editorial Nav */}
        <nav className="hidden items-center gap-8 text-[13.5px] font-medium text-[#111111] lg:flex">
          {navItems.map((item) => (
            <button
              key={item.target}
              type="button"
              onClick={() => onScrollTo(item.target)}
              className="transition-opacity hover:opacity-60"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Solid Black Pill CTA */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() =>
              onOpenModal({
                title: 'Start a Project with Damaru Projects',
                subtitle:
                  'Preconstruction, Project Management, Construction Management, and Estimation tailored to your timeline and budget.',
                ctaLabel: 'Request Consultation',
              })
            }
            className="btn-press hidden rounded-full bg-[#111111] px-5 py-2.5 text-[12.5px] font-medium text-white hover:bg-[#2a2a2a] sm:inline-flex"
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#111111]/25 bg-white/50 text-[#111111] backdrop-blur-xs lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#ECECEC] bg-white px-6 py-5 text-[#111111] shadow-xl lg:hidden">
          <div className="flex flex-col gap-3 text-[15px] font-medium">
            {navItems.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onScrollTo(item.target);
                }}
                className="py-1.5 text-left"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal({
                  title: 'Start a Project with Damaru Projects',
                  subtitle: '21 Meadowdale Road, Vaughan • +1 519 991 6897',
                  ctaLabel: 'Request Consultation',
                });
              }}
              className="mt-2 rounded-full bg-[#111111] px-5 py-3 text-[13px] font-medium text-white"
            >
              Book Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
