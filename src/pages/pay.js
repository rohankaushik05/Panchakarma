"use client";

import { useState } from "react";

export default function PaymentPage() {
  const [status, setStatus] = useState("idle");

  const handlePayment = () => {
    setStatus("processing");
    setTimeout(() => {
      setStatus("success");
    }, 2000); // 2 seconds delay to simulate processing
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-2xl rounded-2xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center mb-6">Payment Gateway</h2>

        {status === "idle" && (
          <>
            <p className="mb-4 text-gray-700 text-center">
              Please enter your card details below to proceed.
            </p>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Cardholder Name"
                className="border w-full p-2 rounded-md"
              />
              <input
                type="text"
                placeholder="Card Number"
                className="border w-full p-2 rounded-md"
              />
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="border w-1/2 p-2 rounded-md"
                />
                <input
                  type="text"
                  placeholder="CVV"
                  className="border w-1/2 p-2 rounded-md"
                />
              </div>

              <button
                onClick={handlePayment}
                className="bg-blue-600 text-white w-full py-2 rounded-md hover:bg-blue-700 transition"
              >
                Pay ₹499
              </button>
            </div>
          </>
        )}

        {status === "processing" && (
          <div className="text-center text-gray-600 animate-pulse">Processing Payment...</div>
        )}

        {status === "success" && (
          <div className="text-center text-green-600">
            <h3 className="text-xl font-bold mb-2">✅ Payment Successful!</h3>
            <p>Thank you for booking your therapy session.</p>
          </div>
        )}
      </div>
    </div>
  );
}
