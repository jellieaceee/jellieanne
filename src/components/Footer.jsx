import React from "react";

const Footer = () => (
  <footer className="footer py-6 text-center text-sm opacity-80">
    <p>© 2025 JELLIEACEEE Portfolio. All rights reserved.</p>
    <p className="mt-2">Designed & Developed by Jellie Anne M. Ando</p>
    <p className="mt-1">
      <a href="/Contact.jsx" className="underline hover:opacity-70">
        Contact Me
      </a>{" "}
      | 
      <a 
        href="https://www.facebook.com/" 
        target="_blank" 
        className="underline hover:opacity-70 ml-1"
      >
        Facebook
      </a>
    </p>
  </footer>
);

export default Footer;
