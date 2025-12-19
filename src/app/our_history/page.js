"use client";

import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import "./about.css";
import Footer from "../components/Footer";

export default function AboutPage() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    /* =====================================================
       1. HERO INTRO (fade-up, exact match)
    ===================================================== */
    gsap.from(".hero-badge", {
      y: 20,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
    });

    gsap.from(".main-title", {
      y: 40,
      opacity: 0,
      duration: 1.1,
      delay: 0.15,
      ease: "power3.out",
    });

    gsap.from(".desc-text", {
      y: 30,
      opacity: 0,
      duration: 1,
      delay: 0.3,
      ease: "power3.out",
    });

    /* =====================================================
       2. FLOATING TEXT CARD (20px → 0)
       EXACT MATCH to CSS translateY(20px)
    ===================================================== */
    gsap.utils.toArray(".js-reveal").forEach((card) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 1.3,
          ease: "power4.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
        }
      );
    });

    /* =====================================================
       3. IMAGE ZOOM (scale 1.3 → 1)
       EXACT MATCH to CSS
    ===================================================== */
    gsap.utils.toArray(".js-image-reveal img").forEach((img) => {
      gsap.fromTo(
        img,
        { scale: 1.3 },
        {
          scale: 1,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: img,
            start: "top 90%",
          },
        }
      );
    });

    /* =====================================================
       4. HUGE YEAR PARALLAX (slow, premium)
    ===================================================== */
    gsap.utils.toArray(".huge-year").forEach((year) => {
      gsap.to(year, {
        y: -100,
        ease: "none",
        scrollTrigger: {
          trigger: year,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    /* =====================================================
       5. TIMELINE FILL (scroll synced)
    ===================================================== */
    gsap.to(".track-fill", {
      height: "100%",
      ease: "none",
      scrollTrigger: {
        trigger: ".journey-section",
        start: "top center",
        end: "bottom bottom",
        scrub: true,
      },
    });
  }, []);

  return (
    <>
      {/* ================= HERO ================= */}
      <header className="journey-hero">
        <div className="container hero-container">
          <div className="hero-badge">EST. 2001</div>
          <h1 className="main-title">
            LEGACY OF <br /> LIGHT
          </h1>
          <p className="desc-text">
            From a humble beginning to a global powerhouse. Witness the
            milestones that defined our legacy.
          </p>
        </div>
      </header>

      {/* ================= JOURNEY ================= */}
      <section className="journey-section">
        <div className="container relative">
          {/* Timeline Line */}
          <div className="timeline-track">
            <div className="track-line"></div>
            <div className="track-fill"></div>
          </div>

          <div className="timeline-wrapper">
            {/* 2001 */}
            <div className="timeline-row">
              <div className="row-content">
                <div className="huge-year">2001</div>
                <div className="text-card js-reveal">
                  <h3>FOUNDATION YEAR</h3>
                  <p>
                    Mundra Port started operations, setting the foundation for
                    India's largest private port.
                  </p>
                </div>
              </div>

              <div className="row-image js-image-reveal">
                <div className="img-mask">
                  <img
                    src="/assets/GardenImages.avif"
                    alt="2001 Foundation"
                  />
                </div>
                <div className="img-badge">Inception</div>
              </div>
            </div>

            {/* 2002 */}
            <div className="timeline-row reverse">
              <div className="row-content">
                <div className="huge-year">2002</div>
                <div className="text-card js-reveal">
                  <h3>EXPANSION BEGINS</h3>
                  <p>
                    Port facilities expanded to handle larger vessels and
                    increased trade volume.
                  </p>
                </div>
              </div>

              <div className="row-image js-image-reveal">
                <div className="img-mask">
                  <img src="/assets/Solar.jpg" alt="2002 Expansion" />
                </div>
                <div className="img-badge">Growth</div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
