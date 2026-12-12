import { Link } from "wouter";

const Footer = () => {
  const navLinks = [
    { name: "Portfolio", href: "/portfolio" },
    { name: "About", href: "/about" },
    { name: "Pricing", href: "/pricing" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <footer className="border-t border-stone-200 bg-stone-50 py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="text-sm font-semibold uppercase text-stone-950">KB Visualz</div>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 max-w-xs">
              Portrait photography in Orlando and Central Florida. Graduation, prom, family,
              branding and studio sessions.
            </p>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase text-stone-600 mb-4">Navigate</div>
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex min-h-10 w-fit items-center pr-3 text-sm text-stone-600 transition-colors hover:text-stone-950"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase text-stone-600 mb-4">Contact</div>
            <p className="text-sm text-stone-600">Orlando, FL</p>
            <p className="mt-3 text-sm text-stone-600">
              <a
                href="mailto:wilkensbrisenold@gmail.com"
                className="border-b border-stone-300 pb-0.5 hover:border-stone-950 hover:text-stone-950"
              >
                wilkensbrisenold@gmail.com
              </a>
            </p>
            <p className="mt-3 text-sm text-stone-600">
              <a
                href="https://www.instagram.com/kbvisualz_/"
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-stone-300 pb-0.5 hover:border-stone-950 hover:text-stone-950"
              >
                Instagram @kbvisualz_
              </a>
            </p>
          </div>
        </div>
        <div className="mt-12 border-t border-stone-200 pt-8 text-center text-xs text-stone-600">
          &copy; {new Date().getFullYear()} KB Visualz. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
