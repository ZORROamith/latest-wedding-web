import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function EnvelopeIntro({ onComplete }) {
  const [stage, setStage] = useState("idle");
  const [gone, setGone] = useState(false);

  const handleClick = () => {
    if (stage !== "idle") return;

    // Start music immediately when the guest taps the envelope
    window.dispatchEvent(new Event("startWeddingMusic"));

    setStage("opening");

    setTimeout(() => {
      setGone(true);
      onComplete();
    }, 3000);
  };

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          key="envelope-screen"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{
            background:
              "radial-gradient(circle at center, #3A0D18 0%, #24060D 60%, #160307 100%)",
          }}
        >
          {/* Subtle gold floating particles */}
          {Array.from({ length: 14 }).map((_, i) => (
            <motion.div
              key={i}
              style={{
                position: "absolute",
                left: `${8 + ((i * 15) % 85)}%`,
                bottom: -8,
                width: 3,
                height: 3,
                borderRadius: "50%",
                background: "#D4AF37",
                boxShadow: "0 0 8px #D4AF37",
                pointerEvents: "none",
              }}
              animate={{ y: [0, -750], opacity: [0, 0.7, 0.7, 0] }}
              transition={{
                duration: 5 + (i % 4),
                delay: (i * 0.5) % 4,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
          ))}

          {/* Envelope container */}
          <div
            onClick={handleClick}
            className="cursor-pointer relative"
            style={{
              width: 320,
              height: 220,
              perspective: 1200,
              perspectiveOrigin: "50% 50%",
            }}
          >
            {/* ① ENVELOPE BACK (Inside lining) */}
            <motion.div
              animate={stage === "opening" ? { opacity: 0 } : { opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.4 }}
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 6,
                background: "linear-gradient(145deg, #3D0C17, #2A070F)",
                border: "1px solid #C9A84C44",
                zIndex: 1,
                boxShadow: "0 28px 70px rgba(0,0,0,0.85)",
              }}
            />

            {/* ② LETTER CARD */}
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={
                stage === "opening"
                  ? { y: -95, opacity: 1 }
                  : { y: 80, opacity: 0 }
              }
              transition={{
                y: { delay: 1.1, duration: 2.2, ease: [0.2, 0, 0.2, 1] },
                opacity: { delay: 1.1, duration: 0.3 },
              }}
              style={{
                position: "absolute",
                top: 16,
                left: 16,
                right: 16,
                height: 188,
                borderRadius: 6,
                background: "linear-gradient(145deg, #FFFDF7, #F8EED8)",
                border: "1px solid #C9A84C88",
                zIndex: 2,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                boxShadow: "0 12px 36px rgba(0,0,0,0.45)",
              }}
            >
              {/* Inner double border */}
              <div
                style={{
                  position: "absolute",
                  inset: 8,
                  border: "1px solid #C9A84C44",
                  borderRadius: 4,
                  pointerEvents: "none",
                }}
              />

              <p
                style={{
                  fontFamily: "'Cinzel', serif",
                  color: "#B8932F",
                  fontSize: 9,
                  letterSpacing: "0.3em",
                }}
              >
                ✦ WITH LOVE ✦
              </p>

              <p
                style={{
                  fontFamily: "'Pinyon Script', cursive",
                  color: "#4A0E1B",
                  fontSize: 42,
                  lineHeight: 1.1,
                }}
              >
                You&apos;re Invited
              </p>

              <div
                style={{
                  width: 56,
                  height: 1,
                  background:
                    "linear-gradient(to right, transparent, #C9A84C, transparent)",
                }}
              />

              <p
                style={{
                  fontFamily: "'Cinzel', serif",
                  color: "#6B4E16",
                  fontSize: 11,
                  letterSpacing: "0.18em",
                  fontWeight: 600,
                }}
              >
                VANDANA &amp; VAISHNAV
              </p>

              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: "italic",
                  color: "#5C4A2A",
                  fontSize: 13,
                }}
              >
                31 · 01 · 2027
              </p>
            </motion.div>

            {/* ③ ENVELOPE FRONT BODY (Deep Burgundy Textured) */}
            <motion.div
              animate={stage === "opening" ? { opacity: 0 } : { opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.4 }}
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 6,
                background: "#4A0E1C",
                border: "1px solid #C9A84C55",
                zIndex: 3,
                overflow: "hidden",
                boxShadow: "inset 0 0 24px rgba(0,0,0,0.45)",
              }}
            >
              {/* Subtle embossed paper grain overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.03) 1px, transparent 0), radial-gradient(rgba(0,0,0,0.18) 1px, transparent 0)",
                  backgroundSize: "12px 12px",
                  backgroundPosition: "0 0, 6px 6px",
                  pointerEvents: "none",
                }}
              />

              {/* Left fold */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(135deg, #5A1324, #3E0B17)",
                  clipPath: "polygon(0 0, 51% 52%, 0 100%)",
                  boxShadow: "inset -1px 0 0 rgba(212,175,55,0.18)",
                }}
              />

              {/* Right fold */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(225deg, #5A1324, #3E0B17)",
                  clipPath: "polygon(100% 0, 49% 52%, 100% 100%)",
                  boxShadow: "inset 1px 0 0 rgba(212,175,55,0.18)",
                }}
              />

              {/* Bottom fold */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(0deg, #430C19, #5E1425)",
                  clipPath: "polygon(0 100%, 50% 48%, 100% 100%)",
                }}
              />

              {/* Delicate gold inner border lines */}
              <svg
                viewBox="0 0 320 220"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  pointerEvents: "none",
                }}
              >
                <polyline
                  points="8,212 160,106 312,212"
                  fill="none"
                  stroke="#D4AF37"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />
              </svg>

              {/* Embossed fold shadows */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: 0,
                  height: 0,
                  borderStyle: "solid",
                  borderWidth: "108px 0 0 160px",
                  borderColor: "transparent transparent transparent rgba(0,0,0,0.18)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                  width: 0,
                  height: 0,
                  borderStyle: "solid",
                  borderWidth: "108px 160px 0 0",
                  borderColor: "transparent rgba(0,0,0,0.18) transparent transparent",
                }}
              />
            </motion.div>

            {/* ④ ENVELOPE TOP FLAP */}
            <motion.div
              initial={{ rotateX: 0 }}
              animate={
                stage === "opening"
                  ? { rotateX: -180, opacity: 0 }
                  : { rotateX: 0, opacity: 1 }
              }
              transition={{
                rotateX: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
                opacity: { delay: 0.8, duration: 0.4 },
              }}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "56%",
                transformOrigin: "top center",
                transformStyle: "preserve-3d",
                zIndex: 4,
                filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.45))",
              }}
            >
              <svg
                viewBox="0 0 320 124"
                style={{ width: "100%", height: "100%", display: "block" }}
              >
                <defs>
                  <linearGradient id="flapGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#69182B" />
                    <stop offset="100%" stopColor="#4B0E1C" />
                  </linearGradient>
                </defs>
                {/* Flap triangle */}
                <polygon points="0,0 320,0 160,120" fill="url(#flapGrad)" />
                {/* Thin gold trim inside flap */}
                <polyline
                  points="10,6 160,111 310,6"
                  fill="none"
                  stroke="#D4AF37"
                  strokeOpacity="0.6"
                  strokeWidth="1"
                />
              </svg>
            </motion.div>

            {/* ⑤ GOLD WAX SEAL */}
