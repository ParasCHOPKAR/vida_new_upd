"use client";

export default function SolutionsSection() {
  return (
    <section className="solutions">
      <div className="layout">

        {/* IMAGE SIDE */}
        <div className="imageCol">
          <img src="/images/hero_01.jpg" alt="Healthcare Professionals" />

          {/* CURVED DIAGONAL CUT */}
          <div className="curveMask" />
        </div>

        {/* CONTENT SIDE */}
        <div className="contentCol">
          <ul>
            {[
              "Intensive Care",
              "Cardiovascular Procedures",
              "Operating Room",
              "Sterile Reprocessing",
              "Digital Health",
              "Pharmaceutical Production",
              "Research Laboratories",
            ].map((item, i) => (
              <li key={i}>
                <span>{item}</span>
                <span className="arrow">→</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      <style jsx>{`
        /* ================= SECTION ================= */
        .solutions {
          background: #efe9e6;
          overflow: hidden;
        }

        .layout {
          display: grid;
          grid-template-columns: 48% 52%;
          min-height: 92vh;
          width: 100%;
        }

        /* ================= IMAGE ================= */
        .imageCol {
          position: relative;
          overflow: hidden;
        }

        .imageCol img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* ================= CURVED DIAGONAL CUT ================= */
        .curveMask {
          position: absolute;
          top: -10%;
          right: -35%;
          width: 120%;
          height: 120%;
          background: #efe9e6;

          /* THIS creates the exact soft diagonal curve */
          border-radius: 0 0 0 100%;
          transform: rotate(-12deg);
          transform-origin: center;
          pointer-events: none;
        }

        /* ================= CONTENT ================= */
        .contentCol {
          display: flex;
          align-items: center;
          padding: 0 160px 0 90px;
        }

        .contentCol ul {
          list-style: none;
          padding: 0;
          margin: 0;
          width: 100%;
        }

        .contentCol li {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 22px 0;
          border-bottom: 1px solid #bdb5ae;
          font-size: 18px;
          font-weight: 500;
          color: #1f2937;
          cursor: pointer;
          transition: color 0.25s ease;
        }

        .contentCol li:hover {
          color: #0f3a5f;
        }

        .arrow {
          font-size: 22px;
          transition: transform 0.25s ease;
        }

        .contentCol li:hover .arrow {
          transform: translateX(6px);
        }

        /* ================= RESPONSIVE ================= */
        @media (max-width: 1100px) {
          .layout {
            grid-template-columns: 1fr;
          }

          .curveMask {
            display: none;
          }

          .contentCol {
            padding: 80px 40px;
          }
        }

        @media (max-width: 600px) {
          .contentCol li {
            font-size: 16px;
          }
        }
      `}</style>
    </section>
  );
}
