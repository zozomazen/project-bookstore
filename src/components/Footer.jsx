// src/components/Footer.jsx
import React from "react";

function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-3 mt-5">
      <p className="mb-0">📚 مشروع مكتبة بسيط باستخدام React & Bootstrap</p>
      <p className="mb-0">جميع الحقوق محفوظة © {new Date().getFullYear()}</p>
    </footer>
  );
}

export default Footer;
