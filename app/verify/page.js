
"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

export default function VerifyPage() {
  const [certificateNo, setCertificateNo] = useState("");
  const [certificate, setCertificate] = useState(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  async function runVerification(number) {
    if (!number.trim()) return;

    setCertificateNo(number);
    setLoading(true);
    setSearched(false);
    setCertificate(null);

    try {
      const response = await fetch("/data/certificates.json");
      if (!response.ok) throw new Error("Data unavailable");

      const data = await response.json();

      const found = data.certificates.find(
        (item) =>
          item.certificateNo?.toLowerCase() ===
          number.trim().toLowerCase()
      );

      setCertificate(found || null);
      setSearched(true);
    } catch {
      setCertificate(null);
      setSearched(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qrCertificateNo = params.get("certificate");

    if (qrCertificateNo) {
      runVerification(qrCertificateNo);
    }
  }, []);

  async function verifyCertificate(e) {
    e.preventDefault();
    await runVerification(certificateNo);
  }

  const isValid = certificate?.status?.toLowerCase() === "valid";

  return (
    <main style={{
      minHeight: "100vh",
      background: "#f3f6fb",
      fontFamily: "Arial, sans-serif",
      padding: "35px 16px",
      boxSizing: "border-box"
    }}>

      <div style={{
        maxWidth: "680px",
        margin: "auto",
        background: "#ffffff",
        borderRadius: "16px",
        padding: "30px",
        boxShadow: "0 8px 30px rgba(20,45,80,0.09)",
        boxSizing: "border-box"
      }}>

        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <Image
            src="/bsef-logo.png"
            alt="BSEF Logo"
            width={90}
            height={90}
            style={{ objectFit: "contain", margin: "auto" }}
          />

          <h2 style={{
            color: "#173d68",
            fontSize: "22px",
            margin: "10px 0 5px"
          }}>
            BS EDUCATION FOUNDATION
          </h2>

          <p style={{ color: "#666", fontSize: "13px", margin: "5px 0" }}>
            ISO 9001:2015 Certified
          </p>

          <div style={{
            width: "65px",
            height: "3px",
            background: "#d6a63c",
            margin: "18px auto"
          }} />

          <h1 style={{
            color: "#173d68",
            fontSize: "26px",
            margin: 0
          }}>
            Certificate Verification
          </h1>

          <p style={{ color: "#777", fontSize: "14px" }}>
            Verify the authenticity of your certificate
          </p>
        </div>

        <form onSubmit={verifyCertificate}>
          <label style={{
            display: "block",
            color: "#25364b",
            fontWeight: "bold",
            marginBottom: "9px"
          }}>
            Enter Certificate Number
          </label>

          <input
            type="text"
            value={certificateNo}
            onChange={(e) => setCertificateNo(e.target.value)}
            placeholder="Example: BSEF/CCA/2026/0128"
            required
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "15px",
              border: "1px solid #ccd5e1",
              borderRadius: "8px",
              fontSize: "16px",
              outlineColor: "#173d68"
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "15px",
              marginTop: "16px",
              background: loading ? "#8295aa" : "#173d68",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: loading ? "wait" : "pointer"
            }}
          >
            {loading ? "Verifying Certificate..." : "VERIFY CERTIFICATE"}
          </button>
        </form>

        {searched && (
          <div style={{ marginTop: "28px" }}>

            {certificate && isValid ? (
              <div style={{
                border: "1px solid #198754",
                borderRadius: "12px",
                overflow: "hidden",
                background: "#ffffff"
              }}>

                <div style={{
                  background: "#198754",
                  color: "white",
                  padding: "20px",
                  textAlign: "center"
                }}>
                  <div style={{ fontSize: "35px" }}>✓</div>
                  <h2 style={{ margin: "5px 0", fontSize: "23px" }}>
                    VERIFIED
                  </h2>
                  <p style={{ margin: 0, fontSize: "13px" }}>
                    Certificate successfully verified
                  </p>
                </div>

                <div style={{ padding: "22px" }}>
                  <h3 style={{
                    color: "#173d68",
                    marginTop: 0,
                    borderBottom: "1px solid #e5eaf0",
                    paddingBottom: "12px"
                  }}>
                    Student Details
                  </h3>

                  {[
                    ["Certificate No", certificate.certificateNo],
                    ["Enrollment No", certificate.enrollmentNo],
                    ["Student Name", certificate.studentName],
                    ["Father's Name", certificate.fatherName],
                    ["Course", certificate.course],
                    ["Duration", certificate.duration],
                    ["Issue Date", certificate.issueDate],
                    ["Result", certificate.result],
                    ["Status", certificate.status]
                  ].map(([label, value]) => (
                    <div key={label} style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "5px",
                      padding: "11px 0",
                      borderBottom: "1px solid #edf0f4",
                      fontSize: "14px"
                    }}>
                      <span style={{
                        color: "#667085",
                        width: "145px",
                        fontWeight: "bold"
                      }}>
                        {label}
                      </span>
                      <span style={{
                        color: "#25364b",
                        flex: 1,
                        fontWeight: "500",
                        overflowWrap: "anywhere"
                      }}>
                        {value || "-"}
                      </span>
                    </div>
                  ))}

                  <div style={{
                    marginTop: "22px",
                    padding: "15px",
                    background: "#f0fff5",
                    border: "1px solid #c5e8d2",
                    borderRadius: "8px",
                    textAlign: "center"
                  }}>
                    <p style={{
                      color: "#198754",
                      fontSize: "14px",
                      fontWeight: "bold",
                      margin: 0
                    }}>
                      This certificate has been issued by BS EDUCATION FOUNDATION.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{
                border: "1px solid #dc3545",
                borderRadius: "12px",
                overflow: "hidden",
                background: "#fff"
              }}>
                <div style={{
                  background: "#dc3545",
                  color: "white",
                  padding: "20px",
                  textAlign: "center"
                }}>
                  <div style={{ fontSize: "35px" }}>✕</div>
                  <h2 style={{ margin: "5px 0" }}>NOT VERIFIED</h2>
                  <p style={{ margin: 0, fontSize: "13px" }}>
                    Certificate verification failed
                  </p>
                </div>

                <div style={{
                  padding: "20px",
                  textAlign: "center",
                  color: "#b02a37",
                  fontSize: "14px",
                  lineHeight: 1.6
                }}>
                  <p style={{ margin: 0 }}>
                    This certificate number has not been issued by
                    <strong> BS EDUCATION FOUNDATION.</strong>
                  </p>
                  <p style={{ color: "#777", marginBottom: 0 }}>
                    Please check the certificate number and try again.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

      </div>

      <p style={{
        textAlign: "center",
        color: "#7b8492",
        marginTop: "25px",
        fontSize: "13px"
      }}>
        © BS EDUCATION FOUNDATION | All Rights Reserved
      </p>

    </main>
  );
}
