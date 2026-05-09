import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  // Brand name to repeat in the marquee
  const brandName = "BOMBEY COCKTAIL BAR";
  // Repeat the text enough times to fill the screen and loop smoothly
  const marqueeItems = new Array(6).fill(brandName);

  return (
    <footer className="footer-section">
      {/* Scrolling Marquee */}
      <div className="marquee-container">
        <motion.div
          className="marquee-track"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 40, repeat: Infinity }}
        >
          {marqueeItems.map((item, index) => (
            <span key={index} className="marquee-item">
              {item} <span className="marquee-separator">✦</span>
            </span>
          ))}
          {/* Duplicate for infinite loop effect */}
          {marqueeItems.map((item, index) => (
            <span key={`duplicate-${index}`} className="marquee-item">
              {item} <span className="marquee-separator">✦</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Footer Links Container */}
      <div className="footer-links-container">
        <div className="footer-grid">

          <div className="footer-column" data-aos="fade-up" data-aos-delay="100">
            {/* <h3 className="footer-logo">BOMBEY</h3> */}
            <a href="https://maps.google.com/?q=Bombay+Cocktail+Bar,+Andheri+West,+Mumbai" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
              <p className="footer-address">
                Ground Floor, Sharyans Audeu,<br />
                Fun Cinema Lane, Off Veera Desai Road,<br />
                Andheri West, Mumbai,<br />
                Maharashtra 400053
              </p>
            </a>
          </div>

          <div className="footer-column" data-aos="fade-up" data-aos-delay="200">
            <h4>EXPLORE</h4>
            <a href="#">Home</a>
            <a href="#">Events</a>
            <a href="#">Menu</a>
            <a href="#">Gallery</a>
          </div>

          <div className="footer-column" data-aos="fade-up" data-aos-delay="300">
            <h4>SOCIAL</h4>
            <a href="#">Instagram</a>
            <a href="#">Facebook</a>
            {/* <a href="#">Twitter</a> */}
          </div>

          <div className="footer-column" data-aos="fade-up" data-aos-delay="400">
            <h4>CONTACT</h4>
            <a href="tel:+919503372647">+91 950 337 2647</a>
            <a href="mailto:reservations@bombeyhotel.com">reservations@bombeyhotel.com</a>
          </div>

        </div>

        <div className="footer-bottom" data-aos="fade-in" data-aos-delay="500">
          <p>&copy; {new Date().getFullYear()} Bombey Cocktail Bar. All Rights Reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
