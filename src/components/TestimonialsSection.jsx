import { useState } from 'react';

const TESTIMONIALS = [
  {
    id: 1,
    quote:
      'Damora Projects brought extraordinary clarity to our commercial plaza preconstruction. Their estimation accuracy and schedule discipline kept every consultant and trade aligned from day one.',
    author: 'R. PATEL • KINGSTON COMMERCIAL GROUP',
    image: '/images/agent-carlos.jpg',
  },
  {
    id: 2,
    quote:
      'From feasibility budgeting through final handover, their proactive problem-solving saved weeks on our critical path without ever compromising architectural quality.',
    author: 'S. MERCER • VAUGHAN DEVELOPMENTS',
    image: '/images/agent-avi.jpg',
  },
  {
    id: 3,
    quote:
      'Transparent cost reporting, accountable site supervision, and seamless coordination across all stakeholders. Damora Projects delivers exactly what they promise.',
    author: 'M. CHEN • ONTARIO RETAIL PARTNERS',
    image: '/images/agent-marcus.jpg',
  },
  {
    id: 4,
    quote:
      'Their attention to detail during preconstruction and tender review gave our investment team complete confidence before breaking ground.',
    author: 'O. BARNES • HORIZON CAPITAL',
    image: '/images/agent-olivia.jpg',
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const current = TESTIMONIALS[active];

  return (
    <section className="bg-[#F5F5F5] py-14 md:py-28">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#888888]">
          Don&apos;t Take Our Word For It
        </p>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Portrait Left */}
          <div className="lg:col-span-4">
            <div className="aspect-[4/4.2] w-full max-w-[340px] overflow-hidden bg-[#EAEAEA]">
              <img
                src={current.image}
                alt={current.author}
                className="h-full w-full object-cover object-top transition-opacity duration-300"
              />
            </div>
          </div>

          {/* Editorial Serif Quote + Numbered Pagination Right */}
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-[12px] font-medium transition-colors ${
                    idx === active
                      ? 'bg-[#111111] text-white'
                      : 'border border-[#D8D8D8] bg-white text-[#666666] hover:border-[#111111] hover:text-[#111111]'
                  }`}
                >
                  {item.id}
                </button>
              ))}
            </div>

            <blockquote className="font-editorial-serif mt-6 text-[22px] leading-[1.38] text-[#111111] sm:mt-8 sm:text-[32px] md:text-[36px]">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#444444]">
                {current.author}
              </span>
              <span className="text-[13px] tracking-widest text-[#111111]">
                ★★★★★
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
