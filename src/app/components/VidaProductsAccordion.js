"use client";

import React, { useState, useRef } from "react";
import { gsap } from "gsap";

export default function VidaProductsAccordion() {
  const [activeIndex, setActiveIndex] = useState(null);
  const contentRefs = useRef([]);
  const wrapperRefs = useRef([]);
  const iconRefs = useRef([]);

  const colors = {
    text: "#444",
    lightBorder: "#e2e2e2",
  };

  const items = [
    {
      title: "Manufacturer of All Hospital SS 304 / 316L Furniture",
      content: `
• Autoclave Horizontal / Vertical
• All CSSD Equipments
• CSSD Furniture
• Automatic Bed Pan Washer Disinfector
• S/D DD Instrument & Catheter Dryer
• Different types of Scrub Unit
• Endoscopy Dryer / Cabinet
• Baby Wash Sink
• Pigeon Rack
• Swab Count Holder
• Lead Apron Stand
• Dirty Utility Sink
• Inter Locking Pass Box
• Catheter Wash Station
      `,
      image: "/pro_pic/bg_remove_04.png",
    },
    {
      title: "Research & Development",
      content: `
Our continuous R&D ensures innovative, safe, durable, and world-class hospital equipment solutions.
      `,
      image: "/pro_pic/bg_remove_05.png",
    },
    {
      title: "Services",
      content: `
• Equipment Maintenance Workshops
• AMC / CMC
• Healthcare Training
      `,
      image: "/pro_pic/bg_remove_06.png",
    },
    {
      title: "Management & Ownership",
      content: `
Led by experienced leaders, VIDA ensures superior product quality and adherence to global standards.
      `,
      image: "/pro_pic/bg_remove_07.png",
    },
  ];

  const toggleAccordion = (index) => {
    const isOpening = activeIndex !== index;
    setActiveIndex(isOpening ? index : null);

    items.forEach((_, i) => {
      const outer = contentRefs.current[i];
      const inner = wrapperRefs.current[i];
      const icon = iconRefs.current[i];
      if (!outer || !inner) return;

      const height = inner.scrollHeight;

      if (i === index && isOpening) {
        gsap.to(outer, { height, opacity: 1, duration: 0.4 });
        icon.innerHTML = "–";
      } else {
        gsap.to(outer, { height: 0, opacity: 0, duration: 0.35 });
        icon.innerHTML = "+";
      }
    });
  };

  return (
    <section
      style={{
        width: "100%",
        padding: "60px 5%",
        background: "#ffffff",
        color: colors.text,
        display: "flex",
        flexDirection: "column",
        gap: "40px",
      }}
    >
      {/* HEADING */}
      <div>
        <h2
          style={{
            fontSize: "44px",
            fontWeight: 700,
            margin: 0,
            color: colors.text,
          }}
        >
          VIDA Hospital Solutions
        </h2>

        <p
          style={{
            marginTop: "10px",
            fontSize: "18px",
            color: colors.text,
            lineHeight: 1.5,
          }}
        >
          Precision-engineered stainless steel solutions for modern healthcare.
        </p>
      </div>

      {/* GRID */}
      <div
        className="vida-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 0.9fr",
          gap: "60px",
        }}
      >
        {/* LEFT – ACCORDION */}
        <div className="accordion-left">
          {items.map((item, i) => (
            <div
              key={i}
              style={{
                borderBottom: `1px solid ${colors.lightBorder}`,
                padding: "18px 0",
              }}
            >
              <div
                onClick={() => toggleAccordion(i)}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  cursor: "pointer",
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontSize: "18px",
                    fontWeight: 600,
                    color: colors.text,
                    width: "85%",
                  }}
                >
                  {item.title}
                </h3>

                <span
                  ref={(el) => (iconRefs.current[i] = el)}
                  style={{
                    fontSize: "26px",
                    fontWeight: 600,
                    color: colors.text,
                  }}
                >
                  +
                </span>
              </div>

              <div
                ref={(el) => (contentRefs.current[i] = el)}
                style={{ height: 0, opacity: 0, overflow: "hidden" }}
              >
                <div
                  ref={(el) => (wrapperRefs.current[i] = el)}
                  style={{
                    padding: "14px 0",
                    lineHeight: 1.7,
                    fontSize: "16px",
                    whiteSpace: "pre-line",
                  }}
                >
                  {item.content}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT – IMAGE (DESKTOP ONLY) */}
        <div
          className="vida-image-box"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: "75%",      // ✅ UPDATED
              height: "91%",     // ✅ UPDATED
              borderRadius: "18px",
              overflow: "hidden",
            }}
          >
            <img
              src={
                activeIndex !== null
                  ? items[activeIndex].image
                  : items[0].image
              }
              alt="Preview"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
              }}
            />
          </div>
        </div>
      </div>

      {/* RESPONSIVE */}
      <style>{`
        @media (max-width: 992px) {
          .vida-grid {
            grid-template-columns: 1fr;
          }
          .vida-image-box {
            display: none;
          }
        }

        @media (max-width: 600px) {
          h2 { font-size: 30px !important; }
          p { font-size: 15px !important; }
          h3 { font-size: 16px !important; }
        }
      `}</style>
    </section>
  );
}
