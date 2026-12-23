import { ArrowRight } from 'lucide-react';

export default function SmartSelectionCTA({ onGetConsultation }) {
  return (
    <section className="relative flex min-h-[460px] items-center justify-center overflow-hidden bg-[#111111] px-6 py-24 text-center text-white">
      <img
        src="/images/cta-couple.jpg"
        alt="Damaru Projects client delivery"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 mx-auto max-w-[720px]">
        <h2 className="text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[48px] md:text-[56px]">
          Build With Damaru Projects.
          <br />
          We&apos;ll Help You Get There.
        </h2>
        <p className="mx-auto mt-4 max-w-[480px] text-[14.5px] leading-[1.6] text-white/80">
          Precision in Planning. Excellence in Delivery.
        </p>

        <button
          type="button"
          onClick={onGetConsultation}
          className="btn-press mt-8 inline-flex items-center gap-2.5 rounded-full border border-white/35 bg-white/15 px-7 py-3.5 text-[13.5px] font-medium text-white backdrop-blur-md hover:bg-white hover:text-[#111111]"
        >
          Let&apos;s Get Started
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
