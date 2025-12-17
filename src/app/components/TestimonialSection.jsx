"use client";

import React, { useState } from "react";
import "./testimonial.css";

export default function TestimonialSection() {

  const testimonials = [
    {
      rating: 5,
      text: "VIDA Life Sciences has consistently delivered medical equipment of exceptional quality. Their dedication to healthcare innovation is outstanding.",
      name: "Dr. Meera Patil",
      position: "Cardiologist, Apollo Hospitals",
    },
    {
      rating: 5,
      text: "Their service team is extremely professional. Prompt installation, clear guidance, and unmatched support.",
      name: "Dr. Arvind Kumar",
      position: "Medical Director, Fortis",
    },
    {
      rating: 5,
      text: "VIDA's surgical equipment significantly improved efficiency in our OT. Highly recommended for hospitals looking for high-quality products.",
      name: "Dr. Sana Sheikh",
      position: "Surgeon, Global Hospitals",
    },
    {
      rating: 5,
      text: "We rely on VIDA for all our biomedical requirements. Their equipment quality and after-sales service are exceptional.",
      name: "Dr. Rajesh Goyal",
      position: "Dean, LTMG Medical College",
    },
    {
      rating: 5,
      text: "The best part about VIDA is their transparency, product knowledge, and competitive pricing. A trusted partner in our hospital setup.",
      name: "Dr. Nandini Rao",
      position: "Hospital Administrator, SevenHills",
    },
    {
      rating: 5,
      text: "Reliable, affordable, and top-tier quality. VIDA's equipment performance exceeded our expectations.",
      name: "Dr. Anil Bhagat",
      position: "Orthopedic Surgeon, DY Patil Hospital",
    },
  ];

  const [index, setIndex] = useState(1);

  const prev = () => setIndex((index - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((index + 1) % testimonials.length);

  return (
    <section className="testimonial-section">

      {/* HEADING */}
      <h3 
        className="testi-title"
        style={{
          fontSize: "48px",
          fontWeight: "700",
          fontFamily: "Outfit, sans-serif",
          color: "#000",
          marginBottom: "40px",
          textAlign: "center"
        }}
      >
        WHAT OUR <span style={{ color: "#0a5cff" }}>CLIENTS SAY</span>
      </h3>

      <p className="testi-subtitle">
        Trusted by leading hospitals, medical professionals, and healthcare institutions across India.
      </p>

      <div className="testimonial-wrapper">
        {testimonials.map((item, i) => {
          const position =
            i === index
              ? "active-card"
              : i === (index - 1 + testimonials.length) % testimonials.length
              ? "left-card"
              : i === (index + 1) % testimonials.length
              ? "right-card"
              : "hidden-card";

          return (
            <div className={`testimonial-card ${position}`} key={i}>
              <div className="stars">{"★".repeat(item.rating)}</div>
              <p className="testi-text">{item.text}</p>
              <h4 className="testi-name">{item.name}</h4>
              <p className="testi-pos">{item.position}</p>
            </div>
          );
        })}
      </div>

      <div className="testi-buttons">
        <button onClick={prev} className="testi-btn arrow-left">←</button>
        <button onClick={next} className="testi-btn arrow-right">→</button>
      </div>

    </section>
  );
}
