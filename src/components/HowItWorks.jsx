import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Initial Planning & Feasibility',
    description:
      'Strategic oversight from day one — aligning scope, zoning, schedules, and constructability reviews before ground is broken.',
  },
  {
    num: '02',
    title: 'Detailed Estimation & Budgeting',
    description:
      'Transparent cost modeling, value engineering, and tender analysis to protect capital efficiency at every milestone.',
  },
  {
    num: '03',
    title: 'Coordinated Execution & Oversight',
    description:
      'Proactive problem-solving, trade coordination, and strict quality control across consultants, contractors, and stakeholders.',
  },
  {
    num: '04',
    title: 'Commissioning & Final Handover',
    description:
      'Meticulous deficiency resolution, documentation, and smooth turnkey handover built on accountability and lasting quality.',
  },
];

export default function HowItWorks({ onStartProject }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.rewired-row', {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="border-t border-[#EFEFEF] bg-[#F7F7F7] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Sticky Editorial Heading */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#888888]">
                Our Process
              </p>
              <h2 className="mt-3 text-[40px] font-semibold leading-[1.06] tracking-[-0.035em] text-[#111111] md:text-[54px]">
                Construction,
                <br />
                Rewired.
              </h2>
              <p className="mt-5 max-w-[390px] text-[16px] leading-[1.65] text-[#666666] md:text-[17px]">
                Every project is unique. We align vision, budget, and schedule with
                disciplined preconstruction and dependable execution.
              </p>
              <button
                type="button"
                onClick={onStartProject}
                className="btn-press mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#111111] px-7 py-3.5 text-[13px] font-medium text-white hover:bg-[#2a2a2a]"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Numbered Hairline Rows */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#E2E2E2] border-y border-[#E2E2E2]">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rewired-row grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:items-start"
                >
                  <span className="text-[15px] font-semibold tracking-[0.06em] text-[#999999] sm:col-span-2 sm:pt-1.5 md:text-[16px]">
                    {step.num}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="text-[25px] font-medium tracking-[-0.02em] text-[#111111] sm:text-[28px] md:text-[32px]">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-[560px] text-[15.5px] leading-[1.65] text-[#555555] md:text-[17px]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
