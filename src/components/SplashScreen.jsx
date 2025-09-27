import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

// Register GSAP plugins
gsap.registerPlugin(DrawSVGPlugin);

const SplashScreen = ({ onComplete }) => {
  const splashRef = useRef(null);
  const logoRef = useRef(null);
  const logoContainerRef = useRef(null);
  const loadingLineRef = useRef(null);
  const percentageRef = useRef(null);
  const [percentage, setPercentage] = useState(0);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        onComplete: () => {
          // Call the onComplete callback after animation finishes
          if (onComplete) {
            setTimeout(onComplete, 500);
          }
        },
      });

      // Set initial states
      gsap.set(logoContainerRef.current, {
        scale: 0,
        rotation: -180,
        opacity: 0,
      });

      gsap.set(".logo-path", {
        drawSVG: "0%",
        opacity: 0,
      });

      gsap.set(loadingLineRef.current, {
        width: "0%",
      });

      gsap.set(percentageRef.current, {
        opacity: 0,
        y: 20,
      });

      // Logo animation with DrawSVG
      tl.to(logoContainerRef.current, {
        scale: 1,
        rotation: 0,
        opacity: 1,
        duration: 0.8,
        ease: "back.out(1.7)",
      })
        // DrawSVG animation for logo paths
        .to(
          ".logo-path",
          {
            drawSVG: "100%",
            opacity: 1,
            duration: 1.5,
            stagger: 0.2,
            ease: "power2.inOut",
          },
          "-=0.4"
        )
        // Percentage fade in
        .to(
          percentageRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
          },
          "-=0.5"
        )
        // Loading progress animation
        .to(
          {},
          {
            duration: 2.5,
            ease: "power2.inOut",
            onUpdate: function () {
              const progress = this.progress() * 100;
              setPercentage(Math.round(progress));

              // Update loading line width
              gsap.set(loadingLineRef.current, {
                width: `${progress}%`,
              });
            },
          }
        )
        // Logo pulse effect
        .to(
          logoRef.current,
          {
            scale: 1.1,
            duration: 0.3,
            ease: "power2.inOut",
            yoyo: true,
            repeat: 1,
          },
          "-=0.5"
        )
        // Final fade out
        .to(
          splashRef.current,
          {
            scale: 1,
            opacity: 0,
            duration: 0.8,
            ease: "power2.inOut",
          },
          "+=0.2"
        );
    },
    { scope: splashRef }
  );

  return (
    <div
      ref={splashRef}
      className="fixed inset-0 z-50 flex flex-col bg-dark-brown"
    >
      {/* Logo - Centered */}
      <div className="flex-1 flex items-center justify-center">
        <img
          ref={logoRef}
          src="/images/nav-logo.svg"
          alt="Logo"
          className="w-24 h-24 md:w-32 md:h-32 object-contain"
        />
      </div>

      {/* Loading Container - Bottom */}
      <div className="pb-16 px-8 flex justify-center">
        <div className="w-64 md:w-80">
          {/* Percentage */}
          <div className="text-center mb-4">
            <span
              ref={percentageRef}
              className="text-2xl md:text-3xl font-bold text-milk"
            >
              {percentage}%
            </span>
          </div>

          {/* Loading Line */}
          <div className="relative w-full h-1 bg-[#faeade]/10 rounded-full overflow-hidden">
            <div
              ref={loadingLineRef}
              className="absolute top-0 left-0 h-full bg-milk-yellow rounded-full transition-all duration-100"
            />
          </div>

          {/* Loading Text */}
          <div className="text-center mt-4">
            <span className="text-sm md:text-base text-milk font-medium">
              Loading...
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
