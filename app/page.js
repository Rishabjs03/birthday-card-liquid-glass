"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import AppleHero from "../components/AppleHero";
import Stack from "../components/Stack";

export default function Home() {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  // ── Replace with your actual Coachella 2026 photos ──────────────────────────
  const stack1Images = [
    "/jb1.png",
    "/jb2.png",
    "/jb3.png",
    "/jb4.png",
  ];
  const stack2Images = [
    "/jb5.png",
    "/jb6.png",
    "/jb7.png",
    "/jb8.png",
  ];
  const stack3Images = [
    "/jb9.png",
    "/jb10.png",
    "/jb11.png",
    "/jb12.png",
  ];
  // ────────────────────────────────────────────────────────────────────────────

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 80, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 80, damping: 25 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["2.5deg", "-2.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-2.5deg", "2.5deg"]);

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleMouseMove = (e) => {
    x.set(e.clientX / window.innerWidth - 0.5);
    y.set(e.clientY / window.innerHeight - 0.5);
  };

  const handleMouseLeave = () => { x.set(0); y.set(0); };

  const rowVariants = {
    hidden: { opacity: 0, y: 60 },
    show: {
      opacity: 1, y: 0,
      transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <main
      className="app-container"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <video
        ref={videoRef}
        autoPlay loop muted playsInline
        className="video-bg"
        src="/daisies.mp4"
      >
        Your browser does not support the video tag.
      </video>

      <div className="bg-overlay"></div>
      <div className="liquid-container"></div>

      <motion.article
        className="glass-card"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="card-glare"></div>

        {/* Audio toggle */}
        <button className="audio-toggle-card" onClick={toggleSound} title={isMuted ? "Unmute" : "Mute"}>
          <AnimatePresence mode="wait">
            {isMuted ? (
              <motion.div key="muted" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
                  <line x1="23" y1="9" x2="17" y2="15"></line>
                  <line x1="17" y1="9" x2="23" y2="15"></line>
                </svg>
              </motion.div>
            ) : (
              <motion.div key="unmuted" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="sound-waves">
                <span></span><span></span><span></span>
              </motion.div>
            )}
          </AnimatePresence>
        </button>

        {/* ── Hero ── */}
        <AppleHero />

        {/* ── Row 1: The Silence ── */}
        <motion.section
          variants={rowVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="content-row"
        >
          <div className="para-content">
            <p style={{
              fontSize: "0.62rem", fontWeight: "600",
              letterSpacing: "0.2em", textTransform: "uppercase",
              color: "rgba(255,255,255,0.35)", marginBottom: "14px",
            }}>
              I — The Silence
            </p>
            <h2 style={{
              color: "white", marginBottom: "20px",
              fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
              fontWeight: "700", letterSpacing: "-0.035em", lineHeight: 1.15,
            }}>
              Three years.<br />No stage.<br />Just silence.
            </h2>
            <p style={{
              lineHeight: 1.8,
              fontSize: "clamp(0.85rem, 1.5vw, 0.98rem)",
              color: "rgba(255,255,255,0.58)",
            }}>
              Ramsay Hunt. A diagnosis that paralyzed half his face.
              A world tour cancelled mid-way. Millions of fans holding their breath.
              The silence wasn't defeat — it was survival.
              And when you love music the way Justin does,
              survival always leads back to the stage.
            </p>
          </div>
          <div className="image-box">
            <Stack
              randomRotation={true}
              sendToBackOnClick={true}
              mobileClickOnly={true}
              cards={stack1Images.map((src, i) => (
                <img key={i} src={src} alt="Justin Bieber" className="card-image" />
              ))}
            />
          </div>
        </motion.section>

        {/* ── Row 2: The Desert ── */}
        <motion.section
          variants={rowVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="content-row reverse"
        >
          <div className="para-content">
            <p style={{
              fontSize: "0.62rem", fontWeight: "600",
              letterSpacing: "0.2em", textTransform: "uppercase",
              color: "rgba(255,255,255,0.35)", marginBottom: "14px",
            }}>
              II — The Desert
            </p>
            <h2 style={{
              color: "white", marginBottom: "20px",
              fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
              fontWeight: "700", letterSpacing: "-0.035em", lineHeight: 1.15,
            }}>
              Indio called.<br />He answered.
            </h2>
            <p style={{
              lineHeight: 1.8,
              fontSize: "clamp(0.85rem, 1.5vw, 0.98rem)",
              color: "rgba(255,255,255,0.58)",
            }}>
              The Coachella Valley has seen legends, but nothing quite like this.
              The moment the lights dimmed and the first beat dropped —
              300,000 people stopped breathing at the same time.
              This wasn't a performance. This was a reckoning.
            </p>
          </div>
          <div className="image-box">
            <Stack
              randomRotation={true}
              sendToBackOnClick={true}
              mobileClickOnly={true}
              cards={stack2Images.map((src, i) => (
                <img key={i} src={src} alt="Justin Bieber Coachella" className="card-image" />
              ))}
            />
          </div>
        </motion.section>

        {/* ── Row 3: The Moment ── */}
        <motion.section
          variants={rowVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="content-row"
        >
          <div className="para-content">
            <p style={{
              fontSize: "0.62rem", fontWeight: "600",
              letterSpacing: "0.2em", textTransform: "uppercase",
              color: "rgba(255,255,255,0.35)", marginBottom: "14px",
            }}>
              III — The Moment
            </p>
            <h2 style={{
              color: "white", marginBottom: "20px",
              fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
              fontWeight: "700", letterSpacing: "-0.035em", lineHeight: 1.15,
            }}>
              This is what<br />a comeback<br />actually looks like.
            </h2>
            <p style={{
              lineHeight: 1.8,
              fontSize: "clamp(0.85rem, 1.5vw, 0.98rem)",
              color: "rgba(255,255,255,0.58)",
            }}>
              Baby. One Time. Love Yourself. Peaches. Ghost.
              Every song hit different under those desert stars.
              The setlist wasn't just music — it was a timeline of your life.
              You didn't just watch a show. You remembered who you were
              the first time you heard his voice.
            </p>
          </div>
          <div className="image-box">
            <Stack
              randomRotation={true}
              sendToBackOnClick={true}
              mobileClickOnly={true}
              cards={stack3Images.map((src, i) => (
                <img key={i} src={src} alt="Justin Bieber stage" className="card-image" />
              ))}
            />
          </div>
        </motion.section>

        {/* ── Pull Quote ── */}
        <motion.section
          variants={rowVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          style={{
            padding: "clamp(40px, 8vw, 90px) clamp(16px, 5vw, 48px)",
            textAlign: "center",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            margin: "20px 0",
          }}
        >
          <div style={{ width: "40px", height: "1px", background: "rgba(255,255,255,0.25)", margin: "0 auto 32px" }} />
          <p style={{
            fontSize: "clamp(1.2rem, 2.8vw, 1.9rem)",
            fontStyle: "italic",
            fontWeight: "300",
            color: "rgba(255,255,255,0.78)",
            lineHeight: 1.6,
            maxWidth: "680px",
            margin: "0 auto 28px",
            letterSpacing: "0.01em",
          }}>
            "I'm not who I was. I'm better.
            And I want you to see that."
          </p>
          <p style={{
            fontSize: "0.68rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.28)",
            fontWeight: "500",
          }}>
            — Justin Bieber
          </p>
          <div style={{ width: "40px", height: "1px", background: "rgba(255,255,255,0.25)", margin: "32px auto 0" }} />
        </motion.section>

        {/* ── Footer ── */}
        <footer style={{
          marginTop: "clamp(40px, 8vw, 80px)",
          paddingBottom: "clamp(28px, 5vw, 52px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
          padding: "0 clamp(12px, 4vw, 24px)",
        }}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ textAlign: "center" }}
          >
            <p style={{
              fontSize: "clamp(0.85rem, 1.5vw, 1rem)",
              color: "rgba(255,255,255,0.5)",
              fontWeight: "300",
              fontStyle: "italic",
              letterSpacing: "0.02em",
              marginBottom: "8px",
            }}>
              Forever grateful for the music, the moments, the magic.
            </p>
            <div style={{ width: "30px", height: "1px", background: "rgba(255,255,255,0.15)", margin: "16px auto" }} />
          </motion.div>

          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            fontSize: "0.68rem",
            color: "rgba(255,255,255,0.22)",
            letterSpacing: "0.06em",
          }}>
            <span>Made with</span>
            <span style={{ color: "rgba(255,100,100,0.6)", fontSize: "0.8rem" }}>♥</span>
            <span>by{" "}
              <a
                href="https://x.com/Yrishavjs"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "rgba(255,255,255,0.4)",
                  textDecoration: "underline",
                  textUnderlineOffset: "3px",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.target.style.color = "white")}
                onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.4)")}
              >
                Rishav
              </a>
            </span>
          </div>
        </footer>
      </motion.article>
    </main>
  );
}