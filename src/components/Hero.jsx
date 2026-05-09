import React from 'react';

const Hero = () => {
  return (
    <section className="hero-video-section">
      {/* Video Background */}
      <video autoPlay loop muted playsInline className="hero-video-bg">
        <source src="/bg.mp4" type="video/mp4" />
      </video>
      

      {/* Bottom Right Floating Action Buttons */}
      <div className="floating-action-buttons">
        <a href="https://wa.me/919503372647" target="_blank" rel="noopener noreferrer" className="fab fab-green">
          <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" width="24" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
