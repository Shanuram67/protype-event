import React from "react";
import qr from "../assets/qr.png";

const QRSection = () => {
  return (
    <section className="bg-gradient-to-r from-rose-100 to-rose-200 py-10 px-4 text-center">
      <h2 className="text-3xl font-bold text-rose-700 mb-4">Scan & Register</h2>
      <p className="text-gray-700 mb-6">Use the QR below to complete your registration or payment securely.</p>
      <div className="flex justify-center">
        <img
          src={qr}
          alt="Registration QR"
          className="w-48 h-48 border-4 border-rose-500 rounded-xl shadow-lg"
        />
      </div>
      <p className="mt-4 text-gray-600">UPI ID: <span className="font-semibold text-rose-700">vibrance2k26@upi</span></p>
    </section>
  );
};

export default QRSection;
