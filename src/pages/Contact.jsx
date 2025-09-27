import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollSmoother, ScrollTrigger } from "gsap/all";
import FooterSection from "../sections/FooterSection";
import ContactSection from "../sections/ContactSection";
import QuestionSection from "../sections/QuestionSection";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
const Contact = () => {
  useGSAP(() => {
    ScrollSmoother.create({
      smooth: 3,
      effects: true,
    });
  });

  return (
    <main>
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <ContactSection/>
          <QuestionSection/>
          <FooterSection />
        </div>
      </div>
    </main>
  );
};

export default Contact;
