import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export default function Footer({ onScrollTo }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer id="footer" className="bg-[#111111] pt-20 pb-8 text-white">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        {/* Top Newsletter + Navigation Columns */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left: Brand Lockup, Newsletter & Contact Details */}
          <div className="lg:col-span-6">
            <div className="mb-8 flex items-center gap-3">
              <img
                src="/images/damaru-logo.png"
                alt="Damaru Projects logo"
                className="h-9 w-auto object-contain brightness-0 invert"
              />
              <span className="text-[15px] font-extrabold uppercase tracking-[0.14em] text-white">
                DAMARU PROJECTS
              </span>
            </div>

            <h3 className="text-[20px] font-medium tracking-[-0.02em] text-white">
              Stay updated on Damaru Projects
            </h3>

            <form
              onSubmit={handleSubscribe}
              className="mt-5 flex max-w-[420px] items-center border-b border-[#3A3A3A] pb-2.5 focus-within:border-white transition-colors"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address"
                className="w-full bg-transparent text-[14px] text-white placeholder-[#777777] outline-none"
              />
              <button
                type="submit"
                className="ml-3 text-white transition-transform hover:translate-x-1"
                aria-label="Subscribe"
              >
                {subscribed ? (
                  <Check className="h-4 w-4 text-[#00B67A]" />
                ) : (
                  <ArrowRight className="h-4 w-4" />
                )}
              </button>
            </form>

            {/* Contact Info Grid */}
            <div className="mt-10 grid grid-cols-2 gap-6 md:mt-12 md:grid-cols-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.08em] text-[#777777]">
                  Head Office
                </p>
                <p className="mt-2 text-[13px] leading-[1.55] text-white">
                  21 Meadowdale Road,
                  <br />
                  Vaughan, ON
                </p>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.08em] text-[#777777]">
                  Email Us
                </p>
                <a
                  href="mailto:info@damaruprojects.ca"
                  className="mt-2 block text-[13px] text-white transition-opacity hover:opacity-70"
                >
                  info@damaruprojects.ca
                </a>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.08em] text-[#777777]">
                  Call Us
                </p>
                <a
                  href="tel:+15199916897"
                  className="mt-2 block text-[13px] text-white transition-opacity hover:opacity-70"
                >
                  +1 519 991 6897
                </a>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.08em] text-[#777777]">
                  Business Hours
                </p>
                <p className="mt-2 text-[12.5px] leading-[1.55] text-white">
                  Mon – Fri
                  <br />
                  08:00 AM – 05:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* Right: Links & Socials */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6 lg:justify-items-end">
            <div className="space-y-2.5 text-[15px] font-medium">
              <p className="text-[11px] font-normal uppercase tracking-[0.08em] text-[#777777]">
                Navigation
              </p>
              {[
                { label: 'Projects', target: 'featured-projects' },
                { label: 'Portfolio', target: 'properties' },
                { label: 'Services', target: 'services' },
                { label: 'About Us', target: 'about-us' },
                { label: 'Process', target: 'how-it-works' },
              ].map((link) => (
                <button
                  key={link.target}
                  type="button"
                  onClick={() => onScrollTo(link.target)}
                  className="block text-left text-white transition-opacity hover:opacity-65"
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="space-y-2.5 text-[14px]">
              <p className="text-[11px] uppercase tracking-[0.08em] text-[#777777]">
                Services
              </p>
              {[
                'Preconstruction',
                'Project Management',
                'Construction Management',
                'Estimation',
              ].map((srv) => (
                <p key={srv} className="text-[#CCCCCC]">
                  {srv}
                </p>
              ))}
            </div>

            <div className="space-y-2.5 text-[14px]">
              <p className="text-[11px] uppercase tracking-[0.08em] text-[#777777]">
                Social
              </p>
              {['Facebook', 'Instagram', 'LinkedIn'].map((social) => (
                <a
                  key={social}
                  href={`#${social.toLowerCase()}`}
                  onClick={(e) => e.preventDefault()}
                  className="block text-white transition-opacity hover:opacity-65"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Giant Editorial Wordmark (findrealestate.com signature) */}
        <div className="mt-16 flex items-center gap-6 overflow-hidden border-b border-[#242424] pb-6 md:gap-10">
          <img
            src="/images/damaru-logo.png"
            alt="Damaru Projects logo"
            className="h-[11vw] w-auto shrink-0 object-contain brightness-0 invert md:h-[9.5vw]"
          />
          <div className="select-none text-[16vw] font-extrabold uppercase leading-[0.82] tracking-[-0.05em] text-white md:text-[13.5vw]">
            DAMARU
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-6 flex flex-col justify-between gap-3 text-[11.5px] text-[#777777] sm:flex-row sm:items-center">
          <p>© 2025 Damaru Projects. All rights reserved.</p>
          <div className="flex gap-6">
            <a
              href="#terms"
              onClick={(e) => e.preventDefault()}
              className="transition-colors hover:text-white"
            >
              Terms of Service
            </a>
            <a
              href="#privacy"
              onClick={(e) => e.preventDefault()}
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
