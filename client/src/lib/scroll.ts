type Engine = {
  raf: (time: number) => void;
  destroy: () => void;
  scrollTo: (target: number | string, options?: { immediate?: boolean; offset?: number }) => void;
  stop: () => void;
  start: () => void;
};

let engine: Engine | null = null;
let frame = 0;
let locked = false;
let savedOverflow = "";

export const motionAllowed = () =>
  typeof window !== "undefined" &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export async function startSmoothScroll(): Promise<void> {
  if (engine || !motionAllowed()) return;

  const { default: Lenis } = await import("lenis");
  if (engine) return;

  engine = new Lenis({
    lerp: 0.08,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.05,
  }) as unknown as Engine;

  const loop = (time: number) => {
    engine?.raf(time);
    frame = requestAnimationFrame(loop);
  };
  frame = requestAnimationFrame(loop);
}

export function stopSmoothScroll(): void {
  cancelAnimationFrame(frame);
  engine?.destroy();
  engine = null;
}

/** Reset the page to the top. The engine ignores native scrollTo, so it must go through here. */
export function goToTop(): void {
  if (engine) engine.scrollTo(0, { immediate: true });
  else window.scrollTo(0, 0);
}

export function lockScroll(): void {
  if (locked) return;
  locked = true;
  savedOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  engine?.stop();
}

export function unlockScroll(): void {
  if (!locked) return;
  locked = false;
  document.body.style.overflow = savedOverflow;
  engine?.start();
}
