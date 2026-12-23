import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SmartSelectionCTA({ onExplore, onGetConsultation }) {
  const sectionRef = useRef(null);
  const backImgRef = useRef(null);
  const frontImgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.cta-text-anim', {
          y: 22,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        });

        // Subtle counter-parallax on the overlapping editorial photos
        gsap.to(backImgRef.current, {
          y: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to(frontImgRef.current, {
          y: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#F7F7F7] pb-16 md:pb-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-10 bg-white px-7 py-12 md:grid-cols-12 md:px-12 md:py-16">
          {/* Left Copy */}
          <div className="md:col-span-6">
            <h2 className="cta-text-anim text-[32px] font-normal leading-[1.12] tracking-[-0.03em] text-[#111111] md:text-[44px]">
              Smart selection
              <br />
              of premium real estate
            </h2>
            <p className="cta-text-anim mt-4 max-w-[420px] text-[13px] leading-[1.6] text-[#7A7A7A]">
              We offer a selection of premium real estate — from modern villas to
              historical residences — each chosen for its architectural integrity, location,
              and long-term value.
            </p>

            <div className="cta-text-anim mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExplore}
                className="btn-press bg-[#111111] px-5 py-2.5 text-[12.5px] font-medium text-white hover:bg-[#2a2a2a]"
              >
                Explore properties
              </button>
              <button
                type="button"
                onClick={onGetConsultation}
                className="btn-press border border-[#DCDCDC] bg-white px-5 py-2.5 text-[12.5px] font-medium text-[#111111] hover:border-[#111111]"
              >
                Get consultation
              </button>
            </div>
          </div>

          {/* Right Overlapping Photos */}
          <div className="relative flex min-h-[260px] items-center justify-end md:col-span-6 md:min-h-[310px]">
            <div
              ref={backImgRef}
              className="relative z-0 mr-28 w-[170px] overflow-hidden shadow-md sm:mr-36 sm:w-[200px]"
            >
              <img
                src="/images/cta-villa.jpg"
                alt="Warmly lit Mediterranean villa courtyard"
                loading="lazy"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>

            <div
              ref={frontImgRef}
              className="relative z-10 -ml-24 w-[210px] overflow-hidden shadow-xl sm:w-[250px]"
            >
              <img
                src="/images/cta-couple.jpg"
                alt="Happy homeowners holding keys to their new home"
                loading="lazy"
                className="aspect-[4/4.3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
