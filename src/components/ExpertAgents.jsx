import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { AGENTS } from '../data/estateData';

gsap.registerPlugin(ScrollTrigger);

export default function ExpertAgents({ onContactAgent }) {
  const sectionRef = useRef(null);
  const [revealedPhone, setRevealedPhone] = useState(null);
  const [offset, setOffset] = useState(0);

  const orderedAgents = [
    ...AGENTS.slice(offset),
    ...AGENTS.slice(0, offset),
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.agent-card', {
          y: 26,
          opacity: 0,
          duration: 0.7,
          stagger: 0.09,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleCopyPhone = (agent) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(agent.phone).catch(() => {});
    }
    setRevealedPhone(agent.id);
    setTimeout(() => setRevealedPhone(null), 2200);
  };

  return (
    <section
      id="agents"
      ref={sectionRef}
      className="bg-[#F7F7F7] pb-16 pt-2 md:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Header + Arrows */}
        <div className="flex items-center justify-between">
          <h2 className="text-[24px] font-normal tracking-[-0.02em] text-[#111111]">
            Expert agents
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOffset((o) => (o - 1 + AGENTS.length) % AGENTS.length)}
              className="btn-press flex h-8 w-8 items-center justify-center border border-[#E0E0E0] bg-white text-[#333333] hover:border-[#111111] hover:text-[#111111]"
              aria-label="Previous agent"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setOffset((o) => (o + 1) % AGENTS.length)}
              className="btn-press flex h-8 w-8 items-center justify-center border border-[#E0E0E0] bg-white text-[#333333] hover:border-[#111111] hover:text-[#111111]"
              aria-label="Next agent"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 4-Column Agent Cards */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {orderedAgents.map((agent) => {
            const isCopied = revealedPhone === agent.id;
            return (
              <article
                key={agent.id}
                className="agent-card group bg-white transition-shadow duration-300 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)]"
              >
                {/* Portrait with cropped HORIZON ESTATE watermark from video still */}
                <div className="aspect-[1.08/1] w-full overflow-hidden bg-[#EFEFEF]">
                  <img
                    src={agent.image}
                    alt={agent.name}
                    loading="lazy"
                    className="estate-card-img h-full w-full object-cover object-top"
                  />
                </div>

                {/* Details */}
                <div className="p-4">
                  <h3 className="text-[15.5px] font-medium text-[#111111]">
                    {agent.name}
                  </h3>
                  <p className="mt-0.5 text-[11.5px] text-[#888888]">{agent.role}</p>

                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-[16px] font-medium text-[#111111]">
                      {agent.rating}
                    </span>
                    <span className="text-[11px] text-[#888888]">
                      /{agent.reviews}
                    </span>
                  </div>

                  {/* Contact Action Row */}
                  <div className="mt-3.5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopyPhone(agent)}
                      className="btn-press flex flex-1 items-center justify-center gap-1.5 bg-[#111111] px-3 py-2 text-[11.5px] font-medium text-white hover:bg-[#2a2a2a]"
                      title={`Click to copy ${agent.phone}`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>{agent.phone}</span>
                        </>
                      ) : (
                        <span>{agent.phoneShort}</span>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onContactAgent(agent)}
                      className="btn-press flex h-[34px] w-[34px] items-center justify-center border border-[#E2E2E2] bg-white text-[13px] text-[#333333] hover:border-[#111111] hover:text-[#111111]"
                      aria-label={`Email ${agent.name}`}
                    >
                      @
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
