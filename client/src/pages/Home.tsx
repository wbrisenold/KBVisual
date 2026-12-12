import { useEffect, useState } from "react";
import Hero from "@/components/Hero";
import SEOHead from "@/components/SEOHead";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import GoogleReviews from "@/components/GoogleReviews";
import FAQ from "@/components/FAQ";
import Lightbox from "@/components/Lightbox";
import { withFaqSchema } from "@/lib/faq";
import { SITE_URL } from "@/lib/seo";
import formalStudioPortrait from "@assets/kbvisualz-current/kbv-01.jpg";
import proposalPortrait from "@assets/kbvisualz-current/kbv-03.jpg";
import outdoorEditorialPortrait from "@assets/kbvisualz-current/kbv-07.jpg";
import childPortrait from "@assets/kbvisualz-current/kbv-08.jpg";
import retroStudioPortrait from "@assets/kbvisualz-current/kbv-09.jpg";
import gardenEditorialPortrait from "@assets/kbvisualz-current/kbv-10.jpg";


const homeGalleryAlts = [
  "Formal studio portrait of a man in an olive suit by KB Visualz",
  "Outdoor editorial portrait of a woman in a sunlit field by KB Visualz",
  "Retro studio portrait in a chair by KB Visualz",
  "Proposal portrait on an outdoor deck by KB Visualz",
  "Garden editorial portrait of a woman in a tulle dress by KB Visualz",
  "Outdoor child portrait on a lawn by KB Visualz",
];

const galleryImages = [
  formalStudioPortrait, outdoorEditorialPortrait, retroStudioPortrait,
  proposalPortrait, gardenEditorialPortrait, childPortrait,
];

