import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download, Maximize2, Layers, BedDouble, Bath, Check } from 'lucide-react';
import { INVESTMENT_OFFERS } from '../data/estateData';

gsap.registerPlugin(ScrollTrigger);

export default function InvestmentOffers({ onBookOffer }) {
  const sectionRef = useRef(null);
  const [downloadedId, setDownloadedId] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.offer-row', {
          y: 26,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power2.out',
          clearProps: 'transform',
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

  const handleDownload = (id) => {
    setDownloadedId(id);
    setTimeout(() => setDownloadedId(null), 2000);
  };

  return (
    <section
      id="offers"
      ref={sectionRef}
      className="bg-[#F7F7F7] pb-16 pt-2 md:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <h2 className="text-[24px] font-normal tracking-[-0.02em] text-[#111111]">
          Offers for investments
        </h2>

        <div className="mt-6 space-y-5">
          {INVESTMENT_OFFERS.map((offer) => {
            const isDownloaded = downloadedId === offer.id;
            return (
              <article
                key={offer.id}
                className="offer-row group grid grid-cols-1 gap-6 bg-white p-4 transition-shadow duration-300 hover:shadow-[0_12px_30px_rgba(0,0,0,0.05)] md:grid-cols-12 md:p-5"
              >
                {/* Left Image */}
                <div className="aspect-[1.45/1] overflow-hidden bg-[#EFEFEF] md:col-span-4">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    loading="lazy"
                    className="estate-card-img h-full w-full object-cover"
                  />
                </div>

                {/* Middle Info */}
                <div className="flex flex-col justify-between py-1 md:col-span-5">
                  <div>
                    <h3 className="text-[19px] font-normal tracking-[-0.015em] text-[#111111]">
                      {offer.title}
                    </h3>
                    <p className="mt-0.5 text-[11.5px] text-[#888888]">
                      {offer.location}
                    </p>

                    <div className="mt-3.5 flex flex-wrap items-center gap-4 text-[11px] text-[#666666]">
                      <span className="flex items-center gap-1">
                        <Maximize2 className="h-3 w-3 text-[#999999]" />
                        {offer.area}
                      </span>
                      <span className="flex items-center gap-1">
                        <Layers className="h-3 w-3 text-[#999999]" />
                        {offer.floors}
                      </span>
                      <span className="flex items-center gap-1">
                        <BedDouble className="h-3 w-3 text-[#999999]" />
                        {offer.beds}
                      </span>
                      <span className="flex items-center gap-1">
                        <Bath className="h-3 w-3 text-[#999999]" />
                        {offer.baths}
                      </span>
                    </div>

                    <p className="mt-3.5 max-w-[390px] text-[12.5px] leading-[1.55] text-[#666666]">
                      {offer.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onBookOffer(offer)}
                      className="btn-press bg-[#111111] px-5 py-2.5 text-[12.5px] font-medium text-white hover:bg-[#2a2a2a]"
                    >
                      Book now
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownload(offer.id)}
                      className="btn-press inline-flex items-center gap-2 border border-[#DCDCDC] bg-white px-4 py-2.5 text-[12.5px] font-medium text-[#111111] hover:border-[#111111]"
                    >
                      {isDownloaded ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Brochure ready
                        </>
                      ) : (
                        <>
                          Download brochure
                          <Download className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Right Financial Column */}
                <div className="flex flex-row justify-between border-t border-[#F2F2F2] pt-4 md:col-span-3 md:flex-col md:justify-center md:gap-4 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                  <div>
                    <p className="text-[22px] font-normal tracking-[-0.02em] text-[#111111]">
                      {offer.investAmount}
                    </p>
                    <p className="text-[11px] text-[#999999]">{offer.investLabel}</p>
                  </div>

                  <div>
                    <p className="text-[20px] font-normal tracking-[-0.02em] text-[#111111]">
                      {offer.irr}
                    </p>
                    <p className="text-[11px] text-[#999999]">IRR</p>
                  </div>

                  <div>
                    <p className="text-[22px] font-normal tracking-[-0.02em] text-[#111111]">
                      {offer.returnAmount}
                    </p>
                    <p className="text-[11px] text-[#999999]">Return</p>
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
