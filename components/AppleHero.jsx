"use client";

import { useEffect, useRef, useState } from 'react';

export default function AppleHero() {
  const textRef = useRef(null);

  return (
    <section className="apple-hero-container">
      <style jsx>{`
        .apple-hero-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: 100%;
          min-height: 240px; /* Reduced from 320px */
          background: transparent;
          overflow: hidden;
          margin-bottom: 20px;
        }

        .svg-text-container {
          width: 100%;
          max-width: 800px; /* Reduced from 900px */
          height: auto;
          filter: drop-shadow(0 0 15px rgba(255, 255, 255, 0.1));
          /* Removed breathe animation as requested */
        }

        .apple-text {
          font-family: 'Alex Brush', cursive;
          font-size: clamp(60px, 10vw, 120px); /* Reduced from 90-180px */
          font-weight: 400; /* Sleeker look */
          fill: transparent;
          stroke: white;
          stroke-width: 1px; /* Thinner stroke for smaller size */
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dasharray: 2000;
          stroke-dashoffset: 2000;
          animation: drawOn 3s cubic-bezier(0.4, 0, 0.2, 1) forwards, 
                     fillIn 1s ease-in forwards 2.5s;
          text-anchor: middle;
          dominant-baseline: middle;
        }

        .apple-subtitle {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.5em; /* More spaced out as per requirements */
          color: rgba(255, 255, 255, 0.5);
          text-transform: uppercase;
          margin-top: 20px;
          opacity: 0;
          transform: translateY(8px);
          animation: slideUp 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) forwards 3.2s;
        }

        @keyframes drawOn {
          from { stroke-dashoffset: 2000; }
          to { stroke-dashoffset: 0; }
        }

        @keyframes fillIn {
          from { fill: transparent; }
          to { fill: white; }
        }

        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(8px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 768px) {
          .apple-hero-container {
            min-height: 180px;
          }
          .apple-text {
            font-size: clamp(40px, 12vw, 80px);
          }
          .apple-subtitle {
             font-size: 10px;
             letter-spacing: 0.3em;
          }
        }
      `}</style>

      <svg className="svg-text-container" viewBox="0 0 1000 250">
        <text 
          x="50%" 
          y="50%" 
          className="apple-text"
          ref={textRef}
        >
          Happy Birthday
        </text>
      </svg>

      <div className="apple-subtitle">
        A Special Day For A Special Person
      </div>
    </section>
  );
}
