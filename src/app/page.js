"use client";

import React from "react";
import styles from "./page.module.css";

import Loader from "./components/Loader";
import HomeAbout from "./components/home_about";
import VidaProductsAccordion from "./components/VidaProductsAccordion";
import CertificateSection from "./components/Certificate";
import VideoSection from "./components/video";
import TestimonialSection from "./components/TestimonialSection";
import Second from "./components/Second"; // ✅ ADDED
import SolarScrollShowcase from "./components/SolarScrollShowcase"; // ✅ ADD
import VidaTabsSection from "./components/VidaTabsSection";
import VidaAwardsSection from "./components/VidaAwardsSection";




export default function Home() {
  return (
    <>
      <Loader />

      <main className={styles.main}>

        {/* ================= HERO SECTION ================= */}
<section className={styles.hero}>

  {/* ===== BACKGROUND VIDEO ===== */}
  <div className={styles.heroVideo}>
    <video
      src="/video/video_02.mp4"
      autoPlay
      muted
      loop
      playsInline
    />
  </div>

  {/* ===== LEFT CONTENT ===== */}
  <div className={styles.left}>
    <span className={styles.smallText}>
      Certified Healthcare Partner
    </span>

    <h1 className={styles.title}>
      VIDA <span>Life Sciences</span>
    </h1>

    <p className={styles.subtitle}>
      Engineering Healthcare with Purpose & Precision
    </p>

    <div className={styles.ctaGroup}>
      <button className={styles.ctaPrimary}>Learn More</button>
      <button className={styles.ctaSecondary}>Contact Us</button>
    </div>
  </div>

  {/* ===== RIGHT IMAGE AUTO SLIDER ===== */}
  <div className={styles.imageWrapper}>
    <div className={styles.imageSlider}>
      <img src="/pro_pic/bg_remove_01.png" alt="Medical Equipment 1" />
      <img src="/pro_pic/bg_remove_04.png" alt="Medical Equipment 2" />
      <img src="/pro_pic/bg_remove_06.png" alt="Medical Equipment 3" />
    </div>
  </div>

</section>



        {/* ================= CASE STUDY SLIDER ================= */}
        <Second />   {/* 🔥 SLIDER ADDED HERE */}


        {/* ================= SCROLL SHOWCASE ================= */}
<SolarScrollShowcase />

        {/* ================= HOME ABOUT ================= */}
        <HomeAbout />

        {/* ================= PRODUCTS ACCORDION ================= */}
        <VidaProductsAccordion />

        {/* ================= VIDEO ================= */}
        {/* <VideoSection /> */}


            {/* ================= VIDA TABS SECTION (NEW) ================= */}
        <VidaTabsSection />


    {/* ================= VIDA AWARDS / SOLUTIONS ================= */}
        <VidaAwardsSection />

        {/* ================= TESTIMONIAL ================= */}
        <TestimonialSection />

        {/* ================= CERTIFICATE ================= */}
        <CertificateSection />

      </main>
    </>
  );
}
