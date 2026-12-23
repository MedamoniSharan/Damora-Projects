import { useState, useEffect, useRef, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ChevronDown,
  Plus,
  Trash2,
  Maximize2,
  Layers,
  BedDouble,
  Bath,
} from 'lucide-react';
import { PROPERTIES } from '../data/estateData';

gsap.registerPlugin(ScrollTrigger);

const TABS = ['Buy', 'Rent', 'New developments', 'Commercial properties'];

export default function PropertyExplorer({ onSelectProperty }) {
  const sectionRef = useRef(null);
  const cardsGridRef = useRef(null);

  const [activeTab, setActiveTab] = useState('Buy');
  const [country, setCountry] = useState('All countries');
  const [propType, setPropType] = useState('New property');
  const [priceRange, setPriceRange] = useState('$280,000–$500,000');
  const [sizeRange, setSizeRange] = useState('All sizes (m²)');
  const [showMore, setShowMore] = useState(false);
  const [minBeds, setMinBeds] = useState('Any');
  const [appliedFilterCount, setAppliedFilterCount] = useState(0);

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((p) => {
      if (country !== 'All countries' && p.country !== country) return false;
      if (priceRange === 'Under $300,000' && p.price >= 300000) return false;
      if (priceRange === '$300,000–$500,000' && (p.price < 300000 || p.price > 500000))
        return false;
      if (sizeRange === '150–300 m²' && (p.area < 150 || p.area > 300)) return false;
      if (sizeRange === '300+ m²' && p.area < 300) return false;
      if (minBeds === '4+ beds' && parseInt(p.beds, 10) < 4) return false;
      if (minBeds === '6+ beds' && parseInt(p.beds, 10) < 6) return false;
      if (activeTab === 'New developments' && p.category !== 'New developments' && p.area > 350)
        return false;
      return true;
    });
  }, [country, priceRange, sizeRange, minBeds, activeTab]);

  // Initial scroll reveal
  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.prop-header-anim', {
          y: 22,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power2.out',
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

  // Animate cards on filter apply
  useEffect(() => {
    if (!cardsGridRef.current) return;
    const cards = cardsGridRef.current.querySelectorAll('.property-card');
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform',
        }
      );
    }, cardsGridRef);

    return () => ctx.revert();
  }, [appliedFilterCount, activeTab, country, priceRange, sizeRange, minBeds]);

  const handleClear = () => {
    setCountry('All countries');
    setPropType('New property');
    setPriceRange('$280,000–$500,000');
    setSizeRange('All sizes (m²)');
    setMinBeds('Any');
    setActiveTab('Buy');
    setAppliedFilterCount((c) => c + 1);
  };

  return (
    <section
      id="properties"
      ref={sectionRef}
      className="bg-[#F7F7F7] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <h2 className="prop-header-anim text-[32px] font-normal leading-[1.12] tracking-[-0.03em] text-[#111111] md:text-[44px]">
            We help you find the
            <br />
            home that will be yours
          </h2>
          <p className="prop-header-anim max-w-[270px] text-[13px] leading-[1.55] text-[#7A7A7A]">
            Our projects are about harmony, style and care that everyone lives in what is
            really important to them.
          </p>
        </div>

        {/* Filter Tabs + Card */}
        <div className="prop-header-anim mt-10">
          <div className="flex flex-wrap items-end gap-1">
            {TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2.5 text-[12.5px] font-medium transition-colors ${
                    active
                      ? 'bg-white text-[#111111]'
                      : 'bg-[#EBEBEB] text-[#666666] hover:bg-[#E2E2E2] hover:text-[#111111]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] md:p-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {/* Country */}
              <div className="relative">
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full appearance-none border border-[#E6E6E6] bg-white px-3.5 py-2.5 pr-9 text-[12.5px] text-[#333333] outline-none transition-colors focus:border-[#111111]"
                >
                  <option>All countries</option>
                  <option>Canada</option>
                  <option>USA</option>
                  <option>Bahamas</option>
                  <option>Portugal</option>
                  <option>Mexico</option>
                  <option>Greece</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#777777]" />
              </div>

              {/* Property Type */}
              <div className="relative">
                <select
                  value={propType}
                  onChange={(e) => setPropType(e.target.value)}
                  className="w-full appearance-none border border-[#E6E6E6] bg-white px-3.5 py-2.5 pr-9 text-[12.5px] text-[#333333] outline-none transition-colors focus:border-[#111111]"
                >
                  <option>New property</option>
                  <option>Modern villa</option>
                  <option>Coastal estate</option>
                  <option>Penthouse</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#777777]" />
              </div>

              {/* Price */}
              <div className="relative">
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full appearance-none border border-[#E6E6E6] bg-white px-3.5 py-2.5 pr-9 text-[12.5px] text-[#333333] outline-none transition-colors focus:border-[#111111]"
                >
                  <option>$280,000–$500,000</option>
                  <option>Under $300,000</option>
                  <option>$300,000–$500,000</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#777777]" />
              </div>

              {/* Size */}
              <div className="relative">
                <select
                  value={sizeRange}
                  onChange={(e) => setSizeRange(e.target.value)}
                  className="w-full appearance-none border border-[#E6E6E6] bg-white px-3.5 py-2.5 pr-9 text-[12.5px] text-[#333333] outline-none transition-colors focus:border-[#111111]"
                >
                  <option>All sizes (m²)</option>
                  <option>150–300 m²</option>
                  <option>300+ m²</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#777777]" />
              </div>
            </div>

            {/* Expandable Extra Options */}
            {showMore && (
              <div className="mt-3 grid grid-cols-1 gap-3 border-t border-[#F0F0F0] pt-3 sm:grid-cols-3">
                <div className="relative">
                  <select
                    value={minBeds}
                    onChange={(e) => setMinBeds(e.target.value)}
                    className="w-full appearance-none border border-[#E6E6E6] bg-white px-3.5 py-2 pr-9 text-[12.5px] text-[#333333] outline-none focus:border-[#111111]"
                  >
                    <option value="Any">Bedrooms: Any</option>
                    <option value="4+ beds">4+ bedrooms</option>
                    <option value="6+ beds">6+ bedrooms</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#777777]" />
                </div>
                <div className="flex items-center gap-2 border border-[#E6E6E6] px-3.5 py-2 text-[12.5px] text-[#555555]">
                  <span>Oceanfront / Pool included</span>
                </div>
                <div className="flex items-center gap-2 border border-[#E6E6E6] px-3.5 py-2 text-[12.5px] text-[#555555]">
                  <span>3D Virtual Tour ready</span>
                </div>
              </div>
            )}

            {/* Filter Footer Controls */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowMore(!showMore)}
                className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#333333] transition-colors hover:text-[#111111]"
              >
                <Plus className={`h-3.5 w-3.5 transition-transform ${showMore ? 'rotate-45' : ''}`} />
                {showMore ? 'Fewer options' : 'More options'}
              </button>

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1.5 text-[12.5px] text-[#555555] transition-colors hover:text-[#111111]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Clear filters
                </button>
                <button
                  type="button"
                  onClick={() => setAppliedFilterCount((c) => c + 1)}
                  className="btn-press bg-[#111111] px-5 py-2.5 text-[12.5px] font-medium text-white hover:bg-[#2a2a2a]"
                >
                  Show properties
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* New Properties Grid */}
        <div className="mt-12">
          <div className="flex items-baseline justify-between">
            <h3 className="text-[22px] font-normal tracking-[-0.02em] text-[#111111]">
              New properties
            </h3>
            <span className="text-[12px] text-[#7A7A7A]">
              {filteredProperties.length}{' '}
              {filteredProperties.length === 1 ? 'listing' : 'listings'}
            </span>
          </div>

          {filteredProperties.length === 0 ? (
            <div className="mt-5 bg-white p-10 text-center">
              <p className="text-[15px] text-[#111111]">
                No properties match the current filter combination.
              </p>
              <button
                type="button"
                onClick={handleClear}
                className="btn-press mt-4 bg-[#111111] px-5 py-2 text-[12.5px] text-white"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div
              ref={cardsGridRef}
              className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredProperties.map((property) => (
                <article
                  key={property.id}
                  onClick={() => onSelectProperty(property)}
                  className="property-card group cursor-pointer bg-white p-3.5 transition-shadow duration-300 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)]"
                >
                  <div className="aspect-[1.08/1] w-full overflow-hidden bg-[#EFEFEF]">
                    <img
                      src={property.image}
                      alt={property.title}
                      loading="lazy"
                      className="estate-card-img h-full w-full object-cover"
                    />
                  </div>

                  <div className="mt-3.5">
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="text-[15px] font-medium tracking-[-0.01em] text-[#111111]">
                        {property.title}
                      </h4>
                      <span className="text-[15px] font-medium text-[#111111]">
                        {property.priceLabel}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11.5px] text-[#888888]">
                      {property.location}
                    </p>

                    <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border-t border-[#F3F3F3] pt-3 text-[11px] text-[#666666]">
                      <span className="flex items-center gap-1">
                        <Maximize2 className="h-3 w-3 text-[#999999]" />
                        {property.area} m²
                      </span>
                      <span className="flex items-center gap-1">
                        <Layers className="h-3 w-3 text-[#999999]" />
                        {property.floors}
                      </span>
                      <span className="flex items-center gap-1">
                        <BedDouble className="h-3 w-3 text-[#999999]" />
                        {property.beds}
                      </span>
                      <span className="flex items-center gap-1">
                        <Bath className="h-3 w-3 text-[#999999]" />
                        {property.baths}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
