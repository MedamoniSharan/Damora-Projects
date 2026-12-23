import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import HowItWorks from './components/HowItWorks';
import DarkServices from './components/DarkServices';
import FeaturedProjects from './components/FeaturedProjects';
import PropertyExplorer from './components/PropertyExplorer';
import TestimonialsSection from './components/TestimonialsSection';
import SmartSelectionCTA from './components/SmartSelectionCTA';
import Footer from './components/Footer';
import ActionModal from './components/ActionModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [modal, setModal] = useState(null);
  const [lenisInstance, setLenisInstance] = useState(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    setLenisInstance(lenis);
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisInstance) {
      lenisInstance.scrollTo(el, { offset: -68 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <Navbar onOpenModal={setModal} onScrollTo={handleScrollTo} />

      <main>
        <Hero
          onExplore={() => handleScrollTo('featured-projects')}
          onBookCall={() =>
            setModal({
              title: 'Schedule a Consultation',
              subtitle:
                'Speak directly with Damora Projects regarding Preconstruction, Project Management, Construction Management, or Estimation.',
              ctaLabel: 'Request Consultation',
            })
          }
        />

        <AboutUs />

        <HowItWorks
          onStartProject={() =>
            setModal({
              title: 'Start Your Project',
              subtitle:
                '21 Meadowdale Road, Vaughan • +1 519 991 6897 • info@damaruprojects.ca',
              ctaLabel: 'Request Consultation',
            })
          }
        />

        <DarkServices onOpenModal={setModal} onScrollTo={handleScrollTo} />

        <FeaturedProjects
          onInquire={(project) =>
            setModal({
              title: project.title,
              subtitle: `${project.address} • ${project.architect} • ${project.date}`,
              ctaLabel: 'Request Project Brief',
            })
          }
        />

        <PropertyExplorer
          onSelectProperty={(property) => setModal({ property })}
        />

        <TestimonialsSection />

        <SmartSelectionCTA
          onGetConsultation={() =>
            setModal({
              title: 'Build With Damora Projects',
              subtitle:
                'Tell us about your project vision, timeline, and budget.',
              ctaLabel: 'Request Consultation',
            })
          }
        />
      </main>

      <Footer onScrollTo={handleScrollTo} />

      <ActionModal modal={modal} onClose={() => setModal(null)} />
    </div>
  );
}
