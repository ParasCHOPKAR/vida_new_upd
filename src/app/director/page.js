"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function DirectorHighlight() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const rows = sectionRef.current.querySelectorAll(".director-row");

    rows.forEach((row) => {
      const image = row.querySelector(".director-photo");
      const text = row.querySelector(".director-text");
      const isReverse = row.classList.contains("reverse");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: row,
          start: "top 85%",
          end: "top 40%",
          scrub: true,
          invalidateOnRefresh: true,
          onEnter: () => tl.restart(),
          onLeaveBack: () => tl.restart(),
        },
      });

      tl.fromTo(
        image,
        { opacity: 0, x: isReverse ? 80 : -80 },
        { opacity: 1, x: 0, ease: "power3.out" }
      ).fromTo(
        text,
        { opacity: 0, x: isReverse ? -80 : 80 },
        { opacity: 1, x: 0, ease: "power3.out" },
        0.15
      );
    });

    ScrollTrigger.refresh();
  }, []);

  const directors = [
    {
      name: "Dr. Onkar A. Yadav",
      role: "Managing Director & CEO, VIDA Life Sciences",
      image: "/images/director_01_bg_remove.png",
      quote:
        "When lives are at stake, patients and providers want confidence and comfort in a company they trust. I am proud of the VIDA Life Sciences team and all that they’ve accomplished to get us here today.",
      link: "/detal_director",
    },
    {
      name: "Mr. Dhananjay Sawant",
      role: "Director – CSSD Design & Marketing",
      image: "/images/director_02_bg_remove.png",
      quote:
        "Healthcare infrastructure is not just about equipment — it’s about designing systems that protect patients, empower staff, and deliver consistent quality across every procedure.",
    },
    {
      name: "Mr. Sanjay Khandagale",
      role: "Director – Manufacturing & Production",
      image: "/images/director_03_bg_remove.png",
      quote:
        "Precision manufacturing and uncompromised quality standards are the backbone of safe healthcare environments. Our focus is reliability, durability, and global compliance.",
    },
  ];

  return (
    <section className="director-hero" ref={sectionRef}>
      {directors.map((d, i) => (
        <div
          key={i}
          className={`director-row ${i % 2 !== 0 ? "reverse" : ""}`}
        >
          {/* IMAGE */}
          <div className="director-photo">
            <img src={d.image} alt={d.name} />
          </div>

          {/* TEXT */}
          <div className="director-text">
            <span className="small-title">
              VIDA Life Sciences Leadership
            </span>

            <blockquote>“{d.quote}”</blockquote>

            <p className="name">{d.name}</p>
            <p className="designation">{d.role}</p>

            {d.link && (
              <Link href={d.link} className="cta">
                View Full Profile →
              </Link>
            )}
          </div>
        </div>
      ))}

      {/* STYLES */}
      <style jsx global>{`
        .director-hero {
          background: #ffffff;
          padding: 140px 8%;
          font-family: Inter, sans-serif;
        }

        .director-row {
          max-width: 1280px;
          margin: 0 auto 160px;
          display: grid;
          grid-template-columns: 420px 1fr;
          gap: 120px;
          align-items: center;
        }

        .director-row.reverse {
          grid-template-columns: 1fr 420px;
        }

        .director-row.reverse .director-photo {
          order: 2;
        }

        /* IMAGE – NO BACKGROUND */
        .director-photo img {
          width: 100%;
          border-radius: 24px;
          background: transparent;
          box-shadow: none;
        }

        /* TEXT */
        .small-title {
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.04em;
          color: #6b7280;
          text-transform: uppercase;
        }

        blockquote {
          margin-top: 24px;
          font-size: 34px;
          line-height: 1.45;
          font-weight: 500;
          color: #111827;
          max-width: 760px;
        }

        .name {
          margin-top: 36px;
          font-size: 18px;
          font-weight: 600;
          color: #111827;
        }

        .designation {
          font-size: 16px;
          color: #6b7280;
          margin-top: 4px;
        }

        .cta {
          display: inline-block;
          margin-top: 28px;
          font-size: 16px;
          font-weight: 500;
          color: #6d28d9;
          text-decoration: none;
        }

        .cta:hover {
          text-decoration: underline;
        }

        /* MOBILE */
        @media (max-width: 900px) {
          .director-row,
          .director-row.reverse {
            grid-template-columns: 1fr;
            gap: 60px;
          }

          .director-row.reverse .director-photo {
            order: 0;
          }

          blockquote {
            font-size: 26px;
          }
        }
      `}</style>
    </section>
  );
}
