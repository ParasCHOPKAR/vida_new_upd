"use client";

export default function SolutionsSection() {
  return (
    <section className="section">
      <div className="wrapper">

        {/* LEFT IMAGE */}
        <div className="imageWrap">
          <img
            src="/images/healthcare_team.jpg"
            alt="Healthcare Professionals"
          />
        </div>

        {/* RIGHT LIST */}
        <div className="content">
          <ul className="list">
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

      {/* ================= STYLES ================= */}
      <style jsx>{`
        .section {
          background: #efe9e6;
          padding: 120px 0;
        }

        .wrapper {
          max-width: 1400px;
          margin: auto;
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        /* IMAGE */
        .imageWrap {
          position: relative;
          overflow: hidden;
        }

        .imageWrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-top-right-radius: 260px;
          border-bottom-right-radius: 260px;
        }

        /* CONTENT */
        .content {
          padding-right: 80px;
        }

        .list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .list li {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 22px 0;
          border-bottom: 1px solid #b8b0aa;
          font-size: 18px;
          font-weight: 500;
          color: #1f2937;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .list li:hover {
          color: #0f3a5f;
        }

        .arrow {
          font-size: 22px;
          transition: transform 0.3s ease;
        }

        .list li:hover .arrow {
          transform: translateX(6px);
        }

        /* RESPONSIVE */
        @media (max-width: 1024px) {
          .wrapper {
            grid-template-columns: 1fr;
            gap: 60px;
          }

          .content {
            padding: 0 40px;
          }

          .imageWrap img {
            border-radius: 0 0 180px 180px;
          }
        }

        @media (max-width: 600px) {
          .list li {
            font-size: 16px;
          }
        }
      `}</style>
    </section>
  );
}
