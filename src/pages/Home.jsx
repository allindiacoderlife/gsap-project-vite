import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger, ScrollSmoother } from "gsap/all";
import { useState } from "react";

import SplashScreen from "../components/SplashScreen";
import HeroSection from "../sections/HeroSection";
import MessageSection from "../sections/MessageSection";
import FlavorSection from "../sections/FlavorSection";
import NutritionSection from "../sections/NutritionSection";
import BenefitSection from "../sections/BenefitSection";
import TestimonialSection from "../sections/TestimonialSection";
import FooterSection from "../sections/FooterSection";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const Home = ({ showSplash: externalShowSplash, setShowSplash: setExternalShowSplash }) => {
  const [initialSplash, setInitialSplash] = useState(true);

  const handleSplashComplete = () => {
    setInitialSplash(false);
    if (setExternalShowSplash) {
      setExternalShowSplash(false);
    }
  };

  // Show splash if it's initial load or triggered externally
  const shouldShowSplash = initialSplash || externalShowSplash;

  useGSAP(() => {
    if (!shouldShowSplash) {
      ScrollSmoother.create({
        smooth: 3,
        effects: true,
      });
    }
  }, [shouldShowSplash]);

  // Show splash screen
  if (shouldShowSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  return (
    <main>
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <HeroSection />
          <MessageSection />
          <FlavorSection />
          <NutritionSection />
          <div>
            <BenefitSection />
            <TestimonialSection marginTop={"-140vh"}/>
          </div>
          <FooterSection/>
        </div>
      </div>
    </main>
  );
};

export default Home;
