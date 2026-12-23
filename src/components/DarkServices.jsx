import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CORE_SERVICES = [
  {
    num: '1',
    title: 'Preconstruction',
    copy: 'Feasibility studies, site logistics, schedule planning, and early constructability reviews before tender.',
  },
  {
    num: '2',
    title: 'Project Management',
    copy: 'Single-point accountability coordinating consultants, municipalities, budgets, and milestone reporting.',
  },
  {
    num: '3',
    title: 'Construction Management',
    copy: 'On-site supervision, trade scheduling, safety compliance, and rigorous quality assurance through handover.',
  },
  {
    num: '4',
    title: 'Estimation',
    copy: 'Accurate quantity take-offs, value engineering, and cost control to eliminate surprises.',
  },
];

const SUPPORT_CARDS = [
  {
    title: 'Commercial Plazas & Retail',
    image: '/images/projects/kingston-1.jpg',
    actionLabel: 'View Kingston Project',
    target: 'featured-projects',
  },
  {
    title: 'Architectural Residences',
    image: '/images/how-it-works-house.jpg',
    actionLabel: 'Explore Portfolio',
    target: 'properties',
  },
  {
    title: 'Preconstruction & Estimation',
    image: '/images/projects/kingston-6.jpg',
    actionLabel: 'Request Estimate',
    modal: true,
  },
];

export default function DarkServices({ onOpenModal, onScrollTo }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.dark-service-row', {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });

        gsap.from('.support-photo-card', {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.support-cards-grid',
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
      id="services"
      ref={sectionRef}
      className="bg-[#111111] py-14 text-white md:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-[#888888]">
          How Damaru Projects Can Help You
        </p>

        {/* Giant Stacked Service Rows (findrealestate.com signature dark band) */}
        <div className="mt-10 divide-y divide-[#262626] border-y border-[#262626]">
          {CORE_SERVICES.map((srv) => (
            <div
              key={srv.num}
              className="dark-service-row grid grid-cols-1 items-center gap-6 py-8 md:grid-cols-12 md:py-10"
            >
              <div className="flex items-start gap-4 md:col-span-5">
                <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#444444] text-[12px] font-medium text-white">
                  {srv.num}
                </span>
                <p className="max-w-[360px] text-[15.5px] leading-[1.6] text-[#B5B5B5] md:text-[16.5px]">
                  {srv.copy}
                </p>
              </div>

              <div className="md:col-span-7 md:text-right">
                <h3 className="text-[30px] font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-[52px] lg:text-[72px]">
                  {srv.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-end">
          <button
            type="button"
            onClick={() =>
              onOpenModal({
                title: 'Get Started with Damaru Projects',
                subtitle:
                  'Tell us about your upcoming Preconstruction, Project Management, Construction Management, or Estimation needs.',
                ctaLabel: 'Request Proposal',
              })
            }
            className="btn-press inline-flex items-center gap-2.5 rounded-full border border-white/30 px-7 py-3.5 text-[13px] font-medium text-white hover:border-white hover:bg-white hover:text-[#111111]"
          >
            Get Started with Damaru Projects
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Support Beyond — 3 Edge-to-Edge Dark Photo Cards */}
        <div className="mt-20 md:mt-24">
          <h3 className="text-[28px] font-normal tracking-[-0.025em] text-white md:text-[36px]">
            Full-lifecycle delivery across every sector
          </h3>

          <div className="support-cards-grid mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {SUPPORT_CARDS.map((card) => (
              <div
                key={card.title}
                className="support-photo-card group relative aspect-[4/3] overflow-hidden bg-[#1D1D1D] sm:aspect-square"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="estate-card-img h-full w-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/20 to-black/75" />

                <div className="absolute inset-0 flex flex-col justify-between p-6">
                  <h4 className="max-w-[230px] text-[22px] font-medium leading-[1.2] tracking-[-0.02em] text-white">
                    {card.title}
                  </h4>

                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        if (card.modal) {
                          onOpenModal({
                            title: card.title,
                            subtitle:
                              'Detailed quantity take-offs, feasibility budgeting, and value engineering by Damaru Projects.',
                            ctaLabel: 'Request Estimate',
                          });
                        } else {
                          onScrollTo(card.target);
                        }
                      }}
                      className="btn-press inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-2.5 text-[12.5px] font-medium text-white backdrop-blur-md hover:bg-white hover:text-[#111111]"
                    >
                      {card.actionLabel}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
