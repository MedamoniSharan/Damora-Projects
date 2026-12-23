import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  'Preconstruction',
  'Project Management',
  'Construction Management',
  'Estimation',
];

export default function AboutUs({ onGetConsultation }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.about-anim', {
          y: 22,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about-us"
      ref={sectionRef}
      className="bg-[#F7F7F7] pb-16 pt-2 md:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="bg-white p-8 md:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Column: Heading, Tagline & Services */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="about-anim text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#888888]">
                  About Us
                </p>
                <h2 className="about-anim mt-3 text-[30px] font-normal leading-[1.15] tracking-[-0.03em] text-[#111111] md:text-[38px]">
                  Precision in Planning.
                  <br />
                  Excellence in Delivery.
                </h2>

                <div className="about-anim mt-6 flex flex-wrap gap-2">
                  {PILLARS.map((pillar) => (
                    <span
                      key={pillar}
                      className="border border-[#E6E6E6] bg-[#FAFAFA] px-3 py-1.5 text-[11.5px] font-medium text-[#333333]"
                    >
                      {pillar}
                    </span>
                  ))}
                </div>
              </div>

              <div className="about-anim mt-8 border-t border-[#F0F0F0] pt-6">
                <p className="text-[12.5px] text-[#7A7A7A]">
                  21 Meadowdale Road, Vaughan • Mon – Fri: 08:00 AM – 05:00 PM
                </p>
                <button
                  type="button"
                  onClick={onGetConsultation}
                  className="btn-press mt-4 bg-[#111111] px-5 py-2.5 text-[12.5px] font-medium text-white hover:bg-[#2a2a2a]"
                >
                  Schedule a consultation
                </button>
              </div>
            </div>

            {/* Right Column: Editorial Copy */}
            <div className="space-y-4 text-[13.5px] leading-[1.7] text-[#555555] lg:col-span-7">
              <p className="about-anim text-[15px] font-normal text-[#111111]">
                Damaru Projects is a professional project management and construction
                management firm dedicated to delivering comprehensive, efficient and
                quality-driven solutions throughout the entire project lifecycle.
              </p>
              <p className="about-anim">
                From initial planning and pre-construction through project execution,
                completion and final handover, we provide strategic oversight, meticulous
                planning and effective coordination to ensure every project is managed
                with precision, accountability and professionalism.
              </p>
              <p className="about-anim">
                Our approach is built on attention to detail, proactive problem-solving,
                cost efficiency, schedule management and an unwavering commitment to
                quality. We work collaboratively with clients, consultants, contractors
                and other stakeholders to streamline project delivery, mitigate risks
                and achieve project objectives.
              </p>
              <p className="about-anim">
                At Damaru Projects, we understand that every project is unique. We are
                committed to providing tailored solutions that align with our
                clients&apos; vision, budget and timelines while maintaining high
                standards of integrity, transparency and professional excellence.
              </p>
              <p className="about-anim font-medium text-[#111111]">
                Our objective is simple: to transform our clients&apos; vision into
                successful projects through efficient management, dependable execution
                and exceptional quality.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
