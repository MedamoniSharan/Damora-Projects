import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WORKFLOW_STEPS } from '../data/estateData';

gsap.registerPlugin(ScrollTrigger);

export default function HowItWorks({ onGetConsultation }) {
  const [activeIndex, setActiveIndex] = useState(1); // "Property selection" default active
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const floorplanRef = useRef(null);

  const activeStep = WORKFLOW_STEPS[activeIndex];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hiw-anim', {
          y: 24,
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

        // Gentle floating scrub on the architectural floorplan inset
        gsap.to(floorplanRef.current, {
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

  const handleStepChange = (idx) => {
    if (idx === activeIndex) return;
    setActiveIndex(idx);
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }
      );
    }
  };

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="bg-[#F7F7F7] pb-16 pt-4 md:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <h2 className="hiw-anim text-[32px] font-normal leading-[1.12] tracking-[-0.03em] text-[#111111] md:text-[44px]">
            See what we offer
            <br />
            and how it works
          </h2>
          <p className="hiw-anim max-w-[275px] text-[13px] leading-[1.55] text-[#7A7A7A]">
            Virtual tours, curated listings, and expert guidance — everything you need to
            explore and buy with confidence.
          </p>
        </div>

        {/* Split Feature Panel */}
        <div className="hiw-anim mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left White Card */}
          <div className="flex flex-col justify-between bg-white p-7 md:p-9 lg:col-span-5">
            <div ref={contentRef}>
              <h3 className="whitespace-pre-line text-[26px] font-normal leading-[1.18] tracking-[-0.02em] text-[#111111] md:text-[30px]">
                {activeStep.title}
              </h3>
              <p className="mt-4 max-w-[300px] text-[13px] leading-[1.55] text-[#666666]">
                {activeStep.description}
              </p>

              <button
                type="button"
                onClick={onGetConsultation}
                className="btn-press mt-6 border border-[#DCDCDC] bg-white px-5 py-2.5 text-[12.5px] font-medium text-[#111111] hover:border-[#111111] hover:bg-[#111111] hover:text-white"
              >
                Get consultation
              </button>
            </div>

            {/* Interactive Step List */}
            <div className="mt-14 space-y-2.5 border-t border-[#F4F4F4] pt-6">
              {WORKFLOW_STEPS.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => handleStepChange(idx)}
                    className={`block w-full text-left text-[13px] transition-all duration-200 ${
                      isActive
                        ? 'font-medium text-[#111111] translate-x-1'
                        : 'font-normal text-[#A8A8A8] hover:text-[#555555]'
                    }`}
                  >
                    {step.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Architectural Showcase + Floorplan Inset */}
          <div className="relative overflow-hidden bg-[#EAEAEA] lg:col-span-7">
            <img
              src="/images/how-it-works-house.jpg"
              alt="Modern white architectural home exterior"
              className="h-full min-h-[360px] w-full object-cover md:min-h-[480px]"
            />

            {/* Architectural Floorplan Inset */}
            <div
              ref={floorplanRef}
              className="absolute bottom-5 right-5 w-[170px] border border-[#E8E8E8] bg-white p-2 shadow-xl sm:w-[220px] md:bottom-7 md:right-7"
            >
              <img
                src="/images/floorplan.png"
                alt="Architectural floorplan blueprint"
                className="w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
