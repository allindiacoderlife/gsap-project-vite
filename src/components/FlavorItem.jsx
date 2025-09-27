import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";

const FlavorItem = ({ bg, title, product, elements }) => {
  const containerRef = useRef(null);
  const productRef = useRef(null);
  const elementRef = useRef(null);

  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });  

  useGSAP(() => {

    if(isMobile) return;

    const flavorContainer = containerRef.current;
    const productElement = productRef.current;
    const elementElement = elementRef.current;

    if (productElement && elementElement) {
      // Hover enter animation
      const handleMouseEnter = () => {
        gsap.to(productElement, {
          rotation: "10deg",
          duration: 0.5,
          ease: "power2.out",
        });
        gsap.to(
          elementElement,
          {
            yPercent: -10,
            opacity: 1,
            duration: 0.5,
          },
          "<"
        );
      };

      // Hover leave animation
      const handleMouseLeave = () => {
        gsap.to(productElement, {
          rotation: 0,
          duration: 0.6,
          ease: "power2.out",
        });
        gsap.to(
          elementElement,
          {
            yPercent: 0,
            opacity: 0,
          },
          "<"
        );
      };

      // Add event listeners
      flavorContainer.addEventListener("mouseenter", handleMouseEnter);
      flavorContainer.addEventListener("mouseleave", handleMouseLeave);

      // Cleanup function
      return () => {
        flavorContainer.removeEventListener("mouseenter", handleMouseEnter);
        flavorContainer.removeEventListener("mouseleave", handleMouseLeave);
      };
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="flex flex-col items-center justify-center relative max-h-[90vh]"
    >
      <img src={bg} alt="" className="size-full" />
      <h2 className="absolute top-4 2xl:text-5xl md:text-4xl text-3xl uppercase font-bold text-white opacity-75">
        {title}
      </h2>
      <img
        ref={productRef}
        src={product}
        alt=""
        className="absolute h-[80%] mt-10"
      />
      <img ref={elementRef} src={elements} alt="" className="absolute -mt-20 2xl:opacity-0 opacity-100" />
    </div>
  );
};

export default FlavorItem;
