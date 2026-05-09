import React, { useState, useRef, useEffect } from 'react';

const MenuReserve = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <section className="menu-reserve-section">
      <div className="menu-column menu-left">
        <h1 className="menu-title-massive" data-aos="fade-up" data-aos-delay="100">MENU</h1>
        
        <div className="menu-illustration-container" data-aos="zoom-in" data-aos-delay="200">
          <img src="/spaghetti_sketch.png" alt="Spaghetti Sketch" className="menu-illustration" />
        </div>
        
        <div className="menu-description-container">
          <p className="menu-description" data-aos="fade-up" data-aos-delay="300">
            <span className="drop-cap">S</span>easonal plates, bold flavors, and a menu that feels Roman at heart with a more current edge. From comforting classics to fresh twists, it is the kind of food that keeps the whole table busy and the wine flowing. Some dishes feel familiar, others bring a sharper turn, but all of them are made to be ordered together, shared slowly, and gone faster than expected.
          </p>
          
          <div className="nav-dropdown-container" data-aos="fade-up" data-aos-delay="400" ref={dropdownRef}>
            <button className="btn-view-menu" onClick={() => setIsOpen(!isOpen)}>VIEW MENU</button>
            <div className={`nav-dropdown-menu ${isOpen ? 'open' : ''}`}>
              <a href="#">Food Menu</a>
              <a href="#">Bar Menu</a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="menu-vertical-divider" data-aos="fade-down" data-aos-delay="300"></div>
      
      <div className="menu-column menu-right">
        <div className="reserve-block" data-aos="fade-up" data-aos-delay="100">
          <p className="reserve-small">BOOK NOW</p>
          <h2 className="reserve-massive">RESERVE</h2>
        </div>
        
        <div className="telephone-illustration-container" data-aos="zoom-in" data-aos-delay="200">
          <img src="/telephone_sketch.png" alt="Telephone Sketch" className="telephone-illustration" />
        </div>
        
        <div className="contact-info-container">
          <a href="tel:+919503372647" className="contact-phone" data-aos="fade-up" data-aos-delay="300" style={{textDecoration: 'none', color: 'inherit', display: 'block', marginBottom: '2rem'}}>+91 950 337 2647</a>
          
          <div className="contact-block" data-aos="fade-up" data-aos-delay="400">
            <h4>OPENING TIMES</h4>
            <p>Mon. Tues. Wedn. Thurs.</p>
            <p>06:30 - 22:00</p>
          </div>
          
          <div className="contact-block" data-aos="fade-up" data-aos-delay="500">
            <h4>ADDRESS</h4>
            <p>Ground Floor, Sharyans Audeu,</p>
            <p>Fun Cinema Lane, Off Veera Desai Road,</p>
            <p>Andheri West, Mumbai,</p>
            <p>Maharashtra 400053</p>
          </div>
          
          <div className="contact-block" data-aos="fade-up" data-aos-delay="600">
            <h4>MAIL</h4>
            <p>reservations@bombeyhotel.com</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuReserve;
