"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ProductsStackSection() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const cards = cardsRef.current;

    /* ===== CLEANUP ===== */
    ScrollTrigger.getAll().forEach((st) => st.kill());
    gsap.killTweensOf(cards);

    /* ===== INITIAL STACK (BOTTOM → TOP) ===== */
    cards.forEach((card, i) => {
      gsap.set(card, {
        y: 80,
        scale: 0.96,
        opacity: i === 0 ? 1 : 0,
        zIndex: i + 1, // newer cards come on top
      });
    });

    /* ===== MASTER TIMELINE ===== */
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: `+=${cards.length * 450}`,
        scrub: true,
        pin: true,
        anticipatePin: 1,
      },
    });

    /* ===== STACK ANIMATION ===== */
    cards.forEach((card, i) => {
      tl.to(
        card,
        {
          y: 0,
          scale: 1,
          opacity: 1,
          ease: "power3.out",
        },
        i
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="products-section">
      <div className="products-container">

        {/* ================= LEFT CONTENT ================= */}
        <div className="products-left">
          <span className="small-title">OUR PRODUCTS</span>

          <h2>
            Advanced CSSD & <br />
            <span>Hospital Solutions</span>
          </h2>

          <p>
            We manufacture and deliver world-class CSSD equipment and hospital
            furniture designed for safety, compliance, durability, and long-term
            performance.
          </p>

          <button className="contact-btn">CONTACT US TODAY</button>
        </div>

        {/* ================= RIGHT STACK ================= */}
        <div className="products-right">
          {[
            { no: "01", title: "CSSD Equipments", img: "/images/cssd-equipment.jpg" },
            { no: "02", title: "CSSD SS Furniture", img: "/images/cssd-ss-furniture.jpg" },
            { no: "03", title: "Automatic Bed Pan Washer Disinfector", img: "/images/auto-bedpan.jpg" },
            { no: "04", title: "Manual Bed Pan Washer Disinfector", img: "/images/manual-bedpan.jpg" },
            { no: "05", title: "Hospital SS Furniture", img: "/images/hospital-ss-furniture.jpg" },
            { no: "06", title: "Horizontal Autoclave", img: "/images/horizontal-autoclave.jpg" },
            { no: "07", title: "E.T.O. Sterilizer", img: "/images/eto-sterilizer.jpg" },
            { no: "08", title: "CSSD Project", img: "/images/cssd-project.jpg" },
          ].map((item, i) => (
            <div
              key={i}
              ref={(el) => (cardsRef.current[i] = el)}
              className="product-card"
            >
              <span className="card-no">{item.no}</span>
              <h3>{item.title}</h3>

              <div className="card-image">
                <img src={item.img} alt={item.title} />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* ================= STYLES ================= */}
      <style>{`
        .products-section {
          background: #0b2a45;
          min-height: 100vh;
          display: flex;
          align-items: center;
          color: #ffffff;
          overflow: hidden;
        }

        .products-container {
          max-width: 1500px;
          margin: auto;
          padding: 0 6%;
          display: grid;
          grid-template-columns: 1fr 1.35fr;
          gap: 110px;
          align-items: center;
        }

        /* LEFT */
        .small-title {
          font-size: 14px;
          letter-spacing: 2px;
          opacity: 0.85;
        }

        .products-left h2 {
          font-size: 46px;
          line-height: 1.15;
          margin: 22px 0;
        }

        .products-left p {
          font-size: 16px;
          max-width: 430px;
          line-height: 1.7;
          opacity: 0.9;
        }

        .contact-btn {
          margin-top: 36px;
          width: 150px;
          height: 150px;
          border-radius: 50%;
          background: #ffffff;
          color: #0b2a45;
          border: none;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.3s ease;
        }

        .contact-btn:hover {
          transform: scale(1.05);
        }

        /* RIGHT */
        .products-right {
          position: relative;
          height: 540px;
        }

        .product-card {
          position: absolute;
          inset: 0;
          background: #ffffff;
          border-radius: 28px;
          padding: 38px;
          box-shadow: 0 40px 90px rgba(0,0,0,0.25);
          transform-origin: top center;
        }

        .card-no {
          font-size: 14px;
          color: #666;
        }

        .product-card h3 {
          font-size: 28px;
          margin: 12px 0 24px;
          color: #111;
        }

        .card-image img {
          width: 100%;
          border-radius: 18px;
          object-fit: cover;
        }

        @media (max-width: 900px) {
          .products-container {
            grid-template-columns: 1fr;
          }

          .products-right {
            height: 380px;
          }
        }
      `}</style>
    </section>
  );
}
