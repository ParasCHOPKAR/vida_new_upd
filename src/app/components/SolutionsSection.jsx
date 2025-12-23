"use client";

import { useState } from "react";

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      q: "What is a CSSD and why is it important?",
      a: "CSSD (Central Sterile Services Department) ensures proper cleaning, disinfection, sterilization, and storage of medical instruments, reducing infection risks and improving patient safety.",
    },
    {
      q: "Does VIDA provide turnkey CSSD solutions?",
      a: "Yes, VIDA offers end-to-end CSSD solutions including planning, workflow design, equipment manufacturing, installation, validation, and training.",
    },
    {
      q: "Are VIDA sterilizers compliant with international standards?",
      a: "All VIDA sterilizers are manufactured using SS 304 / SS 316, PLC automation, and comply with hospital safety and sterilization standards.",
    },
    {
      q: "Do you offer AMC and after-sales support?",
      a: "Yes, VIDA provides comprehensive AMC / CMC services, preventive maintenance, calibration support, and emergency breakdown services.",
    },
    {
      q: "Can equipment be customized as per hospital layout?",
      a: "Absolutely. VIDA specializes in customized hospital and CSSD equipment tailored to site conditions and workflow requirements.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="solutions">
      <div className="layout">

        {/* IMAGE SIDE */}
        <div className="imageCol">
          <img src="/images/hero_01.jpg" alt="Healthcare Professionals" />
          <span className="halfCircle" />
        </div>

        {/* FAQ CONTENT */}
        <div className="contentCol">
          <div className="faqWrap">
            <span className="smallTitle">FAQs</span>
            <h2>Frequently Asked Questions</h2>

            <ul>
              {faqs.map((item, i) => {
                const isOpen = activeIndex === i;

                return (
                  <li key={i} className={`faqItem ${isOpen ? "open" : ""}`}>
                    
                    {/* QUESTION ROW */}
                    <div className="question">
                      <span className="questionText">{item.q}</span>

                      {/* ONLY ICON IS CLICKABLE */}
                      <button
                        type="button"
                        className="iconBtn"
                        onClick={() => toggleFAQ(i)}
                        aria-expanded={isOpen}
                      >
                        {isOpen ? "−" : "+"}
                      </button>
                    </div>

                    {/* ANSWER */}
                    <div className="answer">
                      <p>{item.a}</p>
                    </div>

                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* STYLES */}
      <style jsx>{`
        .solutions {
          background: #efe9e6;
          overflow: hidden;
        }

        .layout {
          display: grid;
          grid-template-columns: 48% 52%;
          min-height: 92vh;
        }

        .imageCol {
          position: relative;
          overflow: hidden;
        }

        .imageCol img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .halfCircle {
          position: absolute;
          top: 50%;
          right: -45%;
          width: 90%;
          height: 120%;
          background: #efe9e6;
          border-radius: 50%;
          transform: translateY(-50%);
          pointer-events: none;
        }

        .contentCol {
          display: flex;
          align-items: center;
          padding: 0 160px 0 90px;
        }

        .faqWrap {
          width: 100%;
        }

        .smallTitle {
          font-size: 13px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #6b7280;
        }

        .faqWrap h2 {
          font-size: 42px;
          margin: 14px 0 40px;
          color: #111827;
        }

        ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .faqItem {
          border-bottom: 1px solid #bdb5ae;
          padding: 22px 0;
        }

        .question {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
        }

        .questionText {
          font-size: 18px;
          font-weight: 600;
          color: #1f2937;
        }

        /* ✅ ICON BUTTON (FIX) */
        .iconBtn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid #1f2937;
          background: transparent;
          font-size: 22px;
          line-height: 1;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .iconBtn:hover {
          background: #1f2937;
          color: #ffffff;
        }

        /* ANSWER */
        .answer {
          max-height: 0;
          overflow: hidden;
          opacity: 0;
          transition: max-height 0.45s ease, opacity 0.3s ease;
        }

        .faqItem.open .answer {
          max-height: 500px;
          opacity: 1;
        }

        .answer p {
          margin-top: 14px;
          font-size: 16px;
          line-height: 1.7;
          color: #374151;
        }

        @media (max-width: 1100px) {
          .layout {
            grid-template-columns: 1fr;
          }

          .halfCircle {
            display: none;
          }

          .contentCol {
            padding: 80px 40px;
          }

          .faqWrap h2 {
            font-size: 32px;
          }
        }
      `}</style>
    </section>
  );
}
