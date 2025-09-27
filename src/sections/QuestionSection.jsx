import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import gsap from "gsap";
import { useState } from "react";
import { faqData } from "../constants";

const QuestionSection = () => {
  const [active, setActive] = useState("orders");

  const handleActive = (type) => {
    setActive(type);
  };

  useGSAP(() => {
    const titleSplit = SplitText.create(".question-title", {
      type: "chars",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".question-section",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    tl.from(titleSplit.chars, {
      yPercent: 100,
      stagger: 0.02,
      ease: "circ.inOut",
    });

    const revelTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".question-section",
        start: "center 80%",
        toggleActions: "play none none reverse",
      },
    });

    revelTl.to(".question-text-scroll", {
      duration: 1,
      opacity: 1,
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      ease: "circ.out",
    });
  });

  return (
    <section className="question-section">
      <div className="question-content">
        <div className="overflow-hidden question-text">
          <h1 className="question-title">Frequently asked</h1>
        </div>
        <div
          style={{
            clipPath: "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)",
          }}
          className="question-text-scroll opacity-0"
        >
          <div className="question-subtitle">
            <h1>Questions</h1>
          </div>
        </div>
      </div>

      <div className="question-faq">
        <div className="flex items-center justify-between min-w-[25vw]">
          <button
            className={`question-btn ${active === "orders" ? "" : "active"}`}
            onClick={() => handleActive("orders")}
          >
            Orders
          </button>
          <button
            className={`question-btn ${active === "products" ? "" : "active"}`}
            onClick={() => handleActive("products")}
          >
            Products Questions
          </button>
        </div>
        <div className="question-items-container">
          {active === "orders" ? (
            <div className="question-items-orders">
              {faqData["Tab 1"].map((item, index) => (
                <div key={index} className="question-item">
                  <div className="question-item-title">
                    <h2>{item.question}</h2>
                  </div>
                  <div className="question-item-text">
                    <p>{item.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
             <div className="question-items-products">
              {faqData["Tab 2"].map((item, index) => (
                <div key={index} className="question-item">
                  <div className="question-item-title">
                    <h2>{item.question}</h2>
                  </div>
                  <div className="question-item-text">
                    <p>{item.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default QuestionSection;
