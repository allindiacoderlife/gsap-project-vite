import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { useMediaQuery } from "react-responsive";
import { footerData as data } from "../constants";
import { useRef } from "react";

const FooterSection = () => {
  const videoRef = useRef(null);
  
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  useGSAP(() => {
    const textSplit = SplitText.create(".split-text", {
      type: "chars",
    });

    const tl = gsap.timeline({
      delay: 1,
      scrollTrigger: {
        trigger: ".footer-section",
        start: "20% center",
        toggleActions: "play none none reverse",
      },
    });

    tl.from(textSplit.chars, {
      yPercent: 300,
      stagger: 0.02,
      ease: "power1.inOut",
    });

    const videoTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".footer-section",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
    videoTl.to(".footer-section video", {
      yPercent: -20,
      ease: "none",
    });

    // Video play/pause trigger based on scroll
    if (videoRef.current) {
      gsap.timeline({
        scrollTrigger: {
          trigger: ".footer-section",
          start: "top center",
          end: "bottom center",
          onEnter: () => {
            videoRef.current?.play();
          },
          onLeave: () => {
            videoRef.current?.pause();
          },
          onEnterBack: () => {
            videoRef.current?.play();
          },
          onLeaveBack: () => {
            videoRef.current?.pause();
          },
        },
      });
    }
  });

  return (
    <section className="footer-section">
      <img
        src="/images/footer-dip.png"
        alt=""
        className="w-full object-cover -translate-y-1"
      />

      <div className="2xl:h-[110dvh] relative md:pt-[20vh] pt-[10vh]">
        <div className="overflow-hidden z-10">
          <h1 className="general-title text-center text-milk py-5 split-text">
            {data.title}
          </h1>
        </div>

        {isMobile ? (
          <img
            src="/images/footer-drink.png"
            className="absolute top-0 object-contain"
          />
        ) : (
          <video
            ref={videoRef}
            src="/videos/splash.mp4"
            playsInline
            muted
            className="absolute top-0 object-contain mix-blend-lighten z-20"
          />
        )}

        <div className="flex-center gap-5 relative z-10 md:mt-20 mt-5">
          {data.socialLinks.map((item, index) => (
            <div key={index} className="social-btn">
              <img src={item.src} alt={item.alt} />
            </div>
          ))}
        </div>

        <div className="mt-40 md:px-10 px-5 flex gap-10 md:flex-row flex-col justify-between text-milk font-paragraph md:text-lg font-medium">
          <div className="flex items-center md:gap-16 gap-5">
            <div>
              <p>{data.companyLinks[0].label}</p>
            </div>
            <div>
              <p>{data.companyLinks[1].label}</p>
              <p>{data.companyLinks[2].label}</p>
              <p>{data.companyLinks[3].label}</p>
            </div>
            <div>
              <p>{data.companyLinks[4].label}</p>
              <p>{data.companyLinks[5].label}</p>
              <p>{data.companyLinks[6].label}</p>
            </div>
          </div>

          <div className="md:max-w-lg">
            <p>{data.newsletterText}</p>
            <div className="flex justify-between items-center border-b border-[#D9D9D9] py-5 md:mt-10">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full placeholder:font-sans placeholder:text-[#999999]"
              />
              <img src="/images/arrow.svg" alt="arrow" />
            </div>
          </div>
        </div>

        <div className="copyright-box">
          {/* The final row with copyright and legal links. */}
          <p>{data.copyright}</p>
          {data.legalLinks.map((item, index) => (
            <div key={index} className="flex items-center gap-7">
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FooterSection;
