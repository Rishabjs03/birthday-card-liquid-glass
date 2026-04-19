"use client";

import { useRef } from 'react';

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
          min-height: 240px;
          background: transparent;
          overflow: visible;
          margin-bottom: 20px;
          padding: 0 8px;
        }

        .svg-text-container {
          width: 100%;
          max-width: 800px;
          height: auto;
          filter: drop-shadow(0 0 15px rgba(255, 255, 255, 0.1));
          overflow: visible;
        }

        .apple-text {
          font-family: 'Alex Brush', cursive;
          font-size: 110px;
          font-weight: 400;
          fill: transparent;
          stroke: white;
          stroke-width: 1px;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dasharray: 2000;
          stroke-dashoffset: 2000;
          animation: drawOn 1.8s cubic-bezier(0.4, 0, 0.2, 1) forwards, 
                     fillIn 0.6s ease-in forwards 1.5s;
          text-anchor: middle;
          dominant-baseline: central;
        }

        .apple-subtitle {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.5em;
          color: rgba(255, 255, 255, 0.5);
          text-transform: uppercase;
          margin-top: 20px;
          opacity: 0;
          transform: translateY(8px);
          animation: slideUp 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards 2s;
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
            min-height: 140px;
            margin-bottom: 12px;
          }
          .svg-text-container {
            max-width: 100%;
          }
          .apple-subtitle {
            font-size: 10px;
            letter-spacing: 0.3em;
            margin-top: 14px;
          }
        }

        @media (max-width: 480px) {
          .apple-hero-container {
            min-height: 100px;
            margin-bottom: 8px;
          }
          .apple-subtitle {
            font-size: 9px;
            letter-spacing: 0.2em;
            margin-top: 10px;
          }
        }
      `}</style>

      {/* Tighter viewBox (700x160) so the text fills the SVG edge-to-edge */}
      <svg className="svg-text-container" viewBox="0 0 700 160" preserveAspectRatio="xMidYMid meet">
        <text 
          x="50%" 
          y="50%" 
          className="apple-text"
          ref={textRef}
        >
          Justin Bieber
        </text>
      </svg>

      <div className="apple-subtitle">
        A Legend. A Voice. A Generation.
      </div>
    </section>
  );
}

