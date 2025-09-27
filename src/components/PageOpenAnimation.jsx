import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";

const PageOpenAnimation = () => {
  const pageRef = useRef(null);
  const logoRef = useRef(null);

  useGSAP(() => {
    gsap.to(logoRef.current, {
      scale: 2,
      duration: 0.5,
      ease: "power2.out",
    });

    gsap.to(pageRef.current, {
        clipPath: "circle(0% at 50% 50%)",
        duration: 2,
        ease: "power2.inOut",
        delay: 1,
    });
  }, []);

  return (
    <div
      ref={pageRef}
      style={{ clipPath: "circle(100% at 50% 50%)" }}
      className="fixed inset-0 w-screen h-screen bg-dark-brown flex items-center justify-center overflow-hidden z-50"
    >
      {/* Center Logo */}
      <div ref={logoRef} className="flex items-center justify-center">
        <img src="/images/nav-logo.svg" alt="" className="" />
      </div>
    </div>
  );
};

export default PageOpenAnimation;
