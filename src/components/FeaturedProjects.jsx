import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Calendar, Building2 } from 'lucide-react';
import { FEATURED_COMMERCIAL_PROJECT } from '../data/estateData';

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedProjects({ onInquire }) {
  const [activeView, setActiveView] = useState(0);
  const sectionRef = useRef(null);
  const imgRef = useRef(null);

  const project = FEATURED_COMMERCIAL_PROJECT;
  const currentView = project.views[activeView];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.featured-proj-anim', {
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

  const handleViewChange = (idx) => {
    if (idx === activeView) return;
    setActiveView(idx);
    if (imgRef.current) {
      gsap.fromTo(
        imgRef.current,
        { opacity: 0.4, scale: 1.015 },
        { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' }
      );
    }
  };

  return (
    <section
      id="featured-projects"
      ref={sectionRef}
      className="bg-[#F7F7F7] pb-16 pt-2 md:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="featured-proj-anim text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#888888]">
              Featured Project
            </p>
            <h2 className="featured-proj-anim mt-2 text-[30px] font-normal leading-[1.12] tracking-[-0.03em] text-[#111111] md:text-[40px]">
              {project.title}
            </h2>
          </div>

          <div className="featured-proj-anim flex flex-wrap items-center gap-5 text-[12.5px] text-[#666666]">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#111111]" />
              {project.address}
            </span>
            <span className="flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5 text-[#111111]" />
              {project.architect}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#111111]" />
              {project.date}
            </span>
          </div>
        </div>

        {/* Main Showcase Card */}
        <div className="featured-proj-anim mt-8 bg-white p-4 md:p-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Large Perspective Render */}
            <div className="lg:col-span-8">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFEFEF]">
                <img
                  ref={imgRef}
                  src={currentView.image}
                  alt={`${project.title} - ${currentView.label}`}
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-3 left-3 bg-white/95 px-3 py-1.5 text-[11.5px] font-medium text-[#111111] shadow-sm backdrop-blur-xs">
                  {currentView.label} ({activeView + 1}/{project.views.length})
                </div>
              </div>

              {/* Thumbnail Strip */}
              <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                {project.views.map((view, idx) => {
                  const active = idx === activeView;
                  return (
                    <button
                      key={view.label}
                      type="button"
                      onClick={() => handleViewChange(idx)}
                      className={`group relative overflow-hidden border transition-all ${
                        active
                          ? 'border-[#111111] ring-1 ring-[#111111]'
                          : 'border-[#E6E6E6] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={view.image}
                        alt={view.label}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Project Details */}
            <div className="flex flex-col justify-between border-t border-[#F0F0F0] pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
              <div>
                <span className="inline-block bg-[#111111] px-2.5 py-1 text-[10.5px] font-medium text-white">
                  {project.status}
                </span>

                <h3 className="mt-4 text-[20px] font-normal tracking-[-0.02em] text-[#111111]">
                  3119 – 3123 Princess St.
                </h3>
                <p className="mt-0.5 text-[12.5px] text-[#7A7A7A]">
                  Kingston, Ontario • Commercial &amp; Offices
                </p>

                <p className="mt-4 text-[13px] leading-[1.65] text-[#555555]">
                  {project.description}
                </p>

                <div className="mt-6">
                  <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#9A9A9A]">
                    Scope of Services
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.services.map((srv) => (
                      <span
                        key={srv}
                        className="border border-[#E5E5E5] bg-[#FAFAFA] px-2.5 py-1 text-[11.5px] text-[#333333]"
                      >
                        {srv}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-[#F2F2F2] pt-5">
                <button
                  type="button"
                  onClick={() => onInquire(project)}
                  className="btn-press w-full bg-[#111111] py-3 text-[12.5px] font-medium text-white hover:bg-[#2a2a2a]"
                >
                  Request project brief
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
