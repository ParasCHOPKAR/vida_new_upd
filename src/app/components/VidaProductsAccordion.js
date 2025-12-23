"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export default function WhyChooseUsList() {
  const [hoverItem, setHoverItem] = useState(null);

  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    /* ===== SECTION FADE IN ===== */
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      }
    );

    /* ===== HEADING ANIMATION ===== */
    gsap.fromTo(
      headingRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 85%",
        },
      }
    );

    /* ===== LIST ITEMS STAGGER ===== */
    gsap.fromTo(
      itemRefs.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      }
    );
  }, []);

  const items = [
    {
      title: "End-to-End Healthcare Solutions",
      tag: "Hospital Infrastructure",
      image: "/health_solution.png",
    },
    {
      title: "In-Hospital Manufacturing Excellence",
      tag: "Manufacturing",
      image: "/images/manufacture_in hospital.png",
    },
    {
      title: "Strong Research & Development",
      tag: "Innovation",
      image: "/images/r_and _d.png",
    },
    {
      title: "Trusted by Hospitals Nationwide",
      tag: "Healthcare Network",
      image: "/images/health_network.png",
    },
    {
      title: "After-Sales Support & AMC Services",
      tag: "Service & Support",
      image: "public/images/salse.png",
    },
  ];

  return (
    <section
      ref={sectionRef}
      style={{
        width: "100%",
        background: "#ffffff",
        padding: "120px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ================= WRAPPER ================= */}
      <div
        style={{
          maxWidth: "1500px",
          margin: "0 auto",
          padding: "0 6%",
        }}
      >
        {/* ================= HEADING ================= */}
        <div ref={headingRef} style={{ marginBottom: "70px" }}>
          <h2
            style={{
              fontSize: "44px",
              fontWeight: 800,
              color: "#111827",
            }}
          >
            Why Choose <span style={{ color: "#0071ad" }}>VIDA</span>
          </h2>

          <p
            style={{
              marginTop: "12px",
              fontSize: "17px",
              color: "#4b5563",
              maxWidth: "680px",
              lineHeight: 1.6,
            }}
          >
            Precision-engineered healthcare solutions trusted by hospitals
            for quality, innovation, and long-term performance.
          </p>
        </div>

        {/* ================= LIST ================= */}
        {items.map((item, i) => (
          <div
            key={i}
            ref={(el) => (itemRefs.current[i] = el)}
            onMouseEnter={() => setHoverItem(item)}
            onMouseLeave={() => setHoverItem(null)}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "44px 0",
              borderTop: "1px solid #e5e7eb",
              cursor: "pointer",
              transition: "background 0.25s ease",
              background:
                hoverItem?.title === item.title
                  ? "rgba(0,113,173,0.03)"
                  : "transparent",
            }}
          >
            {/* LEFT TITLE */}
            <h3
              style={{
                fontSize: "32px",
                fontWeight: 700,
                margin: 0,
                color: "#111827",
                maxWidth: "65%",
                lineHeight: 1.3,
              }}
            >
              {item.title}
            </h3>

            {/* RIGHT META */}
            <div style={{ textAlign: "right" }}>
              <p
                style={{
                  margin: 0,
                  fontSize: "13px",
                  letterSpacing: "1px",
                  color: "#111827",
                  fontWeight: 600,
                }}
              >
                VIDA
              </p>
              <p
                style={{
                  marginTop: "2px",
                  fontSize: "13px",
                  color: "#6b7280",
                }}
              >
                {item.tag}
              </p>
            </div>
          </div>
        ))}

        <div style={{ borderTop: "1px solid #e5e7eb" }} />
      </div>

      {/* ================= CENTER-RIGHT HOVER IMAGE ================= */}
      {hoverItem && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            paddingRight: "18%",
            pointerEvents: "none",
            zIndex: 10,
          }}
        >
          <div
            style={{
              width: "320px",
              height: "320px",
              background: "#ffffff",
              borderRadius: "26px",
              boxShadow:
                "0 30px 80px rgba(0,0,0,0.16), 0 0 0 1px rgba(0,113,173,0.08)",
              overflow: "hidden",
              animation: "fadeScale 0.3s ease",
            }}
          >
            <img
              src={hoverItem.image}
              alt=""
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
              }}
            />
          </div>
        </div>
      )}

      {/* ================= ANIMATION ================= */}
      <style>{`
        @keyframes fadeScale {
          from {
            opacity: 0;
            transform: translateX(20px) scale(0.94);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        @media (max-width: 900px) {
          h3 {
            font-size: 24px !important;
          }
          section {
            padding: 90px 0;
          }
        }
      `}</style>
    </section>
  );
}
