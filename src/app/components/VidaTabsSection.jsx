  "use client";

  import { useEffect, useRef, useState } from "react";

  export default function VidaTabsSection() {
    const tabs = ["manufacturing", "cssd", "services", "quality"];
    const [activeTab, setActiveTab] = useState("manufacturing");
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
      <section id="vidaTabsSection">
        {/* ================= TABS ================= */}
        <div className="tabs-wrapper">
          <button className={`tab-btn ${activeTab === "manufacturing" ? "active" : ""}`} onClick={() => manualTab("manufacturing")}>
            Manufacturing
          </button>
          <button className={`tab-btn ${activeTab === "cssd" ? "active" : ""}`} onClick={() => manualTab("cssd")}>
            CSSD Solutions
          </button>
          <button className={`tab-btn ${activeTab === "services" ? "active" : ""}`} onClick={() => manualTab("services")}>
            Services
          </button>
          <button className={`tab-btn ${activeTab === "quality" ? "active" : ""}`} onClick={() => manualTab("quality")}>
            Quality & Compliance
          </button>
        </div>

        {/* ================= TAB 1 ================= */}
        <div className={`tab-content ${activeTab === "manufacturing" ? "show" : ""}`}>
          <div className="text-side">
            <span className="eyebrow">In-House Manufacturing</span>
            <h2>Advanced Hospital & CSSD Equipment</h2>

            <ul className="list">
              <li>Fully Automatic Horizontal Steam Sterilizers (Single / Double Door)</li>
              <li>High-Speed Steam Sterilizers</li>
              <li>E.T.O. Sterilizers (Fully Automatic)</li>
              <li>Washer Disinfectors with Dryer</li>
              <li>Automatic & Manual Bed Pan Washer Disinfectors</li>
              <li>Ultrasonic Cleaners & Drying Cabinets</li>
              <li>Class-B Autoclaves</li>
              <li>Heat Sealing Machines</li>
            </ul>

            <p>
              All equipment is precision-engineered using SS 304 / SS 316,
              argon-arc welding, PLC automation, and validated safety systems.
            </p>
          </div>

          <div className="image-side">
            <img src="/images/tab_01.png" alt="Manufacturing" />
          </div>
        </div>

        {/* ================= TAB 2 ================= */}
        <div className={`tab-content ${activeTab === "cssd" ? "show" : ""}`}>
          <div className="text-side">
            <span className="eyebrow">Turnkey CSSD</span>
            <h2>Complete CSSD Infrastructure</h2>

            <ul className="list">
              <li>CSSD Planning & Workflow Design</li>
              <li>Steam Sterilizers & Washer Disinfectors</li>
              <li>Pass Boxes & Transfer Trolleys</li>
              <li>SS Work Tables, Packing Tables & Storage Racks</li>
              <li>Instrument Trays, Linen Trays & Sterilizing Boxes</li>
              <li>Scrub Stations (Sensor / Elbow / Foot Operated)</li>
            </ul>

            <p>
              Our CSSD solutions ensure unidirectional workflow,
              infection control, and regulatory compliance.
            </p>
          </div>

          <div className="image-side">
            <img src="/images/tab_02.png" alt="CSSD Solutions" />
          </div>
        </div>

        {/* ================= TAB 3 ================= */}
        <div className={`tab-content ${activeTab === "services" ? "show" : ""}`}>
          <div className="text-side">
            <span className="eyebrow">Lifecycle Support</span>
            <h2>After-Sales Support & AMC Services</h2>

            <ul className="list">
              <li>AMC / CMC Contracts</li>
              <li>Preventive Maintenance</li>
              <li>Breakdown & Emergency Support</li>
              <li>Spare Parts Management</li>
              <li>Calibration & Validation Assistance</li>
              <li>Operator Training & Documentation</li>
            </ul>

            <p>
              Our trained service engineers ensure maximum uptime,
              operational safety, and uninterrupted hospital services.
            </p>
          </div>

          <div className="image-side">
            <img src="/images/tab_03.png" alt="Service Support" />
          </div>
        </div>

        {/* ================= TAB 4 ================= */}
        <div className={`tab-content ${activeTab === "quality" ? "show" : ""}`}>
          <div className="text-side">
            <span className="eyebrow">Standards & Safety</span>
            <h2>Quality, Automation & Compliance</h2>

            <ul className="list">
              <li>PLC-Based Automation with Touch HMI</li>
              <li>Thermal Printers & Data Logging</li>
              <li>Bowie-Dick, Vacuum Leak & Validation Cycles</li>
              <li>Pressure, Temperature & Door Safety Interlocks</li>
              <li>SS 304 / SS 316 Construction</li>
              <li>Continuous In-House R&D</li>
            </ul>

            <p>
              Every VIDA product is built for reliability,
              traceability, and long-term compliance.
            </p>
          </div>

          <div className="image-side">
            <img src="/images/tab_04.png" alt="Quality & Compliance" />
          </div>
        </div>

        {/* ================= STYLES ================= */}
<style jsx>{`
  @import url("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Inter:wght@400;500;600&display=swap");

  #vidaTabsSection {
    padding: 120px 0 80px;
    background: #ffffff;
    font-family: "Inter", sans-serif;
  }

  /* ================= TABS ================= */
  .tabs-wrapper {
    max-width: 1400px;
    margin: 0 auto 90px;
    display: flex;
    justify-content: center;
    gap: 48px;
    border-bottom: 1px solid #e5e7eb;
    padding-bottom: 18px;
    flex-wrap: wrap;
  }

  .tab-btn {
    background: none;
    border: none;
    font-size: 17px;
    font-weight: 600;
    color: #6b7280;
    cursor: pointer;
    position: relative;
    font-family: "Inter", sans-serif;
    padding-bottom: 6px;
  }

  .tab-btn::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -18px;
    width: 0%;
    height: 2px;
    background: #0b5fa5;
    transition: width 0.35s ease;
  }

  .tab-btn.active {
    color: #0b5fa5;
  }

  .tab-btn.active::after {
    width: 100%;
  }

  /* ================= CONTENT ================= */
  .tab-content {
    max-width: 1400px;
    margin: auto;
    padding: 40px 0 120px;
    display: none;
    align-items: center;
    gap: 110px;
    opacity: 0;
    transform: translateY(40px);
    transition: 0.7s ease;
  }

  .tab-content.show {
    display: flex;
    opacity: 1;
    transform: translateY(0);
  }

  /* ================= TEXT ================= */
  .text-side {
    width: 46%;
    padding-left: 90px;
  }

  .eyebrow {
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 1.4px;
    text-transform: uppercase;
    color: #6b7280;
    margin-bottom: 16px;
    display: inline-block;
  }

  .text-side h2 {
    font-family: "Playfair Display", serif;
    font-size: 42px;
    font-weight: 600;
    color: #0f172a;
    margin-bottom: 26px;
    line-height: 1.25;
  }

  .text-side p {
    font-size: 16px;
    line-height: 1.8;
    color: #374151;
    margin-top: 18px;
    max-width: 520px;
  }

  .list {
    margin: 18px 0 24px;
    padding-left: 0;
    list-style: none;
  }

  .list li {
    font-size: 15.5px;
    line-height: 1.9;
    color: #374151;
    position: relative;
    padding-left: 18px;
  }

  .list li::before {
    content: "—";
    position: absolute;
    left: 0;
    color: #0b5fa5;
  }

  /* ================= IMAGE ================= */
  .image-side {
    width: 54%;
  }

  .image-side img {
    width: 100%;
    height: 460px;
    object-fit: cover;
    border-radius: 20px;
    box-shadow: 0 30px 60px rgba(15, 23, 42, 0.15);
  }

  /* ================= MOBILE ================= */
  @media (max-width: 900px) {
    .tab-content {
      flex-direction: column;
      gap: 50px;
      padding: 30px 20px 80px;
    }

    .text-side,
    .image-side {
      width: 100%;
      padding: 0;
    }

    .text-side h2 {
      font-size: 34px;
    }

    .image-side img {
      height: 320px;
    }
  }
`}</style>

      </section>
    );
  }
