import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export default function ScrollReveal({ pageKey }) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const hero = document.querySelector('.hero, .hero-modern, .about-hero, .contact-hero');
      if (hero) gsap.fromTo(hero.querySelectorAll('h1, h2, p, .eyebrow, .btn, img'),
        { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, stagger: 0.09, ease: 'power3.out', clearProps: 'all' });
      gsap.utils.toArray('section:not(.hero):not(.hero-modern), .rb-reveal, .practice-card, .value-card, .service-card').forEach((el) => {
        gsap.fromTo(el, { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
      });
    });
    return () => ctx.revert();
  }, [pageKey]);
  return null;
}
