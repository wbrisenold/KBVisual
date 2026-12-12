import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqData } from "@/lib/faq";

interface FAQProps {
  page: string;
  title?: string;
  description?: string;
}

const FAQ = ({ page, title, description }: FAQProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const faqs = faqData[page] || [];

  if (faqs.length === 0) return null;

  return (
    <section className="bg-neutral-950 py-20">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="editorial-caption mb-4 !text-[hsl(var(--color-gold-light))]">
            Frequently Asked Questions
          </div>
          <h2 className="editorial-title text-4xl text-white md:text-5xl mb-6">
            {title || "Common Questions"}
          </h2>
          {description && (
            <p className="text-lg text-stone-300 max-w-2xl mx-auto">
              {description}
            </p>
          )}
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="overflow-hidden border border-white/10 bg-white/[0.04] backdrop-blur-lg"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-white/[0.06] transition-colors"
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${page}-${index}`}
              >
                <span id={`faq-question-${page}-${index}`} className="font-medium text-lg text-white">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-[hsl(var(--color-gold-light))]"
                >
                  <ChevronDown size={20} />
                </motion.div>
              </button>

              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? "auto" : 0,
                  opacity: openIndex === index ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div
                  id={`faq-answer-${page}-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${page}-${index}`}
                  className="px-6 pb-4 text-stone-300 leading-relaxed"
                >
                  {faq.answer}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
