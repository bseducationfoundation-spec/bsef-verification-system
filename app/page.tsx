"use client";

import Image from "next/image";
import { useState } from "react";
import type { FormEvent } from "react";

type Certificate = {
  certificateNo: string;
  studentName: string;
  fatherName: string;
  course: string;
  duration: string;
  issueDate: string;
  result: string;
  status: string;
};

type CertificateData = {
  certificates: Certificate[];
};

export default function Home() {
  const [certificateNo, setCertificateNo] = useState("");
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

 async function verifyCertificate(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!certificateNo.trim()) {
      setError("Please enter Certificate Number.");
      setSearched(false);
      return;
    }

    setLoading(true);
    setSearched(false);
    setCertificate(null);
    setError("");

    try {
      const response = await fetch("/data/certificates.json");

      if (!response.ok) {
        throw new Error("Unable to load certificate records.");
      }

      const data = await response.json();

      const found = data.certificates.find(
  (item: Certificate) =>
          item.certificateNo.toLowerCase() ===
          certificateNo.trim().toLowerCase()
      );

      setCertificate(found || null);
      setSearched(true);
    } catch (err) {
      setError("Unable to verify certificate. Please try again.");
    }

    setLoading(false);
  }

  const courses = [
  {
    name: "ACCA – Advanced Certificate Course in Computer Applications",
    description:
      "Learn Computer Fundamentals, MS Office, Operating System, HTML, C, C++ and Photoshop.",
    duration: "12 Months (1 Year)",
  },
  {
    name: "CCA – Certificate in Computer Applications",
    description:
      "Learn Computer Fundamentals, MS Office and Operating System.",
    duration: "4 Months",
  },
  {
    name: "English & Punjabi Stenography",
    description:
      "Learn English and Punjabi Shorthand, Typing and Transcription.",
    duration: "6 Months",
  },
  {
    name: "Accounts (Tally)",
    description:
      "Learn Accounting Fundamentals, Tally and GST.",
    duration: "4 Months",
  },
  {
    name: "Computer Hardware & Networking",
    description:
      "Learn Computer Hardware, Troubleshooting and Networking Fundamentals.",
    duration: "6 Months",
  },
];

  return (
    <main className="site">

      
{/* HEADER */}
<header className="header" id="home">
  <div className="header-inner">
    <Image
      src="/bsef-logo.png"
      alt="BSEF Logo"
      width={82}
      height={82}
      className="logo"
    />

    <div>
      <h2>BS EDUCATION FOUNDATION</h2>
      <p>Education • Skill Development • Excellence</p>
      <span className="iso-badge">ISO 9001:2015 CERTIFIED</span>
    </div>
  </div>

  <nav className="main-nav">
    <a href="#">⌂ Home</a>
    <a href="#courses">▣ Our Courses</a>
    <a href="#centres">♙ Our Centres</a>
    <a href="#about">ℹ About Us</a>
    <a href="#certification">✦ Registration & Certification</a>
  </nav>
</header>


      {/* HERO AND CERTIFICATE VERIFICATION */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">WELCOME TO BSEF</span>

          <h1>Building Skills, Creating Opportunities</h1>

          <p>
            Quality Education and Skill Development for a Better Future.
            Learn Today, Lead Tomorrow.
          </p>

          <div className="verify-card">
            <h2>Certificate Verification</h2>
            <p>
              Verify certificates issued by BS EDUCATION FOUNDATION.
            </p>

            <form onSubmit={verifyCertificate}>
              <input
                type="text"
                value={certificateNo}
                onChange={(e) => setCertificateNo(e.target.value)}
                placeholder="Enter Certificate Number"
              />

              <button type="submit" disabled={loading}>
                {loading ? "Verifying..." : "Verify Certificate"}
              </button>
            </form>

            {error && <p className="error">{error}</p>}

            {searched && certificate && certificate.status === "Valid" && (
              <div className="valid-result">
                <h3>✓ Certificate Verified</h3>
                <hr />
                <p><b>Certificate No:</b> {certificate.certificateNo}</p>
                <p><b>Student Name:</b> {certificate.studentName}</p>
                <p><b>Father's Name:</b> {certificate.fatherName}</p>
                <p><b>Course:</b> {certificate.course}</p>
                <p><b>Duration:</b> {certificate.duration}</p>
                <p><b>Issue Date:</b> {certificate.issueDate}</p>
                <p><b>Result:</b> {certificate.result}</p>
                <p><b>Status:</b> {certificate.status}</p>
              </div>
            )}

            {searched && (!certificate || certificate.status !== "Valid") && (
              <div className="invalid-result">
                <h3>✕ Certificate Not Found / Invalid</h3>
                <p>Please check the Certificate Number and try again.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section" id="about">
        <div className="section-heading">
          <span>WHO WE ARE</span>
          <h2>About Our Foundation</h2>
        </div>

        <p className="about-text">
          BS EDUCATION FOUNDATION is committed to education,
          computer training and skill development. Our aim is to
          provide students with practical knowledge and useful
          professional skills to build a better future.
        </p>
      </section>

      {/* COURSES */}
      <section className="section courses-section" id="courses">
        <div className="section-heading">
          <span>LEARN WITH US</span>
          <h2>Our Courses</h2>
          <p>Explore our educational and skill development programs.</p>
        </div>
<div className="course-grid">
  {courses.map((course, index) => (
    <div className="course-card" key={index}>
      <div className="course-icon">
        {["💻", "🖥️", "⌨️", "📊", "🔧"][index]}
      </div>

      <div className="course-content">
        <h3>{course.name}</h3>

        <p className="course-description">
          {course.description}
        </p>

        <p className="course-duration">
          <b>Duration:</b> {course.duration}
        </p>
      </div>
    </div>
  ))}
</div>
</section>
{/* AUTHORIZED CENTRES */}
      {/* AUTHORIZED CENTRES */}
      <section className="section" id="centres">
        <div className="section-heading">
          <span>OUR NETWORK</span>
          <h2>Our Authorized Centres</h2>
          <p>Our authorized learning and training centres.</p>
        </div>

        <div className="centre-grid">
          <div className="centre-card">
        <h3>Sharma Steno Classes and Computer Institute</h3>
            <p>
              <b>Address:</b> Barnala bye paas, Guru Gobind Singh Nagar, Street no. 10/6, Bathinda
              </p><p>
              <b>Email:</b>{" "}
              <a href="mailto:sharmaseema9803@gmail.com">
                sharmaseema9803@gmail.com
              </a>
            </p>
          </div>

          <div className="centre-card">
            <h3>Guru Education Point</h3>
            <p>
              <b>Address:</b> Barnala-Mansa Road, Vill. Rure Ke Kalan
            </p>
            <p>
              <b>Email:</b>{" "}
              <a href="mailto:gep0028@gmail.com">
                gep0028@gmail.com
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* REGISTRATION AND CERTIFICATION */}
      <section className="details-section" id="certification">
        <div className="section-heading">
          <span>OUR CREDENTIALS</span>
          <h2>Registration & Certification Details</h2>
        </div>

        <div className="details-grid">
          <div className="detail-card">
            <h3>Registration Details</h3>
            <p>Registered Under Act XXI/1860, Govt. of India</p>
            <strong>Registration No. 471</strong>
          </div>

          <div className="detail-card">
            <h3>ISO Certification</h3>
            <p>ISO 9001:2015 Certified</p>
            <strong>Certificate No. 26MEQXW95</strong>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section">
        <h2>Contact Us</h2>
        <p>For information and enquiries, contact us at:</p>
        <a href="mailto:bseducationfoundation@gmail.com">
          bseducationfoundation@gmail.com
        </a>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <h3>BS EDUCATION FOUNDATION</h3>
        <p>Education • Skill Development • Excellence</p>
        <p>© 2026 BS EDUCATION FOUNDATION. All Rights Reserved.</p>
      </footer>

      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        .site {
          min-height: 100vh;
          background: #f5f7fb;
          color: #26364a;
          font-family: Arial, sans-serif;
        }

        
.header {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  padding: 12px 3%;
  background: #ffffff;
  border-bottom: 1px solid #e6eaf0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-inner {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0;
  min-width: 0;
}

.logo {
  object-fit: contain;
  flex-shrink: 0;
}

.header h2 {
  color: #173d68;
  font-size: 20px;
  margin: 0;
  white-space: nowrap;
}

.header p {
  color: #66758a;
  font-size: 13px;
  margin: 6px 0;
}

@media (max-width: 900px) {
  .header {
    grid-template-columns: 1fr;
    justify-items: start;
  }
}


        .iso-badge {
          display: inline-block;
          color: #176b52;
          background: #e9f7f0;
          border-radius: 20px;
          padding: 5px 10px;
          font-size: 10px;
          font-weight: bold;
          letter-spacing: 0.5px;
        }

        .hero {
          background: linear-gradient(135deg, #102d50, #1d5487);
          color: white;
          padding: 65px 20px 75px;
          text-align: center;
        }

        .hero-content {
          max-width: 850px;
          margin: auto;
        }

        .hero-tag {
          font-size: 12px;
          letter-spacing: 2px;
          color: #f4c66b;
          font-weight: bold;
        }

        .hero h1 {
          font-size: 38px;
          line-height: 1.25;
          margin: 15px 0;
        }

        .hero-content > p {
          color: #e0eaf5;
          line-height: 1.7;
          margin: 0 auto;
          max-width: 650px;
        }

        .verify-card {
          background: white;
          color: #26364a;
          max-width: 520px;
          margin: 35px auto 0;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 12px 35px rgba(0,0,0,0.18);
          text-align: left;
        }

        .verify-card h2 {
          color: #173d68;
          text-align: center;
          margin: 0 0 10px;
          font-size: 23px;
        }

        .verify-card > p {
          color: #66758a;
          text-align: center;
          font-size: 14px;
          line-height: 1.6;
        }

        .verify-card input {
          width: 100%;
          padding: 14px;
          border: 1px solid #ccd5df;
          border-radius: 6px;
          font-size: 15px;
          margin-top: 15px;
        }

        .verify-card button {
          width: 100%;
          padding: 14px;
          margin-top: 12px;
          background: #e7a936;
          color: #172d48;
          border: none;
          border-radius: 6px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
        }

        .verify-card button:disabled {
          opacity: 0.7;
          cursor: wait;
        }

        .error {
          color: #dc3545 !important;
        }

        .valid-result {
          margin-top: 22px;
          padding: 18px;
          background: #effaf3;
          border: 1px solid #198754;
          border-radius: 8px;
          overflow-wrap: anywhere;
        }

        .valid-result h3 {
          color: #198754;
        }

        .invalid-result {
          margin-top: 22px;
          padding: 18px;
          background: #fff3f3;
          border: 1px solid #dc3545;
          color: #b02a37;
          border-radius: 8px;
        }

        .section {
          max-width: 1100px;
          margin: auto;
          padding: 60px 25px;
        }

        .section-heading {
          text-align: center;
          margin-bottom: 30px;
        }

        .section-heading span {
          color: #bd8a2c;
          font-size: 11px;
          font-weight: bold;
          letter-spacing: 2px;
        }

        .section-heading h2 {
          color: #173d68;
          font-size: 29px;
          margin: 9px 0;
        }

        .section-heading p {
          color: #718096;
          font-size: 14px;
        }

        .about-text {
          max-width: 780px;
          margin: auto;
          text-align: center;
          line-height: 1.9;
          color: #64748b;
          font-size: 16px;
        }

        .courses-section {
          max-width: none;
          background: #edf2f8;
          padding-left: max(25px, calc((100% - 1050px) / 2));
          padding-right: max(25px, calc((100% - 1050px) / 2));
        }

        .course-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
        }

        .course-card {
          background: white;
          border: 1px solid #e1e8f0;
          border-radius: 9px;
          padding: 23px;
          display: flex;
          align-items: center;
          gap: 17px;
          min-height: 100px;
          box-shadow: 0 3px 12px rgba(20,50,80,0.04);
        }

        .course-number, .centre-icon {
          min-width: 42px;
          height: 42px;
          border-radius: 8px;
          background: #eaf1fa;
          color: #173d68;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
        }

        .course-card h3 {
          font-size: 15px;
          line-height: 1.5;
          color: #263f5d;
          margin: 0;
        }

        .centre-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
        }

        .centre-card {
          background: white;
          border: 1px solid #e1e8f0;
          border-radius: 10px;
          padding: 25px;
          box-shadow: 0 4px 15px rgba(20,50,80,0.05);
          overflow-wrap: anywhere;
        }

        .centre-card h3 {
          color: #173d68;
          font-size: 18px;
          line-height: 1.5;
        }

        .centre-card p {
          font-size: 14px;
          line-height: 1.7;
          color: #64748b;
        }

        .centre-card a {
          color: #1b659d;
          text-decoration: none;
        }

        .details-section {
          background: #edf2f8;
          padding: 55px 25px;
        }

        .details-grid {
          max-width: 900px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
        }

        .detail-card {
          background: white;
          border-radius: 9px;
          padding: 25px;
          text-align: center;
          border: 1px solid #dfe7f0;
        }

        .detail-card h3 {
          color: #173d68;
        }

        .detail-card p {
          color: #64748b;
          line-height: 1.7;
          font-size: 14px;
        }

        .detail-card strong {
          color: #1b659d;
          font-size: 15px;
        }

        .contact-section {
          text-align: center;
          padding: 45px 20px;
          background: white;
        }

        .contact-section h2 {
          color: #173d68;
        }

        .contact-section p {
          color: #64748b;
        }

        .contact-section a {
          color: #1b659d;
          font-weight: bold;
          overflow-wrap: anywhere;
        }

        .footer {
          background: #102b49;
          color: white;
          text-align: center;
          padding: 28px 15px;
        }

        .footer h3 {
          margin: 0 0 10px;
          letter-spacing: 0.5px;
        }

        .footer p {
          color: #d0dceb;
          font-size: 13px;
          line-height: 1.6;
        }

        @media (max-width: 650px) {
          .header {
            padding: 14px 18px;
          }

          .header-inner {
            gap: 12px;
          }

          .logo {
            width: 65px;
            height: 65px;
          }

          .header h2 {
            font-size: 16px;
          }

          .header p {
            font-size: 11px;
          }

          .hero {
            padding: 45px 15px 55px;
          }

          .hero h1 {
            font-size: 28px;
          }

          .verify-card {
            padding: 22px 17px;
          }

          .section {
            padding: 45px 18px;
          }

          .section-heading h2 {
            font-size: 25px;
          }

          .course-grid,
          .centre-grid,
          .details-grid {
            grid-template-columns: 1fr;
          }

          .course-card {
            padding: 18px;
          }
        }

/* NAVIGATION MENU */
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  padding-bottom: 0;
  box-shadow: 0 3px 12px rgba(0,0,0,0.08);
}

.main-nav {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
  margin: 0 0 0 25px;
  flex-wrap: wrap;
}

.main-nav a {
  text-decoration: none;
  color: #ffffff;
  font-size: 13px;
  font-weight: bold;
  padding: 11px 18px;
  border: 2px solid #173d68;
  border-radius: 50px;
  background: #245d8b;
  white-space: nowrap;
  transition: all 0.3s ease;
}

.main-nav a:hover {
  background: #e5a936;
  color: #173d68;
  border-color: #173d68;
  box-shadow: 0 4px 12px rgba(0,0,0,0.18);
}
/* MENU SCROLL */
html {
  scroll-behavior: smooth;
  scroll-padding-top: 145px;
}

#about, #courses, #centres {
  scroll-margin-top: 145px;
}

