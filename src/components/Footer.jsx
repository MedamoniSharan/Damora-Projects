export default function Footer() {
  return (
    <footer className="border-t border-[#ECECEC] bg-white pt-14 pb-10">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Top Row */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <h2 className="max-w-[440px] text-[24px] font-normal leading-[1.2] tracking-[-0.02em] text-[#111111] md:text-[28px]">
            We help you discover and own the
            <br />
            world&apos;s finest real estate
          </h2>

          {/* Trustpilot Badge */}
          <div className="flex flex-col items-start md:items-start">
            <div className="flex items-center gap-1.5 text-[15px] font-semibold text-[#111111]">
              <span className="text-[#00B67A]">★</span>
              <span>Trustpilot</span>
            </div>
            <div className="mt-2 flex items-center gap-2.5">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className="flex h-6 w-6 items-center justify-center bg-[#00B67A] text-[13px] text-white"
                  >
                    ★
                  </span>
                ))}
              </div>
              <span className="text-[11.5px] text-[#7A7A7A]">7,200 reviews</span>
            </div>
          </div>
        </div>

        {/* Middle Contact, Services, Hours & Social Row */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-b border-[#EFEFEF] pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex flex-col text-[12px] font-bold uppercase tracking-[0.06em] leading-[1.08] text-[#111111]">
              <span>DAMARU</span>
              <span>PROJECTS</span>
            </div>
            <p className="mt-3 text-[12.5px] leading-relaxed text-[#7A7A7A]">
              21 Meadowdale Road, Vaughan
            </p>
            <p className="mt-1.5 text-[12px] text-[#7A7A7A]">
              Mon – Fri: 08:00 AM – 05:00 PM
            </p>
          </div>

          <div className="space-y-1.5 text-[13px] text-[#111111]">
            <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#9A9A9A]">
              Contact
            </p>
            <a
              href="mailto:info@damaruprojects.ca"
              className="block transition-opacity hover:opacity-70"
            >
              info@damaruprojects.ca
            </a>
            <a
              href="tel:+15199916897"
              className="block transition-opacity hover:opacity-70"
            >
              +1 519 991 6897
            </a>
          </div>

          <div className="space-y-1.5 text-[13px] text-[#333333]">
            <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#9A9A9A]">
              Services
            </p>
            {[
              'Preconstruction',
              'Project Management',
              'Construction Management',
              'Estimation',
            ].map((service) => (
              <p key={service} className="text-[#333333]">
                {service}
              </p>
            ))}
          </div>

          <div className="space-y-1.5 text-[13px] text-[#333333]">
            <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#9A9A9A]">
              Social
            </p>
            {['Facebook', 'Instagram', 'LinkedIn'].map((social) => (
              <a
                key={social}
                href={`#${social.toLowerCase()}`}
                onClick={(e) => e.preventDefault()}
                className="block transition-colors hover:text-[#111111]"
              >
                {social}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-6 flex flex-col justify-between gap-3 text-[11.5px] text-[#9A9A9A] sm:flex-row sm:items-center">
          <p>© 2025 Damaru Projects. All rights reserved.</p>
          <a
            href="#privacy"
            onClick={(e) => e.preventDefault()}
            className="transition-colors hover:text-[#111111]"
          >
            Privacy policy
          </a>
        </div>
      </div>
    </footer>
  );
}
