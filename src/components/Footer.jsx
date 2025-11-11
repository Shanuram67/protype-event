import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-rose-900 text-rose-50 py-10 px-6 md:px-20">
      <div className="grid md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-xl font-bold mb-3">VIBRANCE 2k26</h2>
          <p className="text-sm text-rose-200">
            Annual National-Level Cultural & Sports Fest organized by <br />
            <span className="font-semibold">XYZ College of Engineering</span>
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3">Contact Us</h2>
          <p className="flex items-center gap-2 text-sm text-rose-200">
            <FaMapMarkerAlt /> XYZ College, Chennai, Tamil Nadu - 600100
          </p>
          <p className="flex items-center gap-2 text-sm text-rose-200">
            <FaPhoneAlt /> +91 98765 43210
          </p>
          <p className="flex items-center gap-2 text-sm text-rose-200">
            <FaEnvelope /> vibrance2k26@xyzcollege.edu
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3">Follow Us</h2>
          <div className="flex gap-4 text-lg">
            <a href="#" className="hover:text-rose-300"><FaFacebookF /></a>
            <a href="#" className="hover:text-rose-300"><FaInstagram /></a>
            <a href="#" className="hover:text-rose-300"><FaTwitter /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-rose-700 mt-8 pt-4 text-center text-sm text-rose-300">
        © 2025 Vibrance 2k26 | Designed by XYZ College Web Team
      </div>
    </footer>
  );
};

export default Footer;
