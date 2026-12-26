
"use client";
import Image from "next/image";
import { useState } from "react";

export default function VerifyPage() {
  const [certificateNo, setCertificateNo] = useState("");
  const [certificate, setCertificate] = useState(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  async function verifyCertificate(e) {
    e.preventDefault();

    if (!certificateNo.trim()) return;

    setLoading(true);
    setSearched(false);
    setCertificate(null);

    try {
      const response = await fetch("/data/certificates.json");
      const data = await response.json();

      const found = data.certificates.find(
        (item) =>
          item.certificateNo.toLowerCase() ===
          certificateNo.trim().toLowerCase()
      );

      setCertificate(found || null);
      setSearched(true);
    } catch (error) {
      setSearched(true);
      setCertificate(null);
    }

    setLoading(false);
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#f3f5f9",
      fontFamily: "Arial, sans-serif",
      padding: "40px 20px"
    }}>

      <div style={{
        maxWidth: "650px",
        margin: "auto",
        background: "white",
        padding: "35px",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)"
      }}>

        <h1 style={{
          color: "#173d68",
          textAlign: "center"
        }}>
          Certificate Verification
        </h1>

      <div style={{
  textAlign: "center",
  marginBottom: "30px"
}}>
  <Image
    src="/bsef-logo.png"
    alt="BSEF Logo"
    width={90}
    height={90}
    style={{ objectFit: "contain", margin: "auto" }}
  />

  <p style={{ color: "#173d68", fontWeight: "bold" }}>
    BS EDUCATION FOUNDATION
  </p>

  <p style={{ color: "#666", fontSize: "13px" }}>
    ISO 9001:2015 Certified
  </p>
</div>

        <form onSubmit={verifyCertificate}>

          <label style={{
            display: "block",
            marginBottom: "10px",
            fontWeight: "bold"
          }}>
            Enter Certificate Number
          </label>

          <input
            type="text"
            value={certificateNo}
            onChange={(e) => setCertificateNo(e.target.value)}
            placeholder="Example: BSEF-CCA-2026-0001"
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "14px",
              border: "1px solid #ccc",
              borderRadius: "6px",
              fontSize: "16px"
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "14px",
              marginTop: "18px",
              background: "#173d68",
              color: "white",
              border: "none",
              borderRadius: "6px",
              fontSize: "16px",
              cursor: "pointer"
            }}
          >
            {loading ? "Verifying..." : "Verify Certificate"}
          </button>

        </form>

        {searched && (
          <div style={{ marginTop: "30px" }}>

            {certificate && certificate.status === "Valid" ? (
              <div style={{
                border: "1px solid #198754",
                borderRadius: "8px",
                padding: "20px",
                background: "#f0fff5"
              }}>

                <h2 style={{ color: "#198754" }}>
                  ✓ Certificate Verified
                </h2>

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
            ) : (
              <div style={{
                border: "1px solid #dc3545",
                borderRadius: "8px",
                padding: "20px",
                background: "#fff5f5",
                color: "#b02a37"
              }}>
                <h3>✕ Certificate Not Found / Invalid</h3>
                <p>Please check the Certificate Number and try again.</p>
              </div>
            )}

          </div>
        )}

      </div>

      <p style={{
        textAlign: "center",
        color: "#777",
        marginTop: "25px",
        fontSize: "13px"
      }}>
        © BS EDUCATION FOUNDATION | All Rights Reserved
      </p>

    </main>
  );
}
