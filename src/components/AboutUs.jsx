import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const cards = [
  { 
    id: 1, 
    color: '#0078d4', // Blue
    title: 'Designer Rooms<br/>and State-of-the-<br/>Art Amenities!', 
    // Umbrella and table icon
    icon: 'M12,6 A4,4 0 0,0 8,10 H16 A4,4 0 0,0 12,6 Z M11,10 v6 h-2 v-6 M13,10 v6 h2 v-6 M5,14 v4 h2 v-4 M17,14 v4 h2 v-4', 
    img: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 2, 
    color: '#ff4b2b', // Red/Orange
    title: 'Safest hostels in<br/>india | 360° CCTV &<br/>Biometric security', 
    // Shield/Star icon
    icon: 'M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z', 
    img: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 3, 
    color: '#2e7d32', // Green
    title: 'Progressive<br/>No restriction<br/>Vibes!', 
    // People/Community icon
    icon: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z', 
    img: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 4, 
    color: '#fbc02d', // Yellow
    title: 'Premium Co-working<br/>spaces and high-<br/>speed WiFi', 
    // Wifi/Laptop icon
    icon: 'M20 18c1.1 0 1.99-.9 1.99-2L22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4z', 
    img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800' 
  },
];

const AboutUs = () => {
  const targetRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Slider starts half-visible (50vw) when user enters the section
  const sliderX = useTransform(scrollYProgress, [0, 1], ["50vw", "-150vw"]);

  return (
    <section ref={targetRef} className="horizontal-scroll-section">
      <div className="sticky-container">
        
        {/* Background Faded Text */}
        <div className="bg-faded-text">
          <div>WELCOME</div>
          <div>TO TRIBE LIFE</div>
        </div>

        <div className="foreground-text-container">
          <div className="text-left-block" data-aos="fade-right">
            <h3>A PLACE WHERE YOU</h3>
            <h2>FIND <span className="text-italic-red">YOUR</span> PEOPLE</h2>
          </div>
          <div className="text-right-block" data-aos="fade-left" data-aos-delay="200">
            <h3>SHARE EXPERIENCES AND</h3>
            <h2><span className="text-italic-red">GROW</span> TOGETHER.</h2>
          </div>
        </div>

        {/* Horizontal Slider (Colorful Cards) */}
        <motion.div style={{ x: sliderX }} className="slider-track">
          {cards.map((card) => (
            <div key={card.id} className="slider-card" style={{ backgroundColor: card.color }}>
              
              {/* Card Text & Icon */}
              <div className="slider-card-content">
                <div className="slider-card-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d={card.icon} />
                  </svg>
                </div>
                <h2 dangerouslySetInnerHTML={{ __html: card.title }} />
              </div>

              {/* Card Image with Diagonal Cut */}
              <div className="slider-card-img-container">
                <img src={card.img} alt="card" className="slider-card-img" />
              </div>
              
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default AboutUs;
