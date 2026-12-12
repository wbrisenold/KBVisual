import { useEffect, useRef } from "react";
import { motionAllowed } from "@/lib/scroll";

export function useGsapReveal<T extends HTMLElement>(options?: { delay?: number; y?: number }) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!motionAllowed()) return;

    const el = ref.current;
    if (!el) return;

    let cancelled = false;
    let ctx: gsap.Context | undefined;

    void import("gsap").then(({ default: gsap }) => {
      void import("gsap/ScrollTrigger").then(({ default: ScrollTrigger }) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        ctx = gsap.context(() => {
          gsap.from(el, {
            y: options?.y ?? 30,
            opacity: 0,
            duration: 0.7,
            delay: options?.delay ?? 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              once: true,
            },
          });
        });
      });
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [options?.delay, options?.y]);

  return ref;
}
