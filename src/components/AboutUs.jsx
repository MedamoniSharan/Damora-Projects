import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STATEMENT =
  'Damaru Projects is a professional project management and construction management firm dedicated to delivering comprehensive, efficient and quality-driven solutions throughout the entire project lifecycle.';

const GALLERY_STRIPS = [
  { src: '/images/projects/kingston-1.jpg', alt: 'Princess St. Kingston Commercial Plaza' },
  { src: '/images/how-it-works-house.jpg', alt: 'Modern Architectural Residence' },
  { src: '/images/prop-island-retreat.jpg', alt: 'Waterfront Luxury Development' },
  { src: '/images/projects/kingston-5.jpg', alt: 'Aerial Commercial Site Planning' },
];

export default function AboutUs() {
  const sectionRef = useRef(null);
  const wordsWrapRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Scroll-linked word-by-word illumination (findrealestate.com signature)
        const words = wordsWrapRef.current.querySelectorAll('.reveal-word');
        gsap.fromTo(
          words,
          { color: '#D4D4D4' },
          {
            color: '#111111',
            stagger: 0.04,
            ease: 'none',
            scrollTrigger: {
              trigger: wordsWrapRef.current,
              start: 'top 80%',
              end: 'bottom 45%',
              scrub: true,
            },
          }
        );

        gsap.from('.about-strip-card', {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.about-strip-grid',
            start: 'top 82%',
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
      className="border-t border-[#EFEFEF] bg-white py-14 md:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        {/* Top Asymmetric Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#888888]">
              Why Damaru Projects
            </p>
            <p className="mt-4 max-w-[260px] text-[13px] leading-[1.6] text-[#7A7A7A]">
              21 Meadowdale Road, Vaughan
              <br />
              Mon – Fri: 08:00 AM – 05:00 PM
            </p>
          </div>

          <div className="lg:col-span-8">
            <p
              ref={wordsWrapRef}
              className="text-[23px] font-normal leading-[1.28] tracking-[-0.025em] sm:text-[34px] md:text-[42px]"
            >
              {STATEMENT.split(' ').map((word, idx) => (
                <span key={idx} className="reveal-word inline-block mr-[0.26em]">
                  {word}
                </span>
              ))}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#EFEFEF] pt-8 text-[15.5px] leading-[1.7] text-[#555555] md:grid-cols-2 md:text-[16.5px]">
              <p>
                From initial planning and pre-construction through project execution,
                completion and final handover, we provide strategic oversight, meticulous
                planning and effective coordination to ensure every project is managed
                with precision, accountability and professionalism.
              </p>
              <p>
                Our approach is built on attention to detail, proactive problem-solving,
                cost efficiency, schedule management and an unwavering commitment to
                quality. We work collaboratively with clients, consultants, contractors
                and other stakeholders to streamline project delivery, mitigate risks
                and achieve project objectives.
              </p>
              <p>
                At Damaru Projects, we understand that every project is unique. We are
                committed to providing tailored solutions that align with our
                clients&apos; vision, budget and timelines while maintaining high
                standards of integrity, transparency and professional excellence.
              </p>
              <p className="font-medium text-[#111111]">
                Our objective is simple: to transform our clients&apos; vision into
                successful projects through efficient management, dependable execution
                and exceptional quality.
              </p>
            </div>
          </div>
        </div>

        {/* 4-Card Architectural Strip (Chevron / Editorial style) */}
        <div className="about-strip-grid mt-16 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {GALLERY_STRIPS.map((item) => (
            <div
              key={item.src}
              className="about-strip-card group aspect-[4/5] overflow-hidden bg-[#F3F3F3]"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="estate-card-img h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Closing Tagline */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 md:mt-16">
          <div className="lg:col-span-4" />
          <div className="lg:col-span-8">
            <p className="text-[24px] font-medium leading-[1.3] tracking-[-0.02em] text-[#111111] md:text-[30px]">
              Precision in Planning. Excellence in Delivery.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
