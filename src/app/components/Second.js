"use client";

import { useState } from "react";
import "./second.css";

const slidesData = [
  {
    img: "/images/cssd_hero_01.jpg",
    title: "ABOUT VIDA LIFE SCIENCES",
    text: `VIDA Life Sciences is 100% dedicated to the healthcare industry and has been focused on manufacturing and marketing high-quality healthcare equipment since its inception. The company is also a market leader in providing reliable maintenance and repair services for medical equipment.`,
  },
  {
    img: "/images/cssd_hero_02-removebg-preview.png",
    title: "OUR CUSTOMERS",
    text: `Our customers include multi-speciality hospitals, medical professionals and surgeons, as well as medical education institutions. VIDA Life Sciences builds long-term partnerships by understanding the unique needs of every healthcare facility.`,
  },
  {
    img: "/images/final_hero_01.png",
    title: "OUR APPROACH",
    text: `We serve our customers through a strong support ecosystem that includes direct communication, trained technical teams, responsive telephone support staff, and experienced sales representatives, ensuring dependable service at every stage.`,
  },
  {
    img: "/images/missio_vision.jpg",
    title: "OUR GOAL & SERVICES",
    text: `Our primary goal is to support medical professionals with high-quality products, innovative ideas, and dependable solutions. Our featured services include complete hospital solutions, healthcare facility design, event management, and professional consultation.`,
  },
];

export default function Second() {
  const [index, setIndex] = useState(0);
  const total = slidesData.length;

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % total);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + total) % total);
  };

  return (
    <section id="caseSlider">
      {slidesData.map((slide, i) => (
        <div
          key={i}
          className={`case-slide ${i === index ? "active" : ""}`}
        >
          <div className="case-left">
            <img src={slide.img} alt={slide.title} />
          </div>

          <div className="case-right">
            <h1>{slide.title}</h1>
            <p>{slide.text}</p>
          </div>
        </div>
      ))}

      {/* NAVIGATION */}
      <div className="case-nav">
        <button className="nav-btn" onClick={prevSlide}>
          ←
        </button>
        <span id="caseCount">
          {index + 1}/{total}
        </span>
        <button className="nav-btn" onClick={nextSlide}>
          →
        </button>
      </div>
    </section>
  );
}
