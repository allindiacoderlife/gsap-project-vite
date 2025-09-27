import { useGSAP } from "@gsap/react";
import { flavorlists } from "../constants";
import gsap from "gsap";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";

const FlavorSlider = () => {
  const sliderRef = useRef();

  const isTablet = useMediaQuery({
    query: "(max-width: 1024px)",
  });

  useGSAP(() => {
    const scrollAmount = sliderRef.current.scrollWidth - window.innerWidth;

    if (!isTablet) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".flavor-section",
          start: "2% top",
          end: `+=${scrollAmount + 1500}px`,
          scrub: true,
          pin: true,
        },
      });

      tl.to(".flavor-section", {
        x: `-${scrollAmount + 1500}px`,
        ease: "power1.inOut",
      });
    }

    const titleTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top top",
        end: "bottom 80%",
        scrub: true,
      },
    });

    titleTl
      .to(".first-text-split", {
        xPercent: -30,
        ease: "power1.inOut",
      })
      .to(
        ".flavor-text-scroll",
        {
          xPercent: -22,
          ease: "power1.inOut",
        },
        "<"
      )
      .to(
        ".second-text-split",
        {
          xPercent: -10,
          ease: "power1.inOut",
        },
        "<"
      );

    // Magnetic effect function for images
    const createMagneticEffect = (element) => {
      let boundingRect = element.getBoundingClientRect();

      // Update bounding rect on resize
      const updateBoundingRect = () => {
        boundingRect = element.getBoundingClientRect();
      };
      window.addEventListener("resize", updateBoundingRect);

      const handleMouseMove = (e) => {
        const mousePosX = e.clientX - boundingRect.left;
        const mousePosY = e.clientY - boundingRect.top;

        // Check if this is a drink element for vertical magnetic effect
        const isDrink = element.classList.contains('drinks');
        
        if (isDrink) {
          // Vertical magnetic effect for drinks
          gsap.to(element, {
            x: (mousePosX - boundingRect.width / 2) * 0.01, // Minimal horizontal movement
            y: (mousePosY - boundingRect.height / 2) * 0.08, // Strong vertical movement
            duration: 0.4,
            ease: "power2.out",
          });
        } else {
          // Original horizontal magnetic effect for other elements
          gsap.to(element, {
            x: (mousePosX - boundingRect.width / 2) * 0.02,
            y: (mousePosY - boundingRect.height / 2) * 0.02,
            duration: 0.6,
            ease: "power2.out",
          });
        }
      };

      const handleMouseLeave = () => {
        gsap.to(element, {
          x: 0,
          y: 0,
          duration: 0.8,
          ease: "elastic.out(1,0.3)",
        });
      };

      // Attach listeners
      element.addEventListener("mousemove", handleMouseMove);
      element.addEventListener("mouseleave", handleMouseLeave);

      // Return cleanup function
      return () => {
        window.removeEventListener("resize", updateBoundingRect);
        element.removeEventListener("mousemove", handleMouseMove);
        element.removeEventListener("mouseleave", handleMouseLeave);
      };
    };

    // Apply magnetic effect to all mouseEff elements
    const magneticElements = document.querySelectorAll('.mouseEff');
    const cleanupFunctions = [];

    magneticElements.forEach((element) => {
      const cleanup = createMagneticEffect(element);
      cleanupFunctions.push(cleanup);
    });

    // Cleanup function for useGSAP
    return () => {
      cleanupFunctions.forEach(cleanup => cleanup());
    };
  });

  return (
    <div ref={sliderRef} className="slider-wrapper">
      <div className="flavors">
        {flavorlists.map((flavor) => (
          <div
            key={flavor.name}
            className={`relative z-30 lg:w-[50vw] w-96 lg:h-[70vh] md:w-[90vw] md:h-[50vh] h-80 flex-none ${flavor.rotation}`}
          >
            <img
              src={`/images/${flavor.color}-bg.svg`}
              alt=""
              className="absolute bottom-0"
            />

            <img
              src={`/images/${flavor.color}-drink.webp`}
              alt=""
              className="drinks mouseEff"
            />

            <img
              src={`/images/${flavor.color}-elements.webp`}
              alt=""
              className="elements mouseEff"
            />

            <h1>{flavor.name}</h1>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlavorSlider;
