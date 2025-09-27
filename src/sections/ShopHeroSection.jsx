import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";
import { Element } from "react-scroll";

const ShopHeroSection = () => {
  const topRowRef = useRef();
  const bottomRowRef = useRef();
  const textContainerRef = useRef();
  const sectionRef = useRef();
  const paragraphRef = useRef();

  useGSAP(
    () => {
      // Initial setup - hide elements
      gsap.set(
        [topRowRef.current, bottomRowRef.current, paragraphRef.current],
        {
          opacity: 0,
          y: 50,
        }
      );

      // Fade in animation on scroll
      gsap.to(topRowRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      });

      gsap.to(bottomRowRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        delay: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      });

      gsap.to(paragraphRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        delay: 0.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      });

      // Get elements for each row
      const topTextElements = gsap.utils.toArray(".top-row .infinite-text");

      // Top row animation (left to right)
      gsap.to(topTextElements, {
        xPercent: -100,
        ease: "none",
        duration: 20,
        repeat: -1,
        repeatDelay: 0,
      });
    },
    { scope: textContainerRef }
  );

  return (
    <Element name="Shop">
      <section className="shop-main-container" ref={sectionRef}>
        <div className="shop-content">
          <div className="shop-infinite" ref={textContainerRef}>
            {/* Top row - moves from right to left */}
            <div className="shop-infinite-wrapper top-row" ref={topRowRef}>
              <h2 className="infinite-text">
                Collection Explore
                <span> Full</span>
              </h2>
              <h2 className="infinite-text">
                Collection Explore
                <span> Full</span>
              </h2>
              <h2 className="infinite-text">
                Collection Explore
                <span> Full</span>
              </h2>
            </div>
          </div>
          <p
            ref={paragraphRef}
            className="text-center text-[18px] leading-[1.6] max-w-[600px] mx-auto mt-6 mb-12 opacity-0"
          >
            Browse all our bold and delicious flavors, ready to fuel <br />
            your next adventure. discover your favorite today!
          </p>
        </div>
      </section>
    </Element>
  );
};

export default ShopHeroSection;
