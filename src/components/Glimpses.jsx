import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PhotoBackground from "./PhotoBackground";

const photos = [1, 2, 3, 4, 5, 7, 8, 9].map((n) => ({
  src: `/${n}.webp`,
  alt: "Vandana and Vaishnav engagement photo",
}));

const serif = "'Cormorant Garamond', serif";

// Frosted glass button that tilts towards the mouse or finger, with a pink glow underneath
function GlassButton({ children, onClick }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({
      x: (0.5 - (e.clientY - r.top) / r.height) * 30,
      y: ((e.clientX - r.left) / r.width - 0.5) * 18,
    });
  };
  const reset = () => setTilt({ x: 0, y: 0 });

  return (
    <div style={{ perspective: 700 }} onPointerMove={move} onPointerLeave={reset} onPointerUp={reset} onPointerCancel={reset}>
      <motion.button
        onClick={onClick}
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        whileHover={{ y: -6 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 250, damping: 18 }}
        className="px-8 py-5 rounded-2xl backdrop-blur-md cursor-pointer"
        style={{
          transformStyle: "preserve-3d",
          background: "linear-gradient(145deg, rgba(255,255,255,0.65), #E85D8E33)",
          border: "1px solid rgba(255,255,255,0.85)",
          boxShadow: "0 18px 28px -10px #E85D8EAA, inset 0 1px 0 rgba(255,255,255,0.9)",
        }}
      >
        <span className="block" style={{ transform: "translateZ(28px)" }}>{children}</span>
      </motion.button>
    </div>
  );
}

export default function Glimpses() {
  const [showPhotos, setShowPhotos] = useState(false);

  return (
    <section
      className="relative z-[6] isolate -mt-16 pt-32 pb-32 flex flex-col items-center text-center overflow-hidden"
      style={{
        maskImage: "linear-gradient(to bottom, transparent 0, black 64px)",
        WebkitMaskImage: "linear-gradient(to bottom, transparent 0, black 64px)",
      }}
    >
      <PhotoBackground src="/bg-2.webp" top="#E3A5B0" bottom="#9A4458" tint="rgba(255,240,240,0.3)" />

      {/* Divider top */}
      <div className="flex items-center gap-3 mb-10 w-full max-w-xs px-6">
        <div className="h-px flex-1" style={{ background: "linear-gradient(to right, transparent, #7A4E12)" }} />
        <span style={{ color: "#79521F", fontSize: 18 }}>✦</span>
        <div className="h-px flex-1" style={{ background: "linear-gradient(to left, transparent, #7A4E12)" }} />
      </div>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6 }}
        style={{ fontFamily: "'Cinzel', serif", color: "#4A2A00", fontWeight: 700, letterSpacing: "0.2em" }}
        className="text-xs uppercase mb-3 px-6"
      >
        A celebration of love
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.6 }}
        style={{ fontFamily: serif, fontStyle: "italic", fontWeight: 300, color: "#2A0A14", fontSize: 44 }}
        className="mb-3 px-6"
      >
        Engagement Moments
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.45, duration: 0.6 }}
        style={{ fontFamily: serif, color: "#2A0A14", fontSize: 19, fontWeight: 600 }}
        className="mb-10 px-6 max-w-xs"
      >
        A little glimpse into our forever ✨
      </motion.p>

      <AnimatePresence mode="wait">
        {!showPhotos ? (
          <motion.div
            key="btn"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mb-10"
          >
            <GlassButton onClick={() => setShowPhotos(true)}>
              <span style={{ fontFamily: "'Cinzel', serif", color: "#8A1546", fontWeight: 700, letterSpacing: "0.15em", fontSize: 12 }}>
                ✦ Tap to see Glimpses ✦
              </span>
            </GlassButton>
          </motion.div>
        ) : (
          <motion.p
            key="hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ fontFamily: "'EB Garamond', serif", color: "#2A0A14", fontSize: 13 }}
            className="mb-6 px-6"
          >
            swipe to explore →
          </motion.p>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPhotos && (
          <motion.div
            key="photos"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="w-full"
          >
            <div
              className="flex gap-4 overflow-x-auto px-6 pb-4"
              style={{ scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch", scrollbarWidth: "none" }}
            >
              {photos.map((photo, i) => (
                <motion.div
                  key={photo.src}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" }}
                  style={{
                    scrollSnapAlign: "center",
                    flexShrink: 0,
                    width: "72vw",
                    maxWidth: 280,
                    height: "90vw",
                    maxHeight: 360,
                    borderRadius: 16,
                    overflow: "hidden",
                  }}
                >
                  <img src={photo.src} alt={photo.alt} loading="lazy" className="block w-full h-full object-cover" />
                </motion.div>
              ))}
            </div>

            <div className="flex justify-center gap-2 mt-6">
              {photos.map((photo) => (
                <div key={photo.src} style={{ width: 5, height: 5, borderRadius: "50%", background: "#7A4E1255" }} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
