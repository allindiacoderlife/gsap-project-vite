import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { Element } from "react-scroll";

const ContactSection = () => {
  useGSAP(() => {
    const titleSplit = SplitText.create(".contact-container h1", {
      type: "chars",
    });

    const paragraphSplit = SplitText.create(".contact-content p", {
      type: "words, lines",
      linesClass: "paragraph-line",
    });

    const tl = gsap.timeline({
      deplay: 1,
    });

    tl.from(titleSplit.chars, {
      yPercent: 200,
      stagger: 0.05,
      ease: "power2.out",
    }).from(
      paragraphSplit.words,
      {
        yPercent: 200,
        stagger: 0.02,
        ease: "power1.out",
      },
      "-=0.5"
    );
  });

  return (
    <Element name="Contact">
      <section className="contact-section">
        {/* Background Image */}
        <div className="contact-bg">
          <img src="/images/contact-bg.webp" alt="contact-bg" />
        </div>

        {/* Content Container */}
        <div className="contact-container">
          {/* Contact Content */}
          <div className="contact-content">
            <div className="overflow-hidden">
              <h1 className="general-title">
                GET IN
                <br />
                TOUCH
              </h1>
            </div>

            <div className="space-y-6">
              <p>
                We love to hear from you. Reach out with comments, questions and
                feedback. Our lovely team will reply as quickly as we can.
              </p>

              <p>Feel free to shoot us an email contact@SPYLT.com</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-wrapper">
            <div className="form-title">
              <h2>
                DON'T BE SHY.
                <br />
                HIT US UP AND WE'LL GET BACK TO YOU!
              </h2>
            </div>

            <form className="space-y-8">
              {/* Name and Email Row */}
              <div className="form-grid-2">
                <div className="form-field">
                  <input type="text" placeholder="Full name" />
                </div>
                <div className="form-field">
                  <input type="email" placeholder="Email address" />
                </div>
              </div>

              {/* Subject and Order Number Row */}
              <div className="form-grid-2">
                <div className="form-field">
                  <select name="subject">
                    <option value="">Subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="order">Order Issue</option>
                    <option value="feedback">Feedback</option>
                    <option value="partnership">Partnership</option>
                  </select>
                </div>
                <div className="form-field">
                  <input type="text" placeholder="Order number (optional)" />
                </div>
              </div>

              {/* Message Field */}
              <div className="form-field">
                <textarea placeholder="Message" rows="6"></textarea>
              </div>

              {/* Submit Button */}
              <div className="flex-center">
                <button type="submit" className="submit-btn">
                  SUBMIT
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </Element>
  );
};

export default ContactSection;
