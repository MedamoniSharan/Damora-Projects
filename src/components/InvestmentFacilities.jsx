import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { INVESTMENT_METRICS } from '../data/estateData';

gsap.registerPlugin(ScrollTrigger);

export default function InvestmentFacilities() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.metric-card', {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        });

        gsap.from('.metric-bar', {
          scaleY: 0,
          transformOrigin: 'bottom center',
          duration: 0.85,
          stagger: { amount: 0.45, from: 'start' },
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="investments"
      ref={sectionRef}
      className="bg-[#F7F7F7] pb-14 pt-4 md:pb-20"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <h2 className="text-[32px] font-normal leading-[1.12] tracking-[-0.03em] text-[#111111] md:text-[44px]">
            Reliable facilities
            <br />
            for stable investments
          </h2>
          <p className="max-w-[285px] text-[13px] leading-[1.55] text-[#7A7A7A]">
            Our estates are not just coastal retreats; it&apos;s an opportunity for your
            capital to work for you.
            <br />
            <br />
            We carefully select the most lucrative properties for our clients.
          </p>
        </div>

        {/* 3 Metric Cards with Animated Bar Charts */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {INVESTMENT_METRICS.map((metric) => (
            <div
              key={metric.id}
              className="metric-card flex flex-col justify-between bg-white p-6"
            >
              <div>
                <p className="text-[11.5px] font-normal text-[#888888]">
                  {metric.label}
                </p>
                <p className="mt-1.5 text-[28px] font-normal tracking-[-0.02em] text-[#111111]">
                  {metric.value}
                </p>
              </div>

              <div className="mt-6 flex h-12 items-end gap-1.5">
                {metric.bars.map((bar, idx) => (
                  <div
                    key={idx}
                    style={{ height: `${bar.h}%` }}
                    className={`metric-bar flex-1 rounded-[1px] border-t-2 ${
                      bar.active
                        ? 'border-[#111111] bg-[#CFCFCF]'
                        : 'border-[#555555] bg-[#E8E8E8]'
                    }`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
