"use client";

import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import styles from "./VidaAwardsSection.module.css";

export default function VidaAwardsSection() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray(`.${styles.card}`).forEach((card) => {
      gsap.to(card, {
        opacity: 1,
        y: 0,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          end: "top 45%",
          scrub: true,
        },
      });
    });
  }, []);

  return (
    <section className={styles.section}>
      {/* Sticky Title */}
      <div className={styles.stickyBg}>
        <h1 className={styles.title}>VIDA Hospital Solutions</h1>
      </div>

      {/* Cards */}
      <div className={styles.cardsContainer}>

        {/* CARD 1 */}
        <div className={`${styles.card} ${styles.blue} ${styles.left}`}>
          <div className={styles.cardImage}>
            <img src="/images/hero_01.jpg" alt="Manufacturing" />
          </div>
          <div className={styles.cardOverlay}></div>

          <div className={styles.cardContent}>
            <h3>Advanced Manufacturing</h3>
            <p>
              • Manufacturer of SS 304 / 316L hospital & CSSD equipment.<br />
              • Autoclaves, scrub units, washers & dryers.<br />
              <span>• Built for hygiene & clinical efficiency.</span>
            </p>
          </div>
        </div>

        {/* CARD 2 */}
        <div className={`${styles.card} ${styles.dark} ${styles.right}`}>
          <div className={styles.cardImage}>
            <img src="/images/hero_01.jpg" alt="CSSD Solutions" />
          </div>
          <div className={styles.cardOverlay}></div>

          <div className={styles.cardContent}>
            <h3>Complete CSSD Solutions</h3>
            <p>
              • Turnkey CSSD planning & implementation.<br />
              • Workflow optimization & equipment supply.<br />
              <span>• Infection control compliance assured.</span>
            </p>
          </div>
        </div>

        {/* CARD 3 */}
        <div className={`${styles.card} ${styles.purple} ${styles.left}`}>
          <div className={styles.cardImage}>
            <img src="/images/hero_01.jpg" alt="Service & Maintenance" />
          </div>
          <div className={styles.cardOverlay}></div>

          <div className={styles.cardContent}>
            <h3>Service & Maintenance</h3>
            <p>
              • AMC / CMC with preventive maintenance.<br />
              • Trained engineers & rapid response.<br />
              <span>• Maximum uptime guaranteed.</span>
            </p>
          </div>
        </div>

        {/* CARD 4 */}
        <div className={`${styles.card} ${styles.green} ${styles.right}`}>
          <div className={styles.cardImage}>
            <img src="/images/hero_01.jpg" alt="Quality & Compliance" />
          </div>
          <div className={styles.cardOverlay}></div>

          <div className={styles.cardContent}>
            <h3>Quality & Compliance</h3>
            <p>
              • International healthcare standards.<br />
              • Continuous R&D & QA processes.<br />
              <span>• Trusted by hospitals nationwide.</span>
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
