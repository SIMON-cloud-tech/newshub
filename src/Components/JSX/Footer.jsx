import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../CSS/Footer.css";
import { FaTwitter, FaFacebookF, FaInstagram, FaLinkedin, FaYoutube, FaEnvelope, FaPhone, FaMapMarkerAlt, FaArrowUp } from "react-icons/fa";

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail("");
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Left Section: Logo & About */}
        <div className="footer-section">
          <div className="footer-brand">
            <h2 className="footer-logo">NewsHub</h2>
            <div className="footer-tagline">Your Premium News Source</div>
          </div>
          <p className="footer-about">
            Stay ahead with breaking news, in-depth analysis, and comprehensive coverage across technology, business, health, sports, science, and entertainment.
          </p>
          <div className="footer-contact-info">
            <div className="contact-item">
              <FaEnvelope className="contact-icon" />
              <span>contact@newshub.com</span>
            </div>
            <div className="contact-item">
              <FaPhone className="contact-icon" />
              <span>+1 (555) 123‑4567</span>
            </div>
            <div className="contact-item">
              <FaMapMarkerAlt className="contact-icon" />
              <span>New York, NY 10001</span>
            </div>
          </div>
        </div>

        {/* Middle Section: Quick Links */}
        <div className="footer-section">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links">
            <li><Link to="/general">General News</Link></li>
            <li><Link to="/technology">Technology</Link></li>
            <li><Link to="/business">Business</Link></li>
            <li><Link to="/health">Health</Link></li>
            <li><Link to="/sports">Sports</Link></li>
            <li><Link to="/science">Science</Link></li>
            <li><Link to="/entertainment">Entertainment</Link></li>
            <li><Link to="/politics">Politics</Link></li>
          </ul>
        </div>

        {/* Third Section: Categories */}
        <div className="footer-section">
          <h3 className="footer-heading">Categories</h3>
          <ul className="footer-links">
            <li><Link to="/education">Education</Link></li>
            <li><Link to="/world">World News</Link></li>
            <li><Link to="/economy">Economy</Link></li>
            <li><Link to="/culture">Culture</Link></li>
            <li><Link to="/lifestyle">Lifestyle</Link></li>
            <li><Link to="/opinion">Opinion</Link></li>
            <li><Link to="/podcasts">Podcasts</Link></li>
            <li><Link to="/videos">Videos</Link></li>
          </ul>
        </div>

        {/* Right Section: Newsletter & Socials */}
        <div className="footer-section">
          <h3 className="footer-heading">Stay Connected</h3>
          <p className="newsletter-desc">Subscribe to our newsletter for daily updates and exclusive content.</p>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="newsletter-input"
              required
            />
            <button type="submit" className="newsletter-btn">
              Subscribe
            </button>
          </form>
          {subscribed && <div className="subscription-success">Successfully subscribed!</div>}
          
          <div className="footer-socials">
            <a href="https://twitter.com/newshub" target="_blank" rel="noopener noreferrer" className="social-link">
              <FaTwitter />
            </a>
            <a href="https://facebook.com/newshub" target="_blank" rel="noopener noreferrer" className="social-link">
              <FaFacebookF />
            </a>
            <a href="https://instagram.com/newshub" target="_blank" rel="noopener noreferrer" className="social-link">
              <FaInstagram />
            </a>
            <a href="https://linkedin.com/company/newshub" target="_blank" rel="noopener noreferrer" className="social-link">
              <FaLinkedin />
            </a>
            <a href="https://youtube.com/newshub" target="_blank" rel="noopener noreferrer" className="social-link">
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>&copy; {new Date().getFullYear()} NewsHub. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/cookies">Cookie Policy</Link>
            <Link to="/sitemap">Sitemap</Link>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button className="back-to-top" onClick={scrollToTop} aria-label="Back to top">
        <FaArrowUp />
      </button>
    </footer>
  );
}

export default Footer;
