"use client";

import { useState, useRef } from "react";

export default function Home() {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <main className="app-container">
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
      <article className="glass-card">
        <div className="card-glare"></div>
        
        {/* Audio Toggle Button inside the card corner */}
        <button className="audio-toggle-card" onClick={toggleSound} title={isMuted ? "Unmute" : "Mute"}>
          {isMuted ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
          )}
        </button>

        <header className="card-header">
          <h1 className="title">Happy Birthday</h1>
          <span className="celebration-badge" style={{ marginTop: '12px' }}>Personal Greeting</span>
        </header>
        
        <div className="content-divider" style={{ margin: '48px 0' }}></div>
        
        <div className="card-body">
          <p className="subtitle" style={{ textAlign: 'left', maxWidth: '600px' }}>
            To someone who brings so much joy and light into every room. 
            May your day be as beautiful and vibrant as you are.
          </p>
        </div>

        <footer className="card-footer" style={{ marginTop: 'auto' }}>
          <div className="sparkle-container">
            <span className="sparkle">✨</span>
            <span className="date">April 19, 2026</span>
          </div>
        </footer>
      </article>
    </main>
  );
}
