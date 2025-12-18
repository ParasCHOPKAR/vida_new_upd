"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FaRegCommentDots } from "react-icons/fa";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [prodOpen, setProdOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  useEffect(() => {
    const nav = document.querySelector(".navbar");
    const onScroll = () => {
      window.scrollY > 60
        ? nav.classList.add("scrolled")
        : nav.classList.remove("scrolled");
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-container">

          {/* LEFT */}
          <div className="nav-left">
            <Link href="/">
              <img
                src="/images/logo_bg_removed.png"
                alt="VIDA Life Sciences"
                className="logo"
              />
            </Link>
          </div>

          {/* CENTER */}
          <ul className="nav-links">
            <li><Link href="/">Home</Link></li>

            {/* ABOUT DROPDOWN */}
            <li className="dropdown">
              <span className="dropdown-title">About ▾</span>
              <ul className="dropdown-menu">
        
                <li><Link href="/about">Our History</Link></li>
                <li><Link href="/director">Our Directors</Link></li>
              </ul>
            </li>

            {/* PRODUCTS */}
            <li className="dropdown">
              <span className="dropdown-title">Products ▾</span>
              <ul className="dropdown-menu">
                <li><Link href="/products/CSSD-Equipments">CSSD Equipments</Link></li>
                <li><Link href="/products/CSSD-SS-Furniture">CSSD SS Furniture</Link></li>
                <li><Link href="/products/Automatic-Bed-Pan-Washer-Disinfector">Automatic Bed Pan Washer Disinfector</Link></li>
                <li><Link href="/products/Manual-Bed-Pan-Washer-Disinfector">Manual Bed Pan Washer Disinfector</Link></li>
                <li><Link href="/products/Hospital-SS-Furniture">Hospital SS Furniture</Link></li>
                <li><Link href="/products/Horizontal-Autoclave">Horizontal Autoclave</Link></li>
                <li><Link href="/products/ETO-Sterilizer">E.T.O. Sterilizer</Link></li>
                <li><Link href="/products/CSSD-Project">CSSD Project</Link></li>
              </ul>
            </li>

            <li><Link href="/services">Services</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>

          {/* RIGHT */}
          <div className="nav-right">
            <Link href="/contact" className="cta-btn">
              <FaRegCommentDots />
              Send Us a Message
            </Link>

            <button className="menu-btn" onClick={() => setOpen(true)}>☰</button>
          </div>
        </div>
      </nav>

      {/* OVERLAY */}
      <div
        className={`overlay ${open ? "show" : ""}`}
        onClick={() => setOpen(false)}
      />

      {/* SIDEBAR */}
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <button className="close-sidebar" onClick={() => setOpen(false)}>✕</button>

        <ul className="sidebar-links">
          <li><Link href="/" onClick={() => setOpen(false)}>Home</Link></li>

          {/* MOBILE ABOUT DROPDOWN */}
          <li>
            <button
              className="mobile-dropdown-btn"
              onClick={() => setAboutOpen(!aboutOpen)}
            >
              About {aboutOpen ? "▴" : "▾"}
            </button>

            <ul className={`mobile-dropdown ${aboutOpen ? "show" : ""}`}>
              <li><Link href="/about" onClick={() => setOpen(false)}>About Us</Link></li>
              <li><Link href="/about/our-history" onClick={() => setOpen(false)}>Our History</Link></li>
              <li><Link href="/about/our-directors" onClick={() => setOpen(false)}>Our Directors</Link></li>
            </ul>
          </li>

          {/* MOBILE PRODUCTS */}
          <li>
            <button
              className="mobile-dropdown-btn"
              onClick={() => setProdOpen(!prodOpen)}
            >
              Products {prodOpen ? "▴" : "▾"}
            </button>

            <ul className={`mobile-dropdown ${prodOpen ? "show" : ""}`}>
              <li><Link href="/products" onClick={() => setOpen(false)}>View All Products</Link></li>
              <li><Link href="/products/CSSD-Equipments" onClick={() => setOpen(false)}>CSSD Equipments</Link></li>
              <li><Link href="/products/CSSD-SS-Furniture" onClick={() => setOpen(false)}>CSSD SS Furniture</Link></li>
              <li><Link href="/products/Automatic-Bed-Pan-Washer-Disinfector" onClick={() => setOpen(false)}>Automatic Bed Pan Washer</Link></li>
              <li><Link href="/products/Manual-Bed-Pan-Washer-Disinfector" onClick={() => setOpen(false)}>Manual Bed Pan Washer</Link></li>
              <li><Link href="/products/Hospital-SS-Furniture" onClick={() => setOpen(false)}>Hospital SS Furniture</Link></li>
              <li><Link href="/products/Horizontal-Autoclave" onClick={() => setOpen(false)}>Horizontal Autoclave</Link></li>
              <li><Link href="/products/ETO-Sterilizer" onClick={() => setOpen(false)}>E.T.O. Sterilizer</Link></li>
            </ul>
          </li>

          <li className="sidebar-cta-wrap">
            <Link
              href="/contact"
              className="sidebar-cta-btn"
              onClick={() => setOpen(false)}
            >
              Contact Us
            </Link>
          </li>
        </ul>
      </aside>
    </>
  );
}
