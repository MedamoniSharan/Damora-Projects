import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PropertyExplorer from './components/PropertyExplorer';
import HowItWorks from './components/HowItWorks';
import ExpertAgents from './components/ExpertAgents';
import InvestmentFacilities from './components/InvestmentFacilities';
import InvestmentOffers from './components/InvestmentOffers';
import SmartSelectionCTA from './components/SmartSelectionCTA';
import FeaturedProjects from './components/FeaturedProjects';
import AboutUs from './components/AboutUs';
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
          onBookCall={() =>
            setModal({
              title: 'Book a private call',
              subtitle:
                'Speak directly with a Damaru Projects senior advisor about upcoming off-market listings and tailored acquisitions.',
              ctaLabel: 'Schedule call',
            })
          }
        />

        <PropertyExplorer
          onSelectProperty={(property) => setModal({ property })}
        />

        <FeaturedProjects
          onInquire={(project) =>
            setModal({
              title: project.title,
              subtitle: `${project.address} • ${project.architect} • ${project.date}`,
              ctaLabel: 'Request project brief',
            })
          }
        />

        <HowItWorks
          onGetConsultation={() =>
            setModal({
              title: 'Get expert consultation',
              subtitle:
                'Receive a curated dossier with 3D virtual tours, architectural floorplans, and legal guidance.',
              ctaLabel: 'Request consultation',
            })
          }
        />

        <ExpertAgents
          onContactAgent={(agent) =>
            setModal({
              title: `Contact ${agent.name}`,
              subtitle: `${agent.role} • ${agent.email} • ${agent.phone}`,
              ctaLabel: `Send message to ${agent.name.split(' ')[0]}`,
            })
          }
        />

        <InvestmentFacilities />

        <InvestmentOffers
          onBookOffer={(offer) =>
            setModal({
              title: `Reserve ${offer.title}`,
              subtitle: `${offer.location} • Minimum ${offer.investLabel}: ${offer.investAmount} • Projected IRR: ${offer.irr}`,
              ctaLabel: 'Confirm reservation inquiry',
            })
          }
        />

        <AboutUs
          onGetConsultation={() =>
            setModal({
              title: 'Schedule a consultation',
              subtitle:
                'Connect with Damaru Projects for Preconstruction, Project Management, Construction Management, or Estimation.',
              ctaLabel: 'Request consultation',
            })
          }
        />

        <SmartSelectionCTA
          onExplore={() => handleScrollTo('properties')}
          onGetConsultation={() =>
            setModal({
              title: 'Get consultation',
              subtitle:
                'Tell us what matters most in your next residence or investment asset.',
              ctaLabel: 'Request consultation',
            })
          }
        />
      </main>

      <Footer />

      <ActionModal modal={modal} onClose={() => setModal(null)} />
    </div>
  );
}
