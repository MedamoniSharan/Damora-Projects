import { useState, useEffect } from 'react';
import { ChevronDown, Upload, Menu, X } from 'lucide-react';

export default function Navbar({ onOpenModal, onScrollTo }) {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-[#ECECEC]'
          : 'bg-white border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-6 md:px-10">
        {/* Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onScrollTo('top');
          }}
          className="flex flex-col text-[12px] font-bold uppercase tracking-[0.06em] leading-[1.08] text-[#111111]"
        >
          <span>DAMARU</span>
          <span>PROJECTS</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 text-[13px] font-normal text-[#333333] md:flex">
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('properties')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => onScrollTo('properties')}
              className="flex items-center gap-1 py-2 transition-colors hover:text-[#111111]"
            >
              Services
              <ChevronDown className="h-3.5 w-3.5 text-[#777777]" />
            </button>
            {openMenu === 'properties' && (
              <div className="absolute left-0 top-full w-52 border border-[#EAEAEA] bg-white p-1.5 shadow-lg">
                {[
                  'Preconstruction',
                  'Project Management',
                  'Construction Management',
                  'Estimation',
                ].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onScrollTo('properties');
                    }}
                    className="block w-full px-3 py-2 text-left text-[12.5px] text-[#333333] transition-colors hover:bg-[#F5F5F5] hover:text-[#111111]"
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onScrollTo('investments')}
            className="flex items-center gap-1.5 py-2 transition-colors hover:text-[#111111]"
          >
            <span>Mortgage</span>
            <span className="bg-[#111111] px-1.5 py-0.5 text-[9.5px] font-medium leading-none text-white">
              New
            </span>
          </button>

          <button
            type="button"
            onClick={() => onScrollTo('how-it-works')}
            className="py-2 transition-colors hover:text-[#111111]"
          >
            Company
          </button>

          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('careers')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => onScrollTo('agents')}
              className="flex items-center gap-1 py-2 transition-colors hover:text-[#111111]"
            >
              Careers
              <ChevronDown className="h-3.5 w-3.5 text-[#777777]" />
            </button>
            {openMenu === 'careers' && (
              <div className="absolute left-0 top-full w-44 border border-[#EAEAEA] bg-white p-1.5 shadow-lg">
                {['Join as an Agent', 'Advisory Board', 'Open Roles'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onScrollTo('agents');
                    }}
                    className="block w-full px-3 py-2 text-left text-[12.5px] text-[#333333] transition-colors hover:bg-[#F5F5F5] hover:text-[#111111]"
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onScrollTo('offers')}
            className="py-2 transition-colors hover:text-[#111111]"
          >
            Blog
          </button>
        </nav>

        {/* Right Action */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() =>
              onOpenModal({
                title: 'Post a property',
                subtitle:
                  'Submit your architectural residence or investment asset for curated review by our senior brokers.',
                ctaLabel: 'Submit listing',
              })
            }
            className="btn-press hidden items-center gap-2 border border-[#E2E2E2] bg-white px-4 py-2 text-[12.5px] font-medium text-[#111111] hover:border-[#111111] hover:bg-[#111111] hover:text-white sm:inline-flex"
          >
            <Upload className="h-3.5 w-3.5" />
            Post a property
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#E5E5E5] text-[#111111] md:hidden"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#ECECEC] bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-[14px]">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onScrollTo('properties');
              }}
              className="text-left py-1.5"
            >
              Properties
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onScrollTo('investments');
              }}
              className="flex items-center gap-2 text-left py-1.5"
            >
              Mortgage
              <span className="bg-[#111111] px-1.5 py-0.5 text-[10px] text-white">New</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onScrollTo('how-it-works');
              }}
              className="text-left py-1.5"
            >
              Company
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onScrollTo('agents');
              }}
              className="text-left py-1.5"
            >
              Expert Agents
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal({
                  title: 'Post a property',
                  subtitle: 'Submit your property for our curated portfolio.',
                  ctaLabel: 'Submit listing',
                });
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 border border-[#111111] bg-[#111111] px-4 py-2.5 text-[13px] font-medium text-white"
            >
              <Upload className="h-3.5 w-3.5" />
              Post a property
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