/* COURSE DESIGN */
.courses-section {
  background: linear-gradient(135deg, #102b49, #1c5482);
}

.courses-section .section-heading h2,
.courses-section .section-heading p {
  color: white;
}

.courses-section .section-heading span {
  color: #f4c66b;
}

.course-grid {
  gap: 22px;
}

.course-card {
  background: linear-gradient(135deg, #ffffff, #eaf1fa);
  border: 1px solid rgba(255,255,255,0.5);
  border-left: 5px solid #e5a936;
  border-radius: 12px;
  padding: 25px;
  min-height: 115px;
  transition: transform 0.2s, box-shadow 0.2s;
}

.course-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 25px rgba(0,0,0,0.2);
}

.course-number {
  min-width: 48px;
  height: 48px;
  border-radius: 12px;
  background: #173d68;
  color: #ffffff;
  font-size: 20px;
}

/* COURSE ICONS */
.course-number::before {
  font-size: 22px;
}

/* CENTRE DESIGN */
#centres {
  background: linear-gradient(135deg, #e3ebf5, #c9d9eb);
  max-width: none;
  padding-left: max(25px, calc((100% - 1050px) / 2));
  padding-right: max(25px, calc((100% - 1050px) / 2));
}

#centres .centre-card {
  background: linear-gradient(145deg, #173d68, #245d8b);
  color: white;
  border: none;
  border-radius: 13px;
  padding: 28px;
  box-shadow: 0 10px 25px rgba(20,50,80,0.18);
  transition: transform 0.2s;
}

#centres .centre-card:hover {
  transform: translateY(-5px);
}

