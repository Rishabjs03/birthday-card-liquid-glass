"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import AppleHero from "../components/AppleHero";
import Stack from "../components/Stack";

export default function Home() {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  // Images for the stacks
  const stack1Images = [
    "https://images.unsplash.com/photo-1530103043960-ef38714abb15?q=80&w=500&auto=format",
    "https://images.unsplash.com/photo-1464347719102-1c25526ea020?q=80&w=500&auto=format",
    "https://images.unsplash.com/photo-1549417229-aa67d3263c09?q=80&w=500&auto=format",
    "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=500&auto=format"
  ];

  const stack2Images = [
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=500&auto=format",
    "https://images.unsplash.com/photo-1514525253361-b83f859b73c0?q=80&w=500&auto=format",
    "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=500&auto=format",
    "https://images.unsplash.com/photo-1533294160622-d5fece3e080d?q=80&w=500&auto=format"
  ];

  const stack3Images = [
    "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=500&auto=format",
    "https://images.unsplash.com/photo-1533294485640-5a397836d52f?q=80&w=500&auto=format",
    "https://images.unsplash.com/photo-1470753937643-efeb931202a9?q=80&w=500&auto=format",
    "https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?q=80&w=500&auto=format"
  ];

  // Framer Motion for 3D Parallax...
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 100, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 100, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["2deg", "-2deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-2deg", "2deg"]);

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const xPct = (clientX / innerWidth) - 0.5;
    const yPct = (clientY / innerHeight) - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const rowVariants = {
    hidden: { opacity: 0, y: 50 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <main 
      className="app-container" 
      onMouseMove={handleMouseMove} 
      onMouseLeave={handleMouseLeave}
    >
      {/* Background video - FIXED */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="video-bg"
        src="/daisies.mp4"
      >
        Your browser does not support the video tag.
      </video>

      {/* Overlay - FIXED */}
      <div className="bg-overlay"></div>

      {/* Liquid Design Container (Clean/Neutral) */}
      <div className="liquid-container"></div>

      {/* The scrolling glass card */}
      <motion.article 
        className="glass-card"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d"
        }}
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="card-glare"></div>
        
        {/* Audio Toggle Button inside the card corner */}
        <button className="audio-toggle-card" onClick={toggleSound} title={isMuted ? "Unmute" : "Mute"}>
          <AnimatePresence mode="wait">
            {isMuted ? (
              <motion.div key="muted" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>
              </motion.div>
            ) : (
              <motion.div key="unmuted" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="sound-waves">
                <span></span><span></span><span></span>
              </motion.div>
            )}
          </AnimatePresence>
        </button>

        {/* Apple-style Hello Hero Section */}
        <AppleHero />

        {/* Row 1: Para | Box */}
        <motion.section 
          variants={rowVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="content-row"
        >
          <div className="para-content">
            <h2 className="subtitle" style={{ color: 'white', marginBottom: '20px', fontSize: '2rem' }}>A New Chapter</h2>
            <p className="subtitle">
              Today marks the beginning of another beautiful journey. May your path be filled with 
              unending joy, laughter, and the kind of moments that take your breath away. 
              You deserve every bit of happiness the world has to offer.
            </p>
          </div>
          <div className="image-box">
            <Stack 
              randomRotation={true} 
              sendToBackOnClick={true}
              cards={stack1Images.map((src, i) => (
                <img key={i} src={src} alt="celebration" className="card-image" />
              ))}
            />
          </div>
        </motion.section>

        {/* Row 2: Box | Para */}
        <motion.section 
          variants={rowVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="content-row reverse"
        >
          <div className="para-content">
            <h2 className="subtitle" style={{ color: 'white', marginBottom: '20px', fontSize: '2rem' }}>Radiant Energy</h2>
            <p className="subtitle">
              Your spirit is a light that inspires everyone around you. Thank you for being the 
              amazing person you are. May this year be your most radiant one yet, 
              full of growth, success, and love.
            </p>
          </div>
          <div className="image-box">
            <Stack 
              randomRotation={true} 
              sendToBackOnClick={true}
              cards={stack2Images.map((src, i) => (
                <img key={i} src={src} alt="moments" className="card-image" />
              ))}
            />
          </div>
        </motion.section>

        {/* Row 3: Para | Box */}
        <motion.section 
          variants={rowVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="content-row"
        >
          <div className="para-content">
            <h2 className="subtitle" style={{ color: 'white', marginBottom: '20px', fontSize: '2rem' }}>Cherished Moments</h2>
            <p className="subtitle">
              Hold onto the beautiful memories we've made and look forward to the ones yet to come. 
              Here's to a day that's as unique and wonderful as you are. 
              Happy Birthday, truly and deeply.
            </p>
          </div>
          <div className="image-box">
            <Stack 
              randomRotation={true} 
              sendToBackOnClick={true}
              cards={stack3Images.map((src, i) => (
                <img key={i} src={src} alt="memories" className="card-image" />
              ))}
            />
          </div>
        </motion.section>

        <footer className="card-footer" style={{ marginTop: '100px', paddingBottom: '40px' }}>
          <div className="sparkle-container" style={{ fontSize: '1.2rem' }}>
            <span className="sparkle">✨</span>
            <span className="date">April 19, 2026</span>
            <span className="sparkle">✨</span>
          </div>
        </footer>
      </motion.article>
    </main>
  );
}
