import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger, ScrollSmoother } from "gsap/all";

import ShopHeroSection from "../sections/ShopHeroSection";
import ShopFlavorSection from "../sections/ShopFlavorSection";
import FooterSection from "../sections/FooterSection";
import TestimonialSection from "../sections/TestimonialSection";
import PageOpenAnimation from "../components/PageOpenAnimation";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const Shop = () => {
  useGSAP(() => {
    ScrollSmoother.create({
      smooth: 3,
      effects: true,
    });
  });

  return (
    <main>
      {/* <PageOpenAnimation /> */}
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <ShopHeroSection />
          <ShopFlavorSection />
          <TestimonialSection />
          <FooterSection />
        </div>
      </div>
    </main>
  );
};

export default Shop;
