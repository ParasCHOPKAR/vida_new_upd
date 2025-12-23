"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ProductsStackSection() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const leftContentRef = useRef(null);

  useEffect(() => {
    const cards = cardsRef.current;
    const totalCards = cards.length;

    // 1. Initial State: Stack cards on top of each other
    cards.forEach((card, i) => {
      gsap.set(card, {
        zIndex: totalCards - i, // Card 01 (index 0) gets highest z-index
        transformOrigin: "center bottom",
      });
    });

    // 2. Master Timeline for the pinning and stacking
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: `+=${totalCards * 100}%`, // Scroll length based on card count
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      },
    });

    // 3. Animation: Slide the current card UP to reveal the one beneath
    cards.forEach((card, i) => {
      // We don't need to animate the very last card away
      if (i < totalCards - 1) {
        tl.to(card, {
          yPercent: -130,     // Fly the card up out of the frame
          rotation: -5,       // Slight tilt for organic feel
          opacity: 0,         // Fade out
          ease: "power1.inOut",
        }, i);                // Each card starts 1 unit after the previous
      }
    });

    // 4. Left Content Fade-in
    gsap.fromTo(
      leftContentRef.current.children,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.1,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "top 20%",
          scrub: false, // Make this a one-time entrance
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  const products = [
    { no: "01", title: "CSSD Equipments", img: "/pro_pic/about_07.jpg" },
    { no: "02", title: "CSSD SS Furniture", img: "/pro_pic/about_02.jpg" },
    { no: "03", title: "Automatic Bed Pan Washer Disinfector", img: "/pro_pic/about_03.jpg" },
    { no: "04", title: "Manual Bed Pan Washer Disinfector", img: "/pro_pic/about_07.jpg" },
    { no: "05", title: "Hospital SS Furniture", img: "/pro_pic/about_02.jpg" },
    { no: "06", title: "Horizontal Autoclave", img: "/pro_pic/about_06.jpg" },
    { no: "07", title: "E.T.O. Sterilizer", img: "/pro_pic/about_07.jpg" },
    { no: "08", title: "CSSD Project", img: "/pro_pic/about_07.jpg" },
  ];

  return (
    <section ref={sectionRef} className="products-section">
      <div className="products-container">
        {/* ================= LEFT CONTENT ================= */}
        <div ref={leftContentRef} className="products-left">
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

      <a href="/contact">
  <button className="contact-btn">CONTACT US TODAY</button>
</a>

        </div>

        {/* ================= RIGHT STACK ================= */}
        <div className="products-right">
          {products.map((item, i) => (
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
          height: 100vh;
          display: flex;
          align-items: center;
          color: #ffffff;
          overflow: hidden;
        }

        .products-container {
          max-width: 1400px;
          width: 100%;
          margin: auto;
          padding: 0 6%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        /* LEFT CONTENT */
        .small-title {
          font-size: 14px;
          letter-spacing: 2px;
          color: #a0aec0;
        }

        .products-left h2 {
          font-size: 48px;
          line-height: 1.1;
          margin: 20px 0;
          font-weight: 700;
        }

        .products-left p {
          font-size: 18px;
          max-width: 450px;
          line-height: 1.6;
          color: #cbd5e0;
        }

        .contact-btn {
          margin-top: 40px;
          width: 140px;
          height: 140px;
          border-radius: 50%;
          background: #ffffff;
          color: #0b2a45;
          border: none;
          font-weight: 700;
          font-size: 12px;
          cursor: pointer;
          transition: transform 0.3s ease;
        }

        .contact-btn:hover {
          transform: scale(1.1);
        }

        /* RIGHT STACK */
        .products-right {
          position: relative;
          height: 550px; /* Adjust based on your card height */
          width: 100%;
        }

        .product-card {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: #ffffff;
          border-radius: 32px;
          padding: 40px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.3);
          color: #1a202c;
          will-change: transform, opacity;
        }

        .card-no {
          font-size: 16px;
          font-weight: 600;
          color: #718096;
        }

        .product-card h3 {
          font-size: 32px;
          margin: 15px 0 30px;
          font-weight: 700;
          line-height: 1.2;
        }

        .card-image {
          width: 100%;
          height: 300px;
          overflow: hidden;
          border-radius: 20px;
        }

        .card-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        @media (max-width: 1024px) {
          .products-container {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .products-left p { margin: auto; }
          .products-right { height: 450px; }
          .contact-btn { margin: 30px auto; }
        }
      `}</style>
    </section>
  );
}