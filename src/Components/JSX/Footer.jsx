import React from "react";
import "../CSS/Footer.css";
import { FaTwitter, FaFacebookF, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Left Section: Logo & About */}
        <div className="footer-section">
          <h2 className="footer-logo">News Website</h2>
          <p className="footer-about">
            Your trusted source for the latest headlines across technology,
            business, health, sports, science, and entertainment.
          </p>
        </div>

        {/* Middle Section: Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><a href="/general">General</a></li>
            <li><a href="/technology">Technology</a></li>
            <li><a href="/business">Business</a></li>
            <li><a href="/health">Health</a></li>
            <li><a href="/sports">Sports</a></li>
            <li><a href="/science">Science</a></li>
            <li><a href="/entertainment">Entertainment</a></li>
          </ul>
        </div>

        {/* Right Section: Contact & Socials */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: support@newswebsite.com</p>
          <p>Phone: +1 (555) 123‑4567</p>
          <div className="footer-socials">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <FaTwitter />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebookF />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} News Website. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
