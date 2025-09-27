import { useGSAP } from "@gsap/react";
import ClipPathTitle from "../components/ClipPathTitle";
import { BenefitData as data } from "../constants";
import gsap from "gsap";
import VideoPinSection from "../components/VideoPinSection";
import { SplitText } from "gsap/all";

const BenefitSection = () => {
  useGSAP(() => {
    const SplitParagraph = SplitText.create(".first-paragraph", {
      type: "lines,words,chars",
      linesClass: "paragraph-line",
    });

    const revelTl = gsap.timeline({
      delay: 1,
      scrollTrigger: {
        trigger: ".benefit-section",
        start: "top 60%",
        end: "top top",
        scrub: 1.5,
      },
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".benefit-section",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    tl.from(SplitParagraph.lines, {
      yPercent: 100,
      opacity: 0,
      duration: 1,
      ease: "power2.out",
      stagger: 0.2,
    });



    revelTl
      .to(".benefit-section .first-title", {
        duration: 1,
        opacity: 1,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "circ.out",
      })
      .to(".benefit-section .second-title", {
        duration: 1,
        opacity: 1,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "circ.out",
      })
      .to(".benefit-section .third-title", {
        duration: 1,
        opacity: 1,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "circ.out",
      })
      .to(".benefit-section .fourth-title", {
        duration: 1,
        opacity: 1,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "circ.out",
      });
  });

  return (
    <section className="benefit-section">
      <div className="container mx-auto pt-20">
        <div className="col-center">
          <p className="first-paragraph">
            {data.paragraph} <br />
            {data.paragraph_br}
          </p>

          <div className="mt-20 col-center">
            {data.benefits.map((benefit, index) => (
              <ClipPathTitle
                key={index}
                title={benefit.title}
                color={benefit.color}
                bg={benefit.bg}
                className={benefit.className}
                borderColor={benefit.borderColor}
              />
            ))}
          </div>

          <div className="md:mt-0 mt-10">
            <p>And much more ...</p>
          </div>
        </div>
      </div>

      <div className="relative overlay-box">
        <VideoPinSection />
      </div>
    </section>
  );
};

export default BenefitSection;
