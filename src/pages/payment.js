"use client";

import React, { useState } from "react";

export default function Payment() {
  const [status, setStatus] = useState("idle");

  const handlePayment = () => {
    setStatus("processing");
    setTimeout(() => {
      setStatus("success");
    }, 2000); // simulate 2 seconds processing
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        backgroundColor: "#f0f4f8",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        padding: "20px",
      }}
    >
      <h1 style={{ color: "#333", marginBottom: "30px" }}>Payment Gateway</h1>

      <div
        style={{
          backgroundColor: "#fff",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 6px 12px rgba(0,0,0,0.15)",
          width: "350px",
          maxWidth: "100%",
          textAlign: "center",
        }}
      >
        {status === "idle" && (
          <>
            <p style={{ color: "#555", marginBottom: "20px" }}>
              Enter your payment details below.
            </p>

            <input
              type="text"
              placeholder="Cardholder Name"
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "12px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                fontSize: "14px",
              }}
            />
            <input
              type="text"
              placeholder="Card Number"
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "12px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                fontSize: "14px",
              }}
            />

            <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
              <input
                type="text"
                placeholder="MM/YY"
                style={{
                  flex: 1,
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                  fontSize: "14px",
                }}
              />
              <input
                type="text"
                placeholder="CVV"
                style={{
                  flex: 1,
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                  fontSize: "14px",
                }}
              />
            </div>

            <button
              onClick={handlePayment}
              style={{
                marginTop: "15px",
                width: "100%",
                padding: "12px",
                borderRadius: "6px",
                border: "none",
                backgroundColor: "#4CAF50",
                color: "white",
                fontSize: "16px",
                cursor: "pointer",
              }}
            >
              Pay ₹499
            </button>
          </>
        )}

        {status === "processing" && (
          <p style={{ color: "#555", fontStyle: "italic" }}>Processing Payment...</p>
        )}

        {status === "success" && (
          <div style={{ color: "#2e7d32" }}>
            <h3 style={{ marginBottom: "10px" }}>✅ Payment Successful!</h3>
            <p>Thank you for booking your therapy session.</p>
          </div>
        )}
      </div>
    </div>
  );
}