<motion.div
  initial={{ x: "-50%", y: "-50%", scale: 1, opacity: 1 }}
  animate={
    stage === "opening"
      ? { x: "-50%", y: "-50%", scale: 0, opacity: 0 }
      : { x: "-50%", y: "-50%", scale: 1, opacity: 1 }
  }
  transition={{ duration: 0.3 }}
  style={{
    position: "absolute",
    top: "54.5%",
    left: "50%",
    zIndex: 5,
    width: 56,
    height: 56,
    borderRadius: "48% 52% 46% 54% / 50% 47% 53% 50%",
    background:
      "radial-gradient(circle at 30% 30%, #F7DF8D 0%, #D4AF37 42%, #9A7218 82%, #6E4F0E 100%)",
    boxShadow:
      "0 6px 18px rgba(0,0,0,0.65), inset 0 2px 4px rgba(255,250,210,0.65), inset 0 -3px 6px rgba(80,52,5,0.6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  }}
>
  {/* Inner stamped ring */}
  <div
    style={{
      width: 42,
      height: 42,
      borderRadius: "50%",
      border: "1.5px solid rgba(110,79,14,0.55)",
      boxShadow: "inset 0 1px 3px rgba(0,0,0,0.28)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <span
      style={{
        fontFamily: "'Cinzel', serif",
        color: "#5C4008",
        fontSize: 13,
        fontWeight: 700,
        letterSpacing: "0.02em",
        textShadow: "0 1px 0 rgba(255,240,180,0.5)",
      }}
    >
      V&amp;V
    </span>
  </div>
</motion.div>
          </div>

          {/* Tap hint */}
          <motion.div
            animate={{ opacity: stage === "opening" ? 0 : 1 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-3 mt-12"
          >
            <div style={{ width: 28, height: 1, background: "#D4AF3766" }} />
            <motion.p
              animate={{ opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                fontFamily: "'Cinzel', serif",
                color: "#D4AF37",
                fontSize: 10,
                letterSpacing: "0.28em",
              }}
            >
              TAP TO OPEN
            </motion.p>
            <div style={{ width: 28, height: 1, background: "#D4AF3766" }} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}