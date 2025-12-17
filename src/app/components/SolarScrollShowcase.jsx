"use client";

import React, { useEffect } from "react";
import "./scroll.css";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export default function SolarScrollShowcase() {

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    document.querySelectorAll(".scroll-block").forEach((block) => {
      const mediaWrap = block.querySelector(".scroll-image-wrapper");
      const media = block.querySelector(".scroll-media"); // 👈 video now
      const text = block.querySelector(".scroll-text");

      const direction = block.classList.contains("right-image") ? 40 : -40;

      gsap.timeline({
        scrollTrigger: {
          trigger: block,
          start: "top top",
          end: "+=110%",
          scrub: 1.4,
          pin: true,
          anticipatePin: 1,
        },
      })
        .to(mediaWrap, { xPercent: direction, ease: "power1.out" }, 0)
        .to(media, { scale: 1.08, ease: "power1.out" }, 0)
        .to(text, { opacity: 1, x: 0, ease: "power2.out" }, 0.42);
    });

  }, []);

  return (
    <section id="solarScrollShowcase">

      {/* BLOCK 1 */}
      <div className="scroll-block left-image">
        
        <div className="scroll-image-wrapper">
          <video
            className="scroll-media"
            src="/video/video_01.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
        </div>

        <div className="scroll-text">
          <h2>OUR COMPANY</h2>
          <p>
            At VIDA Life Sciences, we follow a client-centric approach by
            understanding the unique needs of healthcare institutions.
          </p>
          <p>
            Our expert team delivers reliable, compliant, and innovative
            medical equipment solutions with the highest standards of quality.
          </p>
        </div>

      </div>

    </section>
  );
}
