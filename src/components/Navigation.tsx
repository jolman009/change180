import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";
import { useLanguage } from "@/contexts/LanguageContext";
import { SHOW_TESTIMONIALS } from "@/lib/testimonials";
import { useMotionPreference } from "@/contexts/MotionContext";
import BookingCTA from "./BookingCTA";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { reduceMotion } = useMotionPreference();

  const navLinks = [
    { to: "/about", label: t("nav.about") },
    { to: "/services", label: t("nav.services") },
    { to: "/packages", label: t("nav.packages") },
    ...(SHOW_TESTIMONIALS
      ? [{ to: "/testimonials", label: t("nav.testimonials") }]
      : []),
    { to: "/faq", label: t("nav.faq") },
    { to: "/contact", label: t("nav.contact") },
  ];

  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20 md:h-24">
          {/* Logo - always visible */}
          <a
            href="/"
            title="Go to home"
            className="flex-shrink-0 hover:opacity-80 transition-opacity"
            onClick={(e) => {
              e.preventDefault();
              if (location.pathname === "/") {
                window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
              } else {
                navigate("/");
              }
            }}
          >
            <Logo size="md" />
          </a>

          {/* Mobile Language Toggle + Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setLanguage(language === "en" ? "es" : "en")}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-primary/30 bg-card text-sm font-medium text-foreground hover:bg-muted transition-colors animate-glow-pulse"
              aria-label={language === "en" ? "Switch to Spanish" : "Cambiar a inglés"}
            >
              <Globe size={14} className="text-primary" />
              <span>{language === "en" ? "ES" : "EN"}</span>
            </button>
            <button
              className="p-2 text-foreground"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`transition-colors font-medium text-sm tracking-wide ${
                  location.pathname === link.to
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/blog"
              className="text-muted-foreground hover:text-foreground transition-colors font-medium text-sm tracking-wide"
            >
              {t("nav.blog")}
            </Link>
            <Link
              to="/quiz"
              className="text-primary hover:text-primary/80 transition-colors font-medium text-sm tracking-wide"
            >
              {t("nav.quiz")}
            </Link>
            <Link
              to="/resources"
              className="text-muted-foreground hover:text-foreground transition-colors font-medium text-sm tracking-wide"
            >
              {t("nav.resources")}
            </Link>

            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === "en" ? "es" : "en")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-primary/30 bg-card text-sm font-medium text-foreground hover:bg-muted transition-colors animate-glow-pulse"
              aria-label={language === "en" ? "Switch to Spanish" : "Cambiar a inglés"}
            >
              <Globe size={16} className="text-primary" />
              <span>{language === "en" ? "ES" : "EN"}</span>
            </button>

            <BookingCTA
              packageId="discovery"
              text={t("nav.bookSession")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 py-2 font-medium text-sm"
            />
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background border-b border-border"
          >
            <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={`text-left transition-colors font-medium py-2 ${
                    location.pathname === link.to
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/blog"
                onClick={() => setIsOpen(false)}
                className="text-left text-muted-foreground hover:text-foreground transition-colors font-medium py-2"
              >
                {t("nav.blog")}
              </Link>
              <Link
                to="/quiz"
                className="block py-3 text-primary font-medium"
                onClick={() => setIsOpen(false)}
              >
                {t("nav.quiz")}
              </Link>
              <Link
                to="/resources"
                onClick={() => setIsOpen(false)}
                className="text-left text-muted-foreground hover:text-foreground transition-colors font-medium py-2"
              >
                {t("nav.resources")}
              </Link>

              {/* Mobile Language Toggle */}
              <div className="flex items-center gap-2 py-2">
                <Globe size={18} className="text-primary" />
                <button
                  type="button"
                  onClick={() => setLanguage("en")}
                  className={`px-4 py-2 rounded-full text-sm transition-colors ${language === "en"
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "bg-muted text-muted-foreground"
                    }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage("es")}
                  className={`px-4 py-2 rounded-full text-sm transition-colors ${language === "es"
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "bg-muted text-muted-foreground"
                    }`}
                >
                  Español
                </button>
              </div>

              <BookingCTA
                packageId="discovery"
                text={t("nav.bookSession")}
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full mt-2 py-2 font-medium text-sm text-center"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navigation;
