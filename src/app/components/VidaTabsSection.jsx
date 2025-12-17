"use client";

import { useEffect, useRef, useState } from "react";

export default function VidaTabsSection() {
  const tabs = ["onshore", "offshore", "service", "phase2"];
  const [activeTab, setActiveTab] = useState("onshore");
  const currentIndex = useRef(0);
  const autoSlide = useRef(null);

  useEffect(() => {
    startAutoSlide();
    return () => clearInterval(autoSlide.current);
  }, []);

  const nextSlide = () => {
    currentIndex.current = (currentIndex.current + 1) % tabs.length;
    setActiveTab(tabs[currentIndex.current]);
  };

  const startAutoSlide = () => {
    clearInterval(autoSlide.current);
    autoSlide.current = setInterval(nextSlide, 7000);
  };

  const manualTab = (tab) => {
    clearInterval(autoSlide.current);
    setActiveTab(tab);
    currentIndex.current = tabs.indexOf(tab);
    startAutoSlide();
  };

  return (
    <section id="windTabsSection">
      {/* ================= TABS ================= */}
      <div className="tabs-wrapper">
        <button type="button" className={`tab-btn ${activeTab === "onshore" ? "active" : ""}`} onClick={() => manualTab("onshore")}>
          Manufacturing
        </button>
        <button type="button" className={`tab-btn ${activeTab === "offshore" ? "active" : ""}`} onClick={() => manualTab("offshore")}>
          CSSD Solutions
        </button>
        <button type="button" className={`tab-btn ${activeTab === "service" ? "active" : ""}`} onClick={() => manualTab("service")}>
          Services
        </button>
        <button type="button" className={`tab-btn ${activeTab === "phase2" ? "active" : ""}`} onClick={() => manualTab("phase2")}>
          Quality & Compliance
        </button>
      </div>

      {/* ================= CONTENT ================= */}

      <div className={`tab-content ${activeTab === "onshore" ? "show" : ""}`}>
        <div className="text-side">
          <span className="eyebrow">SS 304 / 316L Manufacturing</span>
          <h2>Advanced Hospital Equipment</h2>
          <p>
            VIDA Life Sciences manufactures precision-engineered stainless-steel
            hospital equipment designed for hygiene, durability, and efficiency.
          </p>
          <p>
            Our portfolio includes autoclaves, scrub units, washers, dryers,
            CSSD furniture, and custom hospital solutions.
          </p>
        </div>
        <div className="image-side">
          <img src="/images/hero_01.jpg" alt="Manufacturing" />
        </div>
      </div>

      <div className={`tab-content ${activeTab === "offshore" ? "show" : ""}`}>
        <div className="text-side">
          <span className="eyebrow">Central Sterile Services</span>
          <h2>Complete CSSD Solutions</h2>
          <p>
            We deliver turnkey CSSD solutions covering planning, equipment
            supply, workflow optimization, and installation.
          </p>
          <p>
            Our systems ensure compliance, safety, and smooth sterile operations.
          </p>
        </div>
        <div className="image-side">
          <img src="/images/hero_01.jpg" alt="CSSD Solutions" />
        </div>
      </div>

      <div className={`tab-content ${activeTab === "service" ? "show" : ""}`}>
        <div className="text-side">
          <span className="eyebrow">Lifecycle Support</span>
          <h2>Service & Maintenance</h2>
          <p>
            VIDA offers AMC / CMC programs, preventive maintenance, and rapid
            technical support for uninterrupted hospital operations.
          </p>
          <p>
            Our trained engineers maximize uptime and patient safety.
          </p>
        </div>
        <div className="image-side">
          <img src="/images/hero_01.jpg" alt="Service & Maintenance" />
        </div>
      </div>

      <div className={`tab-content ${activeTab === "phase2" ? "show" : ""}`}>
        <div className="text-side">
          <span className="eyebrow">Global Standards</span>
          <h2>Quality & Compliance</h2>
          <p>
            All VIDA products comply with international healthcare quality and
            safety standards.
          </p>
          <p>
            Continuous R&D ensures long-term reliability and innovation.
          </p>
        </div>
        <div className="image-side">
          <img src="/images/hero_01.jpg" alt="Quality & Compliance" />
        </div>
      </div>

      {/* ================= STYLES ================= */}
      <style jsx>{`
        @import url("https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap");

        #windTabsSection {
          padding: 120px 0 40px;
          background: #fff;
          font-family: "Outfit", sans-serif;
        }

        .tabs-wrapper {
          max-width: 1400px;
          margin: 0 auto 70px;
          display: flex;
          justify-content: center;
          gap: 40px;
          border-bottom: 1px solid #e5e7eb;
          padding-bottom: 14px;
          flex-wrap: wrap;
        }

        .tab-btn {
          background: none;
          border: none;
          font-size: 18px;
          font-weight: 600;
          color: #6b7280;
          padding: 12px 0;
          cursor: pointer;
          position: relative;
          transition: color 0.3s ease;
        }

        .tab-btn::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -14px;
          width: 0%;
          height: 3px;
          background: #111827;
          transition: width 0.35s ease;
        }

        .tab-btn.active {
          color: #111827;
        }

        .tab-btn.active::after {
          width: 100%;
        }

        .tab-content {
          max-width: 1400px;
          margin: auto;
          padding: 60px 0 120px;
          display: none;
          align-items: center;
          gap: 110px;
          opacity: 0;
          transform: translateY(40px);
          transition: 0.6s ease;
        }

        .tab-content.show {
          display: flex;
          opacity: 1;
          transform: translateY(0);
        }

        .text-side {
          width: 46%;
          padding-left: 90px;
        }

        .eyebrow {
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: #6b7280;
          margin-bottom: 14px;
          display: inline-block;
        }

        .text-side h2 {
          font-size: 44px;
          font-weight: 700;
          color: #111827;
          margin-bottom: 22px;
        }

        .text-side p {
          font-size: 17px;
          line-height: 1.7;
          color: #374151;
          margin-bottom: 14px;
        }

        .image-side {
          width: 54%;
        }

        .image-side img {
          width: 100%;
          height: 440px;
          object-fit: cover;
          border-radius: 16px;
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.12);
        }

        @media (max-width: 900px) {
          .tab-content {
            flex-direction: column;
            gap: 40px;
            padding: 40px 20px 80px;
          }

          .text-side,
          .image-side {
            width: 100%;
            padding: 0;
          }

          .image-side img {
            height: 300px;
          }
        }
      `}</style>
    </section>
  );
}