#centres .centre-card h3 {
  color: white;
  font-size: 19px;
}

#centres .centre-card p {
  color: #e2edf8;
}

#centres .centre-card a {
  color: #ffda86;
  font-weight: bold;
}

#centres .centre-icon {
  background: #e5a936;
  color: #173d68;
  width: 48px;
  height: 48px;
  border-radius: 12px;
}

/* MOBILE MENU */
@media (max-width: 650px) {
  .main-nav {
    gap: 5px;
    margin-top: 12px;
  }

  .main-nav a {
    font-size: 12px;
    padding: 9px 10px;
  }

  html {
    scroll-padding-top: 160px;
  }

  #about, #courses, #centres {
    scroll-margin-top: 160px;
  }
}

/* REGISTRATION AND ISO HIGHLIGHT */
.details-section {
  background: linear-gradient(135deg, #102b49, #1c5482);
  padding: 65px 25px;
}

.details-section .section-heading h2 {
  color: #ffffff;
}

.details-section .section-heading span {
  color: #f4c66b;
}

.details-grid {
  max-width: 950px;
  gap: 25px;
}

.detail-card {
  background: linear-gradient(145deg, #ffffff, #e9f0f8);
  border: none;
  border-top: 5px solid #e5a936;
  border-radius: 12px;
  padding: 32px 22px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.18);
  transition: transform 0.2s;
}

.detail-card:hover {
  transform: translateY(-5px);
}

.detail-card h3 {
  color: #173d68;
  font-size: 20px;
}

.detail-card p {
  color: #52647a;
  font-size: 15px;
}

.detail-card strong {
  display: inline-block;
  background: #173d68;
  color: #ffffff;
  padding: 11px 16px;
  border-radius: 7px;
  margin-top: 8px;
  font-size: 15px;
}

#certification {
  scroll-margin-top: 145px;
}
  /* COURSE NAME HIGHLIGHT */
