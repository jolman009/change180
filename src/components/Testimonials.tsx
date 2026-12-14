import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

/**
 * The quotes in src/i18n/en.json and es.json (testimonials.quotes) are
 * placeholders, not real clients. Keep this false until they are replaced
 * with real testimonials that clients agreed to share, then set it to true.
 */
const SHOW_TESTIMONIAL_QUOTES = false;

interface TestimonialsProps {
  /** Use "h1" when this section is the whole page (/testimonials). */
  headingLevel?: "h1" | "h2";
}

const Testimonials = ({ headingLevel = "h2" }: TestimonialsProps) => {
  const { t, tArray } = useLanguage();
  const Heading = headingLevel;

  const testimonials = [
    {
      quote: t("testimonials.quotes.0.quote"),
      author: t("testimonials.quotes.0.author"),
      role: t("testimonials.quotes.0.role"),
    },
    {
      quote: t("testimonials.quotes.1.quote"),
      author: t("testimonials.quotes.1.author"),
      role: t("testimonials.quotes.1.role"),
    },
  ];

  const expectations = tArray("testimonials.whatToExpect.items");

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-24 bg-background"
    >
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm tracking-widest uppercase mb-4 block">
            {t("testimonials.sectionLabel")}
          </span>
          <Heading
            id="testimonials-heading"
            className="font-serif text-4xl md:text-5xl text-teal-600 mb-6"
          >
            {t("testimonials.headline")}
          </Heading>
          {SHOW_TESTIMONIAL_QUOTES && (
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t("testimonials.description")}
            </p>
          )}
        </motion.div>

        {/* Testimonials Grid (hidden until real quotes replace the placeholders) */}
        {SHOW_TESTIMONIAL_QUOTES && (
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.figure
                key={testimonial.author}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative bg-peach-100 p-8 md:p-10 rounded-3xl"
              >
                <Quote
                  size={48}
                  className="text-peach-200 absolute top-6 left-6"
                  strokeWidth={1}
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className="fill-primary text-primary"
                        aria-hidden="true"
                      />
                    ))}
                    <span className="sr-only">
                      {t("testimonials.ratingLabel")}
                    </span>
                  </div>
                  <blockquote>
                    <p className="font-serif text-xl md:text-2xl text-foreground leading-relaxed mb-6 italic">
                      “{testimonial.quote}”
                    </p>
                  </blockquote>
                  <figcaption className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 bg-peach-200 rounded-full flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <span className="font-serif text-lg text-primary">
                        {testimonial.author.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        {testimonial.author}
                      </p>
                      <p className="text-sm text-foreground/80">
                        {testimonial.role}
                      </p>
                    </div>
                  </figcaption>
                </div>
              </motion.figure>
            ))}
          </div>
        )}

        {/* What to Expect */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className={
            SHOW_TESTIMONIAL_QUOTES ? "mt-20 text-center" : "text-center"
          }
        >
          <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-8">
            {t("testimonials.whatToExpect.title")}
          </h3>
          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {expectations.map((expectation, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.4 + i * 0.05 }}
                className="bg-card px-5 py-3 rounded-full text-sm text-foreground border border-border"
              >
                {expectation}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
