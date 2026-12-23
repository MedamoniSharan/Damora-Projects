import { useState } from 'react';
import { X, CheckCircle2, MapPin, Maximize2, Layers, BedDouble, Bath } from 'lucide-react';

export default function ActionModal({ modal, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  if (!modal) return null;

  const isProperty = Boolean(modal.property);
  const gallery = isProperty && modal.property.gallery?.length
    ? modal.property.gallery
    : isProperty
    ? [modal.property.image]
    : [];
  const currentImg = gallery[activePhotoIdx] || gallery[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      setNote('');
      onClose();
    }, 1500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[540px] border border-[#E6E6E6] bg-white p-6 shadow-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center border border-[#E5E5E5] text-[#555555] transition-colors hover:border-[#111111] hover:text-[#111111]"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        {isProperty && (
          <div className="mb-5">
            <div className="mb-3 aspect-[16/10] w-full overflow-hidden bg-[#F5F5F5]">
              <img
                src={currentImg}
                alt={modal.property.title}
                className="h-full w-full object-cover"
              />
            </div>
            {gallery.length > 1 && (
              <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
                {gallery.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActivePhotoIdx(idx)}
                    className={`h-11 w-16 shrink-0 overflow-hidden border transition-all ${
                      idx === activePhotoIdx
                        ? 'border-[#111111] opacity-100'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-[22px] font-medium tracking-tight text-[#111111]">
                {modal.property.title}
              </h3>
              <span className="text-[20px] font-medium text-[#111111]">
                {modal.property.priceLabel}
              </span>
            </div>
            <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-[#7A7A7A]">
              <MapPin className="h-3.5 w-3.5" />
              {modal.property.location}
            </p>
            <div className="mt-3 flex flex-wrap gap-4 border-y border-[#EFEFEF] py-2.5 text-[12px] text-[#555555]">
              <span className="flex items-center gap-1.5">
                <Maximize2 className="h-3.5 w-3.5 text-[#888888]" />
                {modal.property.area} m²
              </span>
              <span className="flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-[#888888]" />
                {modal.property.floors}
              </span>
              <span className="flex items-center gap-1.5">
                <BedDouble className="h-3.5 w-3.5 text-[#888888]" />
                {modal.property.beds}
              </span>
              <span className="flex items-center gap-1.5">
                <Bath className="h-3.5 w-3.5 text-[#888888]" />
                {modal.property.baths}
              </span>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-[#666666]">
              {modal.property.description}
            </p>
          </div>
        )}

        {!isProperty && (
          <div className="mb-5 pr-8">
            <h3 className="text-[24px] font-normal tracking-tight text-[#111111]">
              {modal.title}
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#777777]">
              {modal.subtitle}
            </p>
          </div>
        )}

        {submitted ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <CheckCircle2 className="h-10 w-10 text-[#111111]" />
            <p className="mt-3 text-[15px] font-medium text-[#111111]">
              Request received
            </p>
            <p className="mt-1 text-[13px] text-[#777777]">
              A Damaru Projects advisor will reach out within 2 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="w-full border border-[#E2E2E2] px-3.5 py-2.5 text-[13px] text-[#111111] outline-none transition-colors focus:border-[#111111]"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="w-full border border-[#E2E2E2] px-3.5 py-2.5 text-[13px] text-[#111111] outline-none transition-colors focus:border-[#111111]"
              />
            </div>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={
                isProperty
                  ? `Interested in scheduling a private viewing for ${modal.property.title}...`
                  : 'Preferred location, timeline, or budget...'
              }
              className="w-full border border-[#E2E2E2] px-3.5 py-2.5 text-[13px] text-[#111111] outline-none transition-colors focus:border-[#111111]"
            />
            <button
              type="submit"
              className="btn-press w-full bg-[#111111] py-3 text-[13px] font-medium text-white hover:bg-[#2a2a2a]"
            >
              {modal.ctaLabel || 'Request private viewing'}
            </button>
            <p className="pt-2 text-center text-[11.5px] text-[#888888]">
              +1 519 991 6897 • info@damaruprojects.ca • Mon – Fri: 08:00 AM – 05:00 PM
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
