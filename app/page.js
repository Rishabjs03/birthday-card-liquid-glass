"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";

export default function Home() {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  // Framer Motion for 3D Parallax
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    
    // Normalize values between -0.5 and 0.5
    const xPct = (clientX / innerWidth) - 0.5;
    const yPct = (clientY / innerHeight) - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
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
      {/* Background video */}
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

      {/* Overlay that adds the noise and blurry effect behind the main card */}
      <div className="bg-overlay"></div>

      {/* Liquid Design Container (Clean/Neutral) */}
      <div className="liquid-container">
      </div>

      {/* The main screen / glass card */}
      <motion.article 
        className="glass-card"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d"
        }}
        initial={{ opacity: 0, scale: 0.98, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="card-glare"></div>
        
        {/* Audio Toggle Button inside the card corner */}
        <button className="audio-toggle-card" onClick={toggleSound} title={isMuted ? "Unmute" : "Mute"}>
          <AnimatePresence mode="wait">
            {isMuted ? (
              <motion.div
                key="muted"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>
              </motion.div>
            ) : (
              <motion.div
                key="unmuted"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="sound-waves"
              >
                <span></span>
                <span></span>
                <span></span>
              </motion.div>
            )}
          </AnimatePresence>
        </button>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="card-content-wrapper"
        >
          <header className="card-header">
            <motion.h1 variants={itemVariants} className="title">Happy Birthday</motion.h1>
            <motion.span variants={itemVariants} className="celebration-badge" style={{ marginTop: '12px' }}>Personal Greeting</motion.span>
          </header>
          
          <motion.div 
            variants={{
              hidden: { width: 0, opacity: 0 },
              show: { width: 40, opacity: 1, transition: { duration: 1, delay: 0.5 } }
            }}
            className="content-divider" 
            style={{ margin: '48px 0' }}
          ></motion.div>
          
          <div className="card-body">
            <motion.p variants={itemVariants} className="subtitle" style={{ textAlign: 'left', maxWidth: '600px' }}>
              To someone who brings so much joy and light into every room. 
              May your day be as beautiful and vibrant as you are.
            </motion.p>
          </div>

          <footer className="card-footer" style={{ marginTop: 'auto' }}>
            <motion.div variants={itemVariants} className="sparkle-container">
              <span className="sparkle">✨</span>
              <span className="date">April 19, 2026</span>
            </motion.div>
          </footer>
        </motion.div>
      </motion.article>
    </main>
  );
}
