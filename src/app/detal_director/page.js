"use client";

import { useEffect, useRef } from "react";
import { FaDownload, FaBook } from "react-icons/fa";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function DirectorDetail() {
  const sectionRef = useRef(null);
  const leftImgRef = useRef(null);
  const rightImgRef = useRef(null);

  useEffect(() => {
    // Content animation
    gsap.utils.toArray(".fade-up").forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          },
        }
      );
    });

    // Left image parallax
    gsap.fromTo(
      leftImgRef.current,
      { y: -50 },
      {
        y: 50,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      }
    );

    // Right image parallax
    gsap.fromTo(
      rightImgRef.current,
      { y: 50 },
      {
        y: -50,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      }
    );
  }, []);

  return (
    <section className="director-book" ref={sectionRef}>
      {/* SIDE IMAGES */}
      <div className="side-image left" ref={leftImgRef} />
      <div className="side-image right" ref={rightImgRef} />

      <div className="page-wrap">
        {/* HERO */}
        <header className="hero fade-up">
          <span className="badge">Leadership Journey</span>
          <h1>From Vision to Leadership</h1>
          <p className="hero-sub">
            The inspiring story of <strong>Dr. Onkar Yadav</strong>, built on
            resilience, empathy, and purpose-driven healthcare leadership.
          </p>
        </header>

        {/* PROFILE */}
        <section className="profile fade-up">
          <div className="image-card">
            <img
              src="/images/director_01_bg_remove.png"
              alt="Dr. Onkar Yadav"
            />
          </div>

          <div className="profile-content">
            <blockquote>
              “When determination replaces dependency, and vision walks hand
              in hand with compassion, even the smallest dream can grow into
              a global legacy.”
            </blockquote>
            <span className="author">
              — Dr. Onkar Yadav <br />
              <small>Managing Director & CEO</small>
            </span>
          </div>
        </section>

        {/* STORY */}
        {[
          {
            title: "Introduction",
            text: [
              "Dr. Onkar Yadav stands as a testament to how determination, vision, and humility can transform an idea into a global healthcare enterprise.",
              "Built without external funding, VIDA Life Sciences today operates across India and internationally.",
            ],
          },
          {
            title: "Phase I — Foundation",
            text: [
              "Rooted in discipline and education, his values were shaped early by his parents and academic upbringing.",
            ],
          },
          {
            title: "Phase II — Growth",
            text: [
              "VIDA Life Sciences was founded with belief, execution, and no shortcuts — growing into a trusted healthcare brand.",
            ],
          },
          {
            title: "Phase III — People First",
            text: [
              "Known as the employees’ CEO, empathy and trust remain at the core of his leadership philosophy.",
            ],
          },
        ].map((section, i) => (
          <section className="content fade-up" key={i}>
            <h2>{section.title}</h2>
            {section.text.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </section>
        ))}

        {/* CTA */}
        <div className="cta fade-up">
          <a
            className="btn primary"
            href="/pdfs/dr-onkar-yadav-profile.pdf"
            download
          >
            <FaDownload /> Biography
          </a>
          <a
            className="btn outline"
            href="/pdfs/vida-handbook.pdf"
            download
          >
            <FaBook /> Company Handbook
          </a>
        </div>
      </div>

      {/* STYLES */}
      <style jsx global>{`
        .director-book {
          position: relative;
          padding: 160px 8% 140px;
          background: #ffffff;
          font-family: Inter, sans-serif;
          overflow: hidden;
        }

        /* SIDE IMAGES */
        .side-image {
          position: absolute;
          width: 990px;
          height: 920px;
          background: url("/images/bg-element.webp") center / contain no-repeat;
          pointer-events: none;
        }

        .side-image.left {
          top: -40px;
          left: -380;
        }

        .side-image.right {
          bottom: -40px;
          right: -350px;
          transform: scaleX(-1);
        }

        .page-wrap {
          max-width: 1100px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        /* HERO */
        .hero {
          text-align: center;
          margin-bottom: 140px;
        }

        .badge {
          display: inline-block;
          background: #0ea5a4;
          color: #fff;
          padding: 6px 18px;
          border-radius: 999px;
          font-size: 13px;
          margin-bottom: 20px;
        }

        .hero h1 {
          font-size: 56px;
          font-weight: 800;
          color: #0f172a;
        }

        .hero-sub {
          max-width: 700px;
          margin: 24px auto 0;
          font-size: 19px;
          color: #475569;
        }

        /* PROFILE */
        .profile {
          display: grid;
          grid-template-columns: 340px 1fr;
          gap: 90px;
          align-items: center;
          margin-bottom: 160px;
        }

        /* 🔥 IMAGE BACKGROUND FIX */
        .image-card {
          background: transparent;
          padding: 30px;
          border-radius: 28px;
    
        }

        .image-card img {
          width: 300px;
          height: 300px;
          display: block;
          background: transparent;

          /* REMOVE WHITE BACKGROUND */
          mix-blend-mode: multiply;
          filter: contrast(1.05);
        }

        .profile-content blockquote {
          font-size: 28px;
          line-height: 1.55;
          color: #020617;
          margin-bottom: 24px;
        }

        .author {
          font-size: 15px;
          color: #475569;
        }

        /* CONTENT */
        .content {
          max-width: 850px;
          margin: 0 auto 100px;
        }

        .content h2 {
          font-size: 34px;
          margin-bottom: 18px;
          color: #0f172a;
        }

        .content p {
          font-size: 17px;
          line-height: 1.9;
          color: #334155;
          margin-bottom: 16px;
        }

        /* CTA */
        .cta {
          margin-top: 120px;
          display: flex;
          justify-content: center;
          gap: 20px;
        }

        .btn {
          padding: 16px 34px;
          border-radius: 14px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          transition: 0.3s;
        }

        .btn.primary {
          background: #0ea5a4;
          color: #fff;
        }

        .btn.primary:hover {
          background: #0891b2;
          transform: translateY(-3px);
        }

        .btn.outline {
          border: 2px solid #0ea5a4;
          color: #0ea5a4;
        }

        .btn.outline:hover {
          background: #0ea5a4;
          color: #fff;
          transform: translateY(-3px);
        }

        @media (max-width: 900px) {
          .hero h1 {
            font-size: 40px;
          }

          .profile {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .side-image {
            width: 240px;
            height: 240px;
          }
        }
      `}</style>
    </section>
  );
}
