import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ onExplore, onBookCall }) {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const contentRef = useRef(null);
  const maskTextRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.from(contentRef.current.querySelectorAll('.hero-reveal'), {
          y: 36,
          opacity: 0,
          duration: 0.95,
          stagger: 0.12,
        });

        // Full-bleed hero image parallax scrub
        gsap.to(bgRef.current, {
          yPercent: 14,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        // Image-masked DAMARU wordmark reveal
        gsap.from(maskTextRef.current, {
          y: 40,
          opacity: 0,
          duration: 1.0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: maskTextRef.current,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="top" ref={sectionRef}>
      {/* Full-Bleed Architectural Hero */}
      <section className="relative flex min-h-[82vh] items-center justify-center overflow-hidden bg-[#111111] px-5 pb-12 pt-24 text-white sm:min-h-[88vh] sm:px-6 sm:pt-20">
        <img
          ref={bgRef}
          src="/images/prop-comporta-beach.jpg"
          alt="Damaru Projects architectural excellence"
          className="absolute inset-0 h-full w-full object-cover opacity-75 will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/70" />

        <div
          ref={contentRef}
          className="relative z-10 mx-auto max-w-[920px] text-center"
        >
          <p className="hero-reveal text-[12px] font-medium uppercase tracking-[0.2em] text-white/80">
            Vaughan • Kingston • Greater Toronto Area
          </p>
          <h1 className="hero-reveal mt-4 text-[36px] font-semibold leading-[1.06] tracking-[-0.035em] sm:text-[58px] md:text-[84px]">
            Precision in Planning.
            <br />
            Excellence in Delivery.
          </h1>
          <p className="hero-reveal mx-auto mt-6 max-w-[560px] text-[15px] leading-[1.6] text-white/85 md:text-[17px]">
            End-to-end Preconstruction, Project Management, Construction Management,
            and Estimation — transforming vision into landmark developments.
          </p>

          <div className="hero-reveal mt-8 flex flex-col items-center justify-center gap-3 sm:mt-9 sm:flex-row sm:gap-3.5">
            <button
              type="button"
              onClick={onExplore}
              className="btn-press inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[13.5px] font-medium text-[#111111] hover:bg-white/90 sm:w-auto"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onBookCall}
              className="btn-press inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-[13.5px] font-medium text-white backdrop-blur-sm hover:bg-white/20 sm:w-auto"
            >
              Schedule Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Oversized Image-Masked Brand Reveal (findrealestate.com signature) */}
      <section className="overflow-hidden bg-white py-14 md:py-20">
        <div ref={maskTextRef} className="mx-auto max-w-[1320px] px-6 text-center">
          <h2 className="damaru-masked-text select-none text-[21vw] font-extrabold uppercase leading-[0.86] tracking-[-0.05em] md:text-[17vw]">
            DAMARU
          </h2>
          <p className="mt-4 text-[12px] font-medium uppercase tracking-[0.28em] text-[#888888]">
            Project &amp; Construction Management
          </p>
        </div>
      </section>
    </div>
  );
}
