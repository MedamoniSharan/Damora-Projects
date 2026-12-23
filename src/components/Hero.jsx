import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ onExplore }) {
  const pinRef = useRef(null);
  const textGroupRef = useRef(null);
  const buildingIntroRef = useRef(null);
  const buildingRef = useRef(null);
  const cloudLeftRef = useRef(null);
  const cloudRightRef = useRef(null);
  const smokeRef = useRef(null);
  const svgOutlineRef = useRef(null);
  const svgTextRef = useRef(null);
  const maskedWordmarkRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Initial subtle entrance on load
        gsap.from(textGroupRef.current.querySelectorAll('.hero-intro'), {
          y: 26,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
        });

        gsap.from(buildingIntroRef.current, {
          y: 28,
          opacity: 0,
          duration: 0.95,
          ease: 'power2.out',
        });

        // Pinned ScrollTrigger choreography matching findrealestate.com
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinRef.current,
            start: 'top top',
            end: '+=2400',
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
          },
        });

        // Phase 1 (0 -> 0.45): Building rises & zooms over the hero text while text drifts down & fades
        tl.fromTo(
          buildingRef.current,
          { yPercent: 0, scale: 1, opacity: 1 },
          {
            yPercent: -26,
            scale: 1.15,
            opacity: 1,
            ease: 'none',
            duration: 0.55,
          },
          0
        )
          .fromTo(
            textGroupRef.current,
            { y: 0, scale: 1, opacity: 1 },
            {
              y: 55,
              scale: 0.95,
              opacity: 0,
              ease: 'none',
              duration: 0.38,
            },
            0
          )
          .to(
            cloudLeftRef.current,
            {
              xPercent: -12,
              opacity: 0.4,
              ease: 'none',
              duration: 0.55,
            },
            0
          )
          .to(
            cloudRightRef.current,
            {
              xPercent: 12,
              opacity: 0.4,
              ease: 'none',
              duration: 0.55,
            },
            0
          )
          .fromTo(
            smokeRef.current,
            { yPercent: 0, opacity: 0.45 },
            {
              yPercent: -35,
              opacity: 1,
              ease: 'none',
              duration: 0.85,
            },
            0
          )
          // SVG white outline wordmark fades in & traces stroke over rising building
          .fromTo(
            svgOutlineRef.current,
            { opacity: 0 },
            { opacity: 1, ease: 'none', duration: 0.2 },
            0.12
          )
          .fromTo(
            svgTextRef.current,
            { strokeDashoffset: 1200 },
            { strokeDashoffset: 0, ease: 'none', duration: 0.45 },
            0.12
          )
          // Phase 2 (0.55 -> 0.88): Building & outline cross-fade out into solid image-masked DAMORA wordmark
          .to(
            buildingRef.current,
            {
              opacity: 0,
              scale: 1.2,
              ease: 'none',
              duration: 0.3,
            },
            0.55
          )
          .to(
            svgOutlineRef.current,
            {
              opacity: 0,
              ease: 'none',
              duration: 0.2,
            },
            0.5
          )
          .fromTo(
            maskedWordmarkRef.current,
            { opacity: 0, scale: 0.97 },
            { opacity: 1, scale: 1, ease: 'none', duration: 0.3 },
            0.56
          );
      });
    }, pinRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={pinRef}
      className="relative h-screen w-full overflow-hidden bg-gradient-to-b from-[#9FC3E6] via-[#DCE9F4] to-[#F6E4D4]"
    >
      {/* Soft Sky Clouds Backdrop */}
      <div
        ref={cloudLeftRef}
        className="pointer-events-none absolute -left-24 top-[14%] z-0 h-[360px] w-[420px] rounded-full bg-white/55 blur-3xl"
      />
      <div
        ref={cloudRightRef}
        className="pointer-events-none absolute -right-24 top-[18%] z-0 h-[360px] w-[420px] rounded-full bg-white/55 blur-3xl"
      />

      {/* Layer 1 (z-10): Centered Headline, Subheadline & Black Pill CTA in Upper Sky */}
      <div
        ref={textGroupRef}
        className="relative z-10 mx-auto flex max-w-[960px] flex-col items-center px-5 pt-20 text-center sm:pt-24 md:pt-[108px]"
      >
        <h1 className="hero-intro text-[36px] font-semibold leading-[1.06] tracking-[-0.04em] text-[#111111] sm:text-[60px] md:text-[78px]">
          <span className="opacity-65">Precision </span>
          <span>in Planning</span>
        </h1>

        <p className="hero-intro mt-2.5 max-w-[540px] text-[13.5px] leading-[1.55] text-[#666666] sm:text-[15.5px]">
          Preconstruction.{' '}
          <span className="font-medium text-[#111111]">
            Project &amp; Construction Management.
          </span>{' '}
          Estimation.
        </p>

        <div className="hero-intro mt-4 sm:mt-5">
          <button
            type="button"
            onClick={onExplore}
            className="btn-press inline-flex items-center gap-2.5 rounded-full bg-[#111111] px-6 py-3 text-[13px] font-medium text-white shadow-lg hover:bg-[#2a2a2a]"
          >
            Explore Projects
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Layer 2 (z-20): Architectural Building Cutout Rising Over Hero Text */}
      <div
        ref={buildingIntroRef}
        className="pointer-events-none absolute -bottom-[6%] left-1/2 z-20 w-[138%] max-w-[1440px] -translate-x-1/2 sm:-bottom-[11%] sm:w-[110%] md:-bottom-[15%] md:w-[104%]"
      >
        <div ref={buildingRef} className="will-change-transform">
          <img
            src="/images/hero-house-cutout.png"
            alt="Damora Projects architectural villa"
            className="h-auto w-full object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.18)]"
          />
        </div>
      </div>

      {/* Layer 3 (z-25): Bottom Rising White Mist/Smoke */}
      <div
        ref={smokeRef}
        className="pointer-events-none absolute -bottom-24 left-0 right-0 z-25 h-[130px] bg-gradient-to-t from-white via-white/75 to-transparent opacity-45"
      />

      {/* Layer 4 (z-30): White SVG Outline Wordmark Tracing During Scroll */}
      <div
        ref={svgOutlineRef}
        className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-6 opacity-0"
      >
        <svg
          viewBox="0 0 1000 220"
          className="w-full max-w-[920px] overflow-visible"
          aria-hidden="true"
        >
          <text
            ref={svgTextRef}
            x="50%"
            y="165"
            textAnchor="middle"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeDasharray="1200"
            strokeDashoffset="1200"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: '185px',
              letterSpacing: '-0.04em',
            }}
          >
            DAMORA
          </text>
        </svg>
      </div>

      {/* Layer 5 (z-35): Final Image-Masked Solid DAMORA Wordmark */}
      <div
        ref={maskedWordmarkRef}
        className="pointer-events-none absolute inset-0 z-35 flex flex-col items-center justify-center px-6 opacity-0"
      >
        <h2 className="damora-masked-text select-none text-[20vw] font-extrabold uppercase leading-[0.86] tracking-[-0.05em] md:text-[16vw]">
          DAMORA
        </h2>
        <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#444444] sm:text-[12px]">
          Projects • Precision in Planning. Excellence in Delivery.
        </p>
      </div>
    </section>
  );
}
