import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ onBookCall }) {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subRef = useRef(null);
  const btnRef = useRef(null);
  const imgWrapRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Staggered architectural entrance
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.from(titleRef.current.querySelectorAll('.hero-line'), {
          y: 38,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
        })
          .from(
            subRef.current,
            {
              y: 18,
              opacity: 0,
              duration: 0.75,
            },
            '-=0.55'
          )
          .from(
            btnRef.current,
            {
              y: 16,
              opacity: 0,
              duration: 0.65,
            },
            '-=0.5'
          )
          .from(
            imgWrapRef.current,
            {
              y: 30,
              opacity: 0,
              scale: 0.985,
              duration: 1.05,
              ease: 'power2.out',
            },
            '-=0.55'
          );

        // Subtle continuous scrub parallax on the architectural render
        gsap.to(imgRef.current, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={sectionRef} className="relative bg-white pt-10 md:pt-14">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Top editorial row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div className="max-w-[660px]">
            <h1
              ref={titleRef}
              className="text-[44px] font-normal leading-[1.04] tracking-[-0.035em] text-[#111111] sm:text-[58px] md:text-[72px]"
            >
              <span className="hero-line block">Find a place you</span>
              <span className="hero-line block">will call home</span>
            </h1>

            <div ref={btnRef} className="mt-7">
              <button
                type="button"
                onClick={onBookCall}
                className="btn-press bg-[#111111] px-6 py-3 text-[13px] font-medium text-white hover:bg-[#2a2a2a]"
              >
                Book a call
              </button>
            </div>
          </div>

          <p
            ref={subRef}
            className="max-w-[275px] pt-2 text-[13px] font-normal leading-[1.55] text-[#7A7A7A]"
          >
            With us you will find not just accommodation, but a place where your new life
            begins, full of cosiness and possibilities.
          </p>
        </div>
      </div>

      {/* Full-width Architectural Hero Render */}
      <div
        ref={imgWrapRef}
        className="mx-auto mt-2 max-w-[1200px] overflow-hidden px-0 md:mt-[-18px] md:px-10"
      >
        <div className="relative overflow-hidden bg-white">
          <img
            ref={imgRef}
            src="/images/hero-house.jpg"
            alt="Modern dark architectural villa with glass balcony and sports coupe"
            className="w-full object-cover will-change-transform"
          />
        </div>
      </div>
    </section>
  );
}
