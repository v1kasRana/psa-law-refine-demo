import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLocation } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function GlobalMotion({ children }) {
  const scope = useRef(null);
  const { pathname } = useLocation();

  useGSAP(() => {
    const root = scope.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia(root);
    const desktopCleanups = [];
    const pointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    let pointerFrame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const onPointerMove = (event) => {
      if (event.pointerType === "touch") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (pointerFrame) return;

      pointerFrame = window.requestAnimationFrame(() => {
        pointerFrame = 0;
        root.style.setProperty("--cursor-x", `${pointerX}px`);
        root.style.setProperty("--cursor-y", `${pointerY}px`);
        root.classList.add("has-cursor-position");
      });
    };

    if (pointerQuery.matches) {
      root.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    let scrollHoverObserver;
    const scrollHoverCards = [];
    if (
      window.matchMedia("(hover: none), (pointer: coarse)").matches &&
      "IntersectionObserver" in window
    ) {
      scrollHoverCards.push(
        ...root.querySelectorAll(
          "h1, h2, h3, h4, p, strong, .stat strong, .process-card, .process-card span, .team-number, .pa-num, .practice-card, .dist-card, .office, .psa-people-card, .psa-team-card, .partner-card, .case-highlight-box, .testimonial-card, .office-card, .contact-info-item"
        )
      );
      scrollHoverObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach(({ target, isIntersecting }) => {
            target.classList.toggle("is-scroll-active", isIntersecting);
          });
        },
        { threshold: 0.55, rootMargin: "-10% 0px -10% 0px" }
      );
      scrollHoverCards.forEach((card) => scrollHoverObserver.observe(card));
    }

    // Lightweight entrance and reveal animations are available on all devices.
    const hero = root.querySelector(".hero, .legal-hero");
    if (hero) {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro.fromTo(
        hero.querySelectorAll(
          "h1, h2, p, .eyebrow, .contact-label, .hero-copy, .contact-description, .hero-actions, .contact-trust, .hero-content > *"
        ),
        { y: 24, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.75, stagger: 0.09, clearProps: "all" }
      );
    }

    root.querySelectorAll(
      "section:not(.hero):not(.legal-hero), footer, .not-found-page"
    ).forEach((section) => {
      const content = section.querySelectorAll(
        "h2, h3, h4, p, strong, .stat strong, .process-card span, .team-number, .pa-num"
      );
      if (!content.length) return;

      gsap.fromTo(
        content,
        { y: 18, autoAlpha: 0, scale: 0.98 },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.045,
          ease: "power2.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: section,
            start: "top 84%",
            once: true,
          },
        }
      );
    });

    // Desktop-only decorative movement; mobile/tablet retain fast simple reveals.
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const heroImage = root.querySelector(".hero img, .portrait-card img");
      if (heroImage) {
        gsap.to(heroImage, {
          yPercent: 7,
          ease: "none",
          scrollTrigger: {
            trigger: heroImage,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        });
      }
      gsap.utils.toArray(".practice-card, .dist-card", root).forEach((card) => {
        const onEnter = () => gsap.to(card, { y: -5, duration: 0.22, ease: "power2.out" });
        const onLeave = () => gsap.to(card, { y: 0, duration: 0.28, ease: "power2.out" });
        card.addEventListener("mouseenter", onEnter);
        card.addEventListener("mouseleave", onLeave);
        desktopCleanups.push(() => {
          card.removeEventListener("mouseenter", onEnter);
          card.removeEventListener("mouseleave", onLeave);
        });
      });
    });

    // Animate Bootstrap's responsive navigation drawer when opened.
    const nav = root.querySelector(".navbar-collapse");
    const toggler = root.querySelector(".navbar-toggler");
    const onToggle = () => {
      if (!nav) return;
      requestAnimationFrame(() => {
        if (nav.classList.contains("show")) {
          gsap.fromTo(nav, { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, duration: 0.28, ease: "power2.out" });
          gsap.fromTo(nav.querySelectorAll(".nav-link, .btn"), { y: 8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.045, duration: 0.24, clearProps: "all" });
        }
      });
    };
    toggler?.addEventListener("click", onToggle);

    return () => {
      root.removeEventListener("pointermove", onPointerMove);
      if (pointerFrame) window.cancelAnimationFrame(pointerFrame);
      scrollHoverObserver?.disconnect();
      scrollHoverCards.forEach((card) => card.classList.remove("is-scroll-active"));
      toggler?.removeEventListener("click", onToggle);
      desktopCleanups.forEach((cleanup) => cleanup());
      mm.revert();
    };
  }, { scope, dependencies: [pathname], revertOnUpdate: true });

  return (
    <div ref={scope} className="site-motion-scope">
      <div className="cursor-gradient" aria-hidden="true" />
      {children}
    </div>
  );
}