const Home = () => {
  const [lbIndex, setLbIndex] = useState(-1);

  const open = (i: number) => setLbIndex(i);
  const close = () => setLbIndex(-1);
  const prev = () => setLbIndex((lbIndex - 1 + galleryImages.length) % galleryImages.length);
  const next = () => setLbIndex((lbIndex + 1) % galleryImages.length);

  const bookingSteps = [
    {
      number: "01",
      title: "Look at recent sessions",
      description: "See how the portraits look in daylight, on location and in the studio. It is the quickest way to know whether this style suits you.",
      href: "/portfolio",
      action: "See the portraits"
    },
    {
      number: "02",
      title: "Check the price first",
      description: "Each session lists the time, the price and the number of edited images, so there are no surprises later.",
      href: "/pricing",
      action: "See session prices"
    },
    {
      number: "03",
      title: "Send me your date",
      description: "Tell me the day you have in mind. If it is open, I hold it. If it is taken, I suggest the nearest dates that work.",
      href: "/#contact",
      action: "Ask about a date"
    },
    {
      number: "04",
      title: "Plan the details",
      description: "Once the date is set, we choose the place, the outfits and the order of the session. You do not have to decide any of that alone.",
      href: "/about",
      action: "How I work"
    }
  ];

  return (
    <div className="min-h-screen page-content">
      <SEOHead
        title="Orlando Photographer | KB Visualz Portrait Photography"
        description="Orlando photographer Ken Brisenold photographs graduation, prom, family, branding and studio portraits across Central Florida. See the work and book a session."
        keywords="orlando photographer, Orlando portrait photographer, portrait photographer Orlando FL, Central Florida portrait photography, graduation portraits Orlando, prom portraits Orlando, family photographer Orlando, branding photographer Orlando, studio portraits Orlando"
        canonicalPath="/"
        structuredData={withFaqSchema([{
          "@type": "Service",
          "@id": "https://kb-visualz.com/#portrait-service",
          "name": "Orlando Portrait Photography Sessions",
          "serviceType": "Portrait photography",
          "provider": {
            "@id": "https://kb-visualz.com/#business"
          },
          "areaServed": [
            "Orlando",
            "Central Florida",
            "Winter Park",
            "Kissimmee",
            "Sanford",
            "Lake Mary",
            "Altamonte Springs"
          ],
          "description": "Portrait photography sessions in Orlando for graduation, prom, family, branding, fashion, studio, couples, engagement, and creative portraits."
        }], "home", `${SITE_URL}/`)}
      />

      <Hero />

      <section id="home-gallery" className="scroll-mt-20 bg-neutral-950 py-16 md:py-24">
        <div className="mx-auto max-w-7xl grid grid-cols-2 gap-4 px-4 md:grid-cols-3 md:gap-6 lg:px-12">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
            >
                            <button
                type="button"
                onClick={() => open(i)}
                aria-label={`Open ${homeGalleryAlts[i]} in full size`}
                className="group relative block aspect-[3/4] w-full overflow-hidden"
                onContextMenu={(e) => e.preventDefault()}
              >
                <img
                  src={img.src}
                  srcSet={img.srcset}
                  sizes="(min-width: 768px) 33vw, 50vw"
                  width={img.w}
                  height={img.h}
                  alt={homeGalleryAlts[i]}
                  className="h-full w-full object-cover transition duration-700 motion-safe:group-hover:scale-105"
                  loading="lazy"
                />
              </button>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <a href="/portfolio" className="site-button site-button--dark inline-flex items-center gap-2">
            See all the portraits
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <section id="sessions" className="scroll-mt-20 bg-white py-20 md:py-28">
        <div className="editorial-grid gap-y-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="col-span-12 md:col-span-6"
          >
            <div className="lookbook-page-marker mb-5 text-stone-600">Portrait sessions / Orlando</div>
            <div className="editorial-caption mb-4 text-yellow-700">What you get</div>
            <h2 className="editorial-title text-4xl leading-tight text-stone-950 md:text-6xl">
              Portraits that still look like you.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="col-span-12 md:col-span-5 md:col-start-8"
          >
            <p className="editorial-body text-stone-700">
              I am Ken. I have photographed portraits since 2018: graduation, prom, family,
              branding, and the occasional idea a client brings in. Most sessions run one hour
              outdoors. Two hours if you want a change of clothes and more room. We choose the light
              and the place before you arrive, so the session starts with a plan.
            </p>
            <ul className="mt-8 space-y-3 border-t border-stone-200 pt-6 text-sm text-stone-700">
              <li>
                <a href="/portfolio" className="border-b border-stone-400 pb-0.5 hover:border-stone-950">
                  Recent portraits from Orlando sessions
                </a>
              </li>
              <li>
                <a href="/pricing" className="border-b border-stone-400 pb-0.5 hover:border-stone-950">
                  What a session costs
                </a>
              </li>
              <li>
                <a href="/about" className="border-b border-stone-400 pb-0.5 hover:border-stone-950">
                  About Ken Brisenold
                </a>
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      <section id="process" className="scroll-mt-20 bg-[#f3efe7] py-20 md:py-28">
        <div className="editorial-grid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="col-span-12 grid gap-8 border-b border-stone-950/20 pb-12 md:grid-cols-12 md:items-end"
          >
            <div className="md:col-span-7">
              <div className="lookbook-page-marker mb-5 text-stone-600">
                Your booking path / 01–04
              </div>
              <div className="editorial-caption mb-4 !text-yellow-800">
                How It Works
              </div>
              <h2 className="editorial-title max-w-4xl text-5xl leading-tight text-stone-950 md:text-7xl">
                How booking works.
              </h2>
            </div>
            <p className="editorial-body text-stone-700 md:col-span-4 md:col-start-9">
              Four steps, and you can stop at any point.
            </p>
          </motion.div>

          <div className="col-span-12 grid border-stone-950/20 md:grid-cols-2">
            {bookingSteps.map((step, index) => (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 42 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className="group relative border-b border-stone-950/20 py-10 md:min-h-[310px] md:p-10 md:[&:nth-child(odd)]:border-r"
              >
                <div className="mb-10 flex items-center justify-between border-b border-stone-950/15 pb-4 text-xs uppercase text-stone-600">
                  <span>Step {step.number}</span>
                  <span>{index === 3 ? "You are ready" : "Keep moving"}</span>
                </div>
                <h3 className="editorial-title max-w-xl text-4xl text-stone-950 md:text-5xl">{step.title}</h3>
                <p className="mt-5 max-w-xl leading-relaxed text-stone-700">{step.description}</p>
                <a
                  href={step.href}
                  className="mt-8 inline-flex items-center gap-3 border-b border-stone-950 pb-1 text-sm font-semibold text-stone-950"
                >
                  {step.action}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="areas" className="scroll-mt-20 bg-[#f3efe7] py-16 md:py-20">
        <div className="editorial-grid gap-y-8">
          <div className="col-span-12 md:col-span-4">
            <div className="editorial-caption mb-3 !text-yellow-800">Where I shoot</div>
            <h2 className="editorial-title text-3xl leading-tight text-stone-950 md:text-4xl">
              Serving Orlando and Central Florida.
            </h2>
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-6">
            <p className="text-stone-700">
              Sessions happen in Orlando and the towns around it: Winter Park, Kissimmee, Sanford,
              Lake Mary and Altamonte Springs. Tell me where you are and I will suggest places near
              you. If you already know a spot you love, we can use it.
            </p>
          </div>
        </div>
      </section>

      <FAQ page="home" title="Orlando portrait questions" />

      <GoogleReviews />

      <section id="contact" className="relative scroll-mt-20 overflow-hidden bg-neutral-950 py-28 text-white md:py-36">
        <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-transparent via-yellow-700 to-transparent"></div>
        <div className="editorial-grid relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="col-span-12 mb-12"
          >
            <div className="lookbook-page-marker mb-5 text-white/70">No pressure</div>
            <div className="editorial-caption mb-5 !text-[hsl(var(--color-gold-light))]">Get in touch</div>
            <h2 className="editorial-title max-w-3xl text-5xl leading-tight !text-white md:text-7xl">Send a note, and I will take it from there.</h2>
          </motion.div>
          <div className="col-span-12 grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="text-base leading-relaxed text-white/80 md:text-lg">
                Tell me the date you have in mind and the kind of portraits you want. I reply with
                availability, a location idea and the price. Nothing is booked until you decide it is.
              </p>
              <div className="mt-8 space-y-3 text-sm text-white/70">
                <p className="flex items-center gap-3"><span className="h-px w-6 bg-yellow-700/60"></span>A reply within 1–2 business days</p>
                <p className="flex items-center gap-3"><span className="h-px w-6 bg-yellow-700/60"></span>No deposit to ask a question</p>
              </div>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {lbIndex >= 0 && (
        <Lightbox
          images={galleryImages.map((img, i) => ({
            src: img.src,
            srcSet: img.srcset,
            alt: homeGalleryAlts[i],
          }))}
          index={lbIndex}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      )}
    </div>
  );
};

export default Home;
