import { useEffect, useRef } from "react";
import { ReactLenis } from "lenis/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null);
  const reduceMotion = typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduceMotion) return undefined;
    const lenis = lenisRef.current?.lenis;
    if (!lenis) return undefined;

    const onLenisScroll = () => ScrollTrigger.update();

    lenis.on("scroll", onLenisScroll);

    return () => {
      lenis.off("scroll", onLenisScroll);
    };
  }, [reduceMotion]);

  if (reduceMotion) return children;

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{ autoRaf: true, lerp: 0.1, smoothWheel: true }}
    >
      {children}
    </ReactLenis>
  );
}