.course-card h3 {
  color: #173d68;
  font-size: 19px;
  font-weight: 800;
  margin-top: 12px;
  letter-spacing: 0.3px;
}

/* CENTRE NAME HIGHLIGHT */
.centre-card h3 {
  color: #ffffff;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: 0.4px;
  border-bottom: 2px solid #e5a936;
  padding-bottom: 10px;
  display: inline-block;
}
.centre-card h3 {
  text-align: center;
  width: 100%;
}
/* COURSE DESCRIPTION AND DURATION */

.course-card {
  align-items: flex-start;
}

.course-icon {
  min-width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 25px;
}

.course-content {
  flex: 1;
  min-width: 0;
}

.course-content h3 {
  margin: 0 0 10px;
  font-size: 18px;
  line-height: 1.5;
  color: #173d68;
}

.course-description {
  color: #64748b;
  font-size: 13px;
  line-height: 1.7;
  margin: 0 0 12px;
}

.course-duration {
  display: inline-block;
  background: #eaf1fa;
  color: #173d68;
  padding: 7px 12px;
  border-radius: 6px;
  font-size: 13px;
  margin: 0;
}

@media (max-width: 650px) {
  .course-card {
    align-items: flex-start;
  }

  .course-content h3 {
    font-size: 16px;
  }
}
      `}</style>

    </main>
  );
}
