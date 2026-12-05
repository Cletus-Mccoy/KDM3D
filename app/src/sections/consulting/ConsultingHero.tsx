import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../../lib/motion';
import { ArrowDown, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ConsultingHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const overlay = overlayRef.current;
    const content = contentRef.current;
    if (!section || !bg || !overlay || !content || prefersReducedMotion()) return;

    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    scrollTl.fromTo(bg, { scale: 1.15 }, { scale: 1, ease: 'none' });
    scrollTl.to(overlay, { opacity: 0.6, ease: 'none' }, 0);
    scrollTl.to(content, { y: -80, opacity: 0.3, ease: 'none' }, 0);

    return () => {
      scrollTl.kill();
    };
  }, []);

  const handleScrollDown = () => {
    const el = document.querySelector('#over-mij');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} id="home" className="hero-section">
      <div ref={bgRef} className="hero-abstract-bg" aria-hidden="true" />
      <div ref={overlayRef} className="hero-overlay" style={{ opacity: 0.3 }} />

      <div ref={contentRef} className="hero-content">
        <div className="overflow-hidden mb-2">
          <h1 className="hero-title hero-title-line">ENGINEERING CONSULTING</h1>
        </div>
        <div className="overflow-hidden">
          <p className="hero-tagline hero-title-line">
            Onafhankelijk technisch advies, van concept tot productie
          </p>
        </div>
        <p className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-white/85">
          Procesverbetering, automatisering en prototyping voor productieomgevingen —
          door Kasper Daems, vanuit Rotselaar, in heel Vlaanderen.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="hero-cta"
          >
            <Quote size={16} />
            Plan een intake
          </a>
          <a
            href="#portfolio"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-white/30 text-white font-mono text-sm tracking-wider uppercase hover:bg-white/10 transition-all duration-300"
          >
            Bekijk werk
          </a>
        </div>
      </div>

      <button
        onClick={handleScrollDown}
        className="scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors"
        aria-label="Scroll down"
      >
        <span className="font-mono text-[0.625rem] tracking-widest uppercase">Scroll</span>
        <ArrowDown size={18} />
      </button>
    </section>
  );
}
