"use client";

import Link from "next/link";
import { FaPlus } from "react-icons/fa";
import { FiMessageCircle, FiCheckSquare, FiAward } from "react-icons/fi";
import "./Navbar.css";

export default function Navbar() {
  return (
    <>
      {/* ================= TOP INFO BAR ================= */}
      <div className="top-bar">
        <div className="top-container">
          {/* LOGO */}
          <div className="top-left">
            <img
              src="/images/logo_bg_removed.png"
              alt="VIDA Life Sciences"
              className="top-logo"
            />
          </div>

          {/* FEATURES */}
          <div className="top-right">
            <div className="feature">
              <span className="icon">
                <FiMessageCircle />
              </span>
              <p>
                <strong>24/7</strong>
                Customer Service
              </p>
            </div>

            <div className="feature">
              <span className="icon">
                <FiCheckSquare />
              </span>
              <p>
                <strong>ISO 9001</strong>
                Certification Company
              </p>
            </div>

            <div className="feature">
              <span className="icon">
                <FiAward />
              </span>
              <p>
                <strong>Qualified</strong>
                Expert Professional
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MAIN NAVBAR ================= */}
      <div className="nav-overlap-wrapper">
        <nav className="main-nav">
          <div className="nav-container">
            <ul className="nav-links">
              <li>
                <Link href="/">Home</Link>
              </li>

              {/* ABOUT DROPDOWN */}
              <li className="has-dropdown">
                <Link href="/about">
                  About <span className="dropdown-icon">▾</span>
                </Link>

                <ul className="dropdown">
                  <li>
                    <Link href="/about">About Us</Link>
                  </li>
                  <li>
                    <Link href="/about/certificate">
                      Our Certificate
                    </Link>
                  </li>
                  <li>
                    <Link href="/our_history">
                      Our History
                    </Link>
                  </li>
                  <li>
                    <Link href="/about/directors">
                      Our Directors
                    </Link>
                  </li>
                </ul>
              </li>

              {/* PRODUCTS DROPDOWN */}
              <li className="has-dropdown">
                <Link href="/products">
                  Products <span className="dropdown-icon">▾</span>
                </Link>

                <ul className="dropdown">
                  <li>
                    <Link href="/products/cssd-equipments">
                      CSSD Equipments
                    </Link>
                  </li>
                  <li>
                    <Link href="/products/cssd-ss-furniture">
                      CSSD SS Furniture
                    </Link>
                  </li>
                  <li>
                    <Link href="/products/automatic-bed-pan-washer">
                      Automatic Bed Pan Washer Disinfector
                    </Link>
                  </li>
                  <li>
                    <Link href="/products/manual-bed-pan-washer">
                      Manual Bed Pan Washer Disinfector
                    </Link>
                  </li>
                  <li>
                    <Link href="/products/hospital-ss-furniture">
                      Hospital SS Furniture
                    </Link>
                  </li>
                  <li>
                    <Link href="/products/horizontal-autoclave">
                      Horizontal Autoclave
                    </Link>
                  </li>
                  <li>
                    <Link href="/products/eto-sterilizer">
                      E.T.O. Sterilizer
                    </Link>
                  </li>
                  <li>
                    <Link href="/products/cssd-project">
                      CSSD Project
                    </Link>
                  </li>
                </ul>
              </li>

              <li>
                <Link href="/contact">Contact Us</Link>
              </li>
            </ul>

            <Link href="/contact" className="quote-btn">
              Get A Free Quote
              <span className="plus">
                <FaPlus />
              </span>
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
