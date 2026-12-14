import { motion } from "framer-motion";

interface PageBannerProps {
  /** Small uppercase label above the title. */
  eyebrow?: string;
  /** The page's main heading (rendered as the page's only h1). */
  title: string;
  subtitle?: string;
}

/**
 * Title band at the top of a standalone page (About, Services, ...).
 * Echoes the homepage hero: same soft gradient, blurred shapes and serif type.
 * The negative top margin closes the gap between the shorter mobile nav and
 * Layout's pt-24, so the band sits right under the nav at every size.
 */
const PageBanner = ({ eyebrow, title, subtitle }: PageBannerProps) => (
  <section className="relative overflow-hidden gradient-hero -mt-8 sm:-mt-4 md:mt-0 pt-20 pb-12 sm:pt-20 md:pt-24 md:pb-16">
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="absolute top-6 left-6 md:left-16 w-28 h-28 bg-peach-100 rounded-full opacity-40 blur-2xl" />
      <div className="absolute -bottom-10 right-6 md:right-20 w-40 h-40 bg-gold-muted rounded-full opacity-50 blur-3xl" />
    </div>

    <div className="container mx-auto px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center"
      >
        {eyebrow && (
          <span className="text-primary font-medium text-sm tracking-widest uppercase mb-4 block">
            {eyebrow}
          </span>
        )}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-teal-600 leading-tight text-balance">
          {title}
        </h1>
        <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-gold-400" aria-hidden="true" />
        {subtitle && (
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-balance">
            {subtitle}
          </p>
        )}
      </motion.div>
    </div>
  </section>
);

export default PageBanner;
