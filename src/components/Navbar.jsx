import React, { useState, useRef, useEffect } from 'react';
import { MapPin } from 'lucide-react';

const Navbar = () => {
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
    <nav className="navbar-video">
      <div className="nav-dropdown-container" ref={dropdownRef}>
        <button className="btn-red btn-menu" onClick={() => setIsOpen(!isOpen)}>MENU</button>
        <div className={`nav-dropdown-menu ${isOpen ? 'open' : ''}`}>
          <a href="#">Food Menu</a>
          <a href="#">Bar Menu</a>
        </div>
      </div>
      
      <div className="nav-logo-center">
        <img src="/bcb_logo_transparent.avif" alt="Brand Logo" className="nav-logo-img" />
      </div>
      
      <div className="nav-actions-right">
        <a href="https://maps.google.com/?q=Bombay+Cocktail+Bar,+Andheri+West,+Mumbai" target="_blank" rel="noopener noreferrer" className="btn-icon-dark" style={{ textDecoration: 'none' }}>
          <MapPin size={20} color="white" />
        </a>
        <a href="tel:+919503372647" className="btn-red btn-call" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>CALL US</a>
      </div>
    </nav>
  );
};

export default Navbar;
