"use client";

export default function IndiaPresenceSection() {
  return (
    <section className="india-section">

      {/* ================= TOP FEATURES ================= */}
      <div className="features">
        {[
          {
            icon: "/images/exprience.png",
            title: "Over 15+ Years Experience",
            text: "VIDA Life Sciences brings deep expertise in healthcare equipment, CSSD solutions, and hospital infrastructure across India.",
          },
          {
            icon: "/images/one_stop.png",
            title: "One Stop Healthcare Partner",
            text: "From CSSD equipment to hospital SS furniture and turnkey projects, VIDA delivers end-to-end solutions.",
          },
          {
            icon: "/images/Customer_Success_Focus_02.png",
            title: "Customer Success Focus",
            text: "Dedicated service, installation, validation, and AMC support ensuring long-term customer satisfaction.",
          },
          {
            icon: "/images/delivrey_01.png",
            title: "Reliable Pan-India Delivery",
            text: "Strong logistics and service network ensuring safe, timely delivery across major Indian cities.",
          },
        ].map((item, i) => (
          <div key={i} className="feature-card">
            <img src={item.icon} alt={item.title} />
            <h4>{item.title}</h4>
            <p>{item.text}</p>
          </div>
        ))}
      </div>

      {/* ================= INDIA PRESENCE ================= */}
      <div className="presence">
        <div className="left">
          <h2>Pan-India Presence</h2>
          <p>
            VIDA Life Sciences has established a strong footprint across India
            with installations, service support, and project executions in
            multiple states. Our experienced engineers and partners ensure
            responsive service for hospitals, laboratories, and healthcare
            institutions nationwide.
          </p>

          <button className="cta">Get in touch</button>
        </div>

        <div className="right">
          <img
            src="./images/india_01.png"
            alt="VIDA India Presence"
            className="map"
          />

          {/* LOCATION PINS */}
       
        </div>
      </div>

      {/* ================= STYLES ================= */}
      <style>{`
        .india-section {
          background: #ffffff;
          padding: 120px 8%;
          font-family: Inter, sans-serif;
        }

        /* FEATURES */
        .features {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 40px;
          margin-bottom: 120px;
          text-align: center;
        }

        .feature-card img {
           width: 176px;
          margin-bottom: 20px;
        }

        .feature-card h4 {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 12px;
        }

        .feature-card p {
          font-size: 14px;
          color: #555;
          line-height: 1.6;
        }

        /* PRESENCE */
        .presence {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 80px;
          align-items: center;
        }

        .left h2 {
          font-size: 42px;
          margin-bottom: 18px;
        }

        .left p {
          font-size: 16px;
          line-height: 1.7;
          color: #444;
          max-width: 520px;
        }

        .cta {
          margin-top: 28px;
          padding: 14px 32px;
          border: 2px solid #0071ad;
          background: transparent;
          color: #0071ad;
          font-weight: 600;
          cursor: pointer;
          border-radius: 6px;
        }

        /* MAP */
        .right {
          position: relative;
        }

        .map {
          width: 100%;
          max-width: 520px;
          filter: drop-shadow(0 10px 30px rgba(0,0,0,0.15));
        }

        /* PINS */
        .pin {
          position: absolute;
          width: 12px;
          height: 12px;
          background: #e11d48;
          border-radius: 50%;
        }

        .delhi { top: 26%; left: 46%; }
        .mumbai { top: 55%; left: 35%; }
        .pune { top: 58%; left: 38%; }
        .bangalore { top: 66%; left: 44%; }
        .chennai { top: 72%; left: 50%; }
        .hyderabad { top: 60%; left: 46%; }
        .kolkata { top: 42%; left: 56%; }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .features {
            grid-template-columns: 1fr;
          }

          .presence {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .map {
            margin: auto;
          }
        }
      `}</style>
    </section>
  );
}
