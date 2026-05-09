import React, { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Events from './components/Events'
import MenuReserve from './components/MenuReserve'
import Footer from './components/Footer'
import AOS from 'aos'
import 'aos/dist/aos.css'

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
      offset: 50,
    });
  }, []);

  return (
    <main style={{ backgroundColor: '#1a1a1a', minHeight: '100vh' }}>
      {/* 
        The layout uses a unified container for the Hero section 
        where the Navbar sits over the full-width video.
      */}
      <div className="main-wrapper">
        <Navbar />
        <Hero />
      </div>
      <Events />
      <MenuReserve />
      <Footer />
    </main>
  )
}

export default App
