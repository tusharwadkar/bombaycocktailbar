import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const eventsData = [
  {
    id: 1,
    title: 'Neon Nights',
    img: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=800',
    video: '/bg.mp4'
  },
  {
    id: 2,
    title: 'Acoustic Sessions',
    img: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=800',
    video: '/bg.mp4'
  },
  {
    id: 3,
    title: 'DJ Live Set',
    img: 'https://images.unsplash.com/photo-1574391884720-bbc3740c59d1?auto=format&fit=crop&q=80&w=800',
    video: '/bg.mp4'
  },
  {
    id: 4,
    title: 'Cocktail Masterclass',
    img: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800',
    video: '/bg.mp4'
  },
  {
    id: 5,
    title: 'Sunset Rooftop',
    img: 'https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&q=80&w=800',
    video: '/bg.mp4'
  }
];

const EventCard = ({ event }) => {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div 
      className="event-card"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <img 
        src={event.img} 
        alt={event.title} 
        className={`event-media event-img ${isHovered ? 'hidden' : 'visible'}`} 
      />
      <video 
        ref={videoRef}
        src={event.video}
        className={`event-media event-video ${isHovered ? 'visible' : 'hidden'}`}
        muted
        loop
        playsInline
      />
      <div className="event-card-overlay">
        <h3>{event.title}</h3>
      </div>
    </div>
  );
};

const Events = () => {
  // Duplicate array for infinite scroll effect
  const sliderItems = [...eventsData, ...eventsData];

  return (
    <section className="events-section">
      {/* Title Block */}
      <div className="events-title-container" data-aos="fade-up">
        <h3 className="events-title-small">CURATING EXCEPTIONAL MOMENTS FOR</h3>
        <h1 className="events-title-large font-condensed">UNFORGETTABLE NIGHTS</h1>
        <h3 className="events-title-small">DISCOVER OUR EXCLUSIVE UPCOMING EVENTS</h3>
      </div>

      {/* Auto Slider */}
      <div className="events-slider-container">
        <motion.div 
          className="events-slider-track"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 12, repeat: Infinity }}
        >
          {sliderItems.map((event, index) => (
            <EventCard key={`${event.id}-${index}`} event={event} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Events;
