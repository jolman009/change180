import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import WhoWeHelp from "@/components/WhoWeHelp";
import QuizCTA from "@/components/QuizCTA";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import IntroVideo from "@/components/IntroVideo";
import { useStaticPageMeta } from "@/hooks/use-page-meta";
import { useMotionPreference } from "@/contexts/MotionContext";

const Index = () => {
  useStaticPageMeta("home");
  const { reduceMotion } = useMotionPreference();

  // Skip the intro animation if it was already seen this session, or if the
  // visitor asked for reduced motion.
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !sessionStorage.getItem("hasSeenIntro") && !reduceMotion;
    } catch {
      return !reduceMotion;
    }
  });
  const [contentVisible, setContentVisible] = useState(!showIntro);

  // If reduced motion is switched on while the intro is playing, end it.
  useEffect(() => {
    if (reduceMotion && showIntro) {
      setShowIntro(false);
      setContentVisible(true);
    }
  }, [reduceMotion, showIntro]);

  const handleIntroComplete = () => {
    try {
      sessionStorage.setItem("hasSeenIntro", "true");
    } catch {
      // storage blocked: the intro may replay next visit, which is fine
    }
    setShowIntro(false);
    setContentVisible(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {showIntro && <IntroVideo onComplete={handleIntroComplete} />}

      {contentVisible && (
        <>
          <Navigation />
          <main className="pt-24">
            <Hero />
            <WhoWeHelp />
            <QuizCTA />
            <Newsletter />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
};

export default Index;
