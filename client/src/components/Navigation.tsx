import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import { lockScroll, unlockScroll } from "@/lib/scroll";

const links = [
  { name: "Portfolio", href: "/portfolio" },
  { name: "About", href: "/about" },
  { name: "Pricing", href: "/pricing" },
  { name: "Contact", href: "/#contact" },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const close = useCallback((restoreFocus = false) => {
    setIsOpen(false);
    if (restoreFocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    lockScroll();
    drawerRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close(true);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      unlockScroll();
    };
  }, [isOpen, close]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-14 bg-white border-b border-stone-200 flex items-center px-4 md:px-6 text-stone-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-white focus:text-stone-950 focus:shadow-lg focus:outline-none"
        >
          Skip to main content
        </a>
        <a href="/" aria-label="KB Visualz home">
          <BrandMark animated={false} className="transition-opacity hover:opacity-70" />
        </a>

        <nav aria-label="Main" className="ml-auto hidden md:flex items-center gap-6">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm uppercase tracking-wide hover:opacity-70">
              {link.name}
            </a>
          ))}
        </nav>

        <button
          ref={buttonRef}
          type="button"
          className="ml-auto md:hidden p-1"
          onClick={() => (isOpen ? close(true) : setIsOpen(true))}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </header>

      {isOpen && (
        <div className="fixed inset-0 z-40 md:hidden" onClick={() => close(true)}>
          <div className="absolute inset-0 bg-black/40" />
          <div
            id="mobile-menu"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-xl px-5 pt-3 pb-8 shadow-xl"
            style={{ paddingBottom: "calc(2rem + env(safe-area-inset-bottom, 0px))" }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => close(true)}
              className="mx-auto mb-4 flex h-6 w-full items-center justify-center"
              aria-label="Close menu"
            >
              <span className="h-1 w-8 rounded-full bg-stone-300" />
            </button>
            <nav aria-label="Mobile">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex min-h-11 items-center border-b border-stone-100 py-2 text-base text-stone-900 last:border-0"
                  onClick={() => close()}
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
