import { FaLinkedinIn, FaEnvelope } from "react-icons/fa";

export default function DirectorPage() {
  return (
    <section
      style={{
        padding: "120px 8%",
        background: "#ffffff",
        color: "#1f2937",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* ================= HEADING ================= */}
      <div
        style={{
          textAlign: "center",
          maxWidth: "760px",
          margin: "0 auto 90px",
        }}
      >
        <h1 style={{ fontSize: "46px", fontWeight: 700 }}>
          Our Directors
        </h1>
        <p style={{ marginTop: "14px", fontSize: "18px", color: "#6b7280" }}>
          Vida Lifesciences is guided by a distinguished Board of Directors,
          bringing decades of leadership experience in healthcare, infection
          prevention, manufacturing excellence, and CSSD solutions.
        </p>
      </div>

      {/* ================= DIRECTORS ================= */}
      {[
        {
          name: "Dr. Onkar A. Yadav",
          role: "Director | Infection Prevention & Healthcare Quality",
          image: "/images/director_01.jpg",
          bio: `
Dr. Onkar A. Yadav is a highly accomplished healthcare professional with over
18 years of experience in Infection Prevention and Control (IPC). He holds a
Bachelor’s degree in Pharmacy, a Post-Graduate degree in Pharmacology from the
University of Hertfordshire (UK), a PG in Medico-Legal Studies from Symbiosis,
and a Doctorate from Kennedy University (USA).
          `,
          points: [
            "18+ years leadership in Infection Prevention & Control (IPC)",
            "Expert in CSSD operations, patient safety & antimicrobial stewardship",
            "Strong background in healthcare governance & regulatory compliance",
          ],
        },
        {
          name: "Mr. Dhananjay Sawant",
          role: "Director | CSSD Design & Marketing",
          image: "/images/director_02.jpg",
          bio: `
Mr. Dhananjay Sawant is a Commerce Graduate with over 18 years of experience
in CSSD designing, healthcare marketing, and project execution. He has played
a key role in delivering innovative and scalable sterile service solutions.
          `,
          points: [
            "CSSD Design & Implementation leadership",
            "Healthcare marketing & strategic business development",
            "Client relationship management & project execution",
          ],
        },
        {
          name: "Mr. Sanjay Khandagale",
          role: "Director | Manufacturing & Production",
          image: "/images/director_01.jpg",
          bio: `
With over 20 years of manufacturing experience, Mr. Sanjay Khandagale
specializes in CSSD equipment and stainless steel hospital furniture.
He is a Production Studies graduate with deep expertise in quality control,
process optimization, and regulatory standards.
          `,
          points: [
            "20+ years leadership in healthcare manufacturing",
            "Manufacturing excellence & quality assurance systems",
            "Process optimization & regulatory compliance",
          ],
        },
      ].map((director, i) => (
        <div
          key={i}
          style={{
            display: "grid",
            gridTemplateColumns: "360px 1fr",
            gap: "60px",
            alignItems: "center",
            marginBottom: "110px",
          }}
        >
          {/* IMAGE */}
          <div
            style={{
              background: "#e6f7f8",
              padding: "26px",
              borderRadius: "26px",
              textAlign: "center",
            }}
          >
            <span
              style={{
                display: "inline-block",
                background: "#2aaab4",
                color: "#fff",
                fontSize: "13px",
                padding: "6px 16px",
                borderRadius: "999px",
                marginBottom: "16px",
                fontWeight: 600,
                letterSpacing: "0.4px",
              }}
            >
              Board Director
            </span>

            <img
              src={director.image}
              alt={director.name}
              style={{
                width: "100%",
                borderRadius: "22px",
                objectFit: "cover",
              }}
            />
          </div>

          {/* CONTENT */}
          <div>
            <h2 style={{ fontSize: "32px", fontWeight: 600 }}>
              {director.name}
            </h2>

            <p
              style={{
                color: "#2aaab4",
                marginTop: "6px",
                fontWeight: 500,
              }}
            >
              {director.role}
            </p>

            <p style={{ marginTop: "22px", fontSize: "16px", lineHeight: 1.8 }}>
              {director.bio}
            </p>

            {/* SOCIAL */}
            <div style={{ display: "flex", gap: "14px", marginTop: "20px" }}>
              <span style={iconStyle}><FaLinkedinIn /></span>
              <span style={iconStyle}><FaEnvelope /></span>
            </div>

            {/* EXPERIENCE */}
            <div style={{ marginTop: "32px" }}>
              <h4 style={{ fontSize: "18px", fontWeight: 600 }}>
                Professional Expertise
              </h4>

              <ul style={{ marginTop: "12px", paddingLeft: "18px" }}>
                {director.points.map((point, idx) => (
                  <li key={idx} style={{ marginBottom: "8px" }}>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}

      {/* RESPONSIVE */}
      <style>{`
        @media (max-width: 900px) {
          section > div > div {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
}

const iconStyle = {
  width: "38px",
  height: "38px",
  borderRadius: "50%",
  background: "#f1f5f9",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  fontSize: "16px",
};
