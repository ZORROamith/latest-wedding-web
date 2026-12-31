import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PhotoBackground from "./PhotoBackground";

const photos = [
  { src: "/1.webp", alt: "Wedding photo placeholder" },
  { src: "/2.webp", alt: "Wedding photo placeholder" },
  { src: "/3.webp", alt: "Wedding photo placeholder" },
  { src: "/4.webp", alt: "Wedding photo placeholder" },
  { src: "/5.webp", alt: "Wedding photo placeholder" },
  { src: "/7.webp", alt: "Wedding photo placeholder" },
  { src: "/8.webp", alt: "Wedding photo placeholder" },
  { src: "/9.webp", alt: "Wedding photo placeholder" },
];

export default function Glimpses() {
  const [showPhotos, setShowPhotos] = useState(false);
  const scrollRef = useRef(null);

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
      className="relative isolate pt-16 pb-10 flex flex-col items-center text-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #FCE4EA 0%, #FFF6F1 100%)",
      }}
    >
      <PhotoBackground src="/bg-2.webp" top="#E3A5B0" bottom="#9A4458" tint="rgba(255,240,240,0.3)" />
      {/* Divider top */}
      <div className="flex items-center gap-3 mb-10 w-full max-w-xs px-6">
        <div
          style={{
            flex: 1,
            height: 1,
            background: "linear-gradient(to right, transparent, #7A4E12)",
          }}
        />
        <span style={{ color: "#79521F", fontSize: 18 }}>✦</span>
        <div
          style={{
            flex: 1,
            height: 1,
            background: "linear-gradient(to left, transparent, #7A4E12)",
          }}
        />
      </div>

      {/* Label */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6 }}
        style={{
          fontFamily: "'Cinzel', serif",
          color: "#7A4E12",
          letterSpacing: "0.2em",
        }}
        className="text-xs uppercase mb-3 px-6"
      >
        A celebration of love
      </motion.p>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.6 }}
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontStyle: "italic",
          fontWeight: 300,
          color: "#49332E",
          fontSize: 44,
        }}
        className="text-5xl mb-3 px-6"
      >
        Engagement Moments
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.45, duration: 0.6 }}
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          color: "#49332E",
          fontSize: 17,
        }}
        className="mb-10 px-6 max-w-xs"
      >
        A little glimpse into our forever ✨
      </motion.p>

      {/* CTA Button */}
      <AnimatePresence mode="wait">
        {!showPhotos ? (
          <motion.button
            key="btn"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowPhotos(true)}
            className="px-8 py-4 rounded-full mb-10"
            style={{
              border: "1px solid #B8893B",
              background: "transparent",
              cursor: "pointer",
            }}
          >
            <span
              style={{
                fontFamily: "'Cinzel', serif",
                color: "#8B6914",
                letterSpacing: "0.15em",
                fontSize: 12,
              }}
            >
              ✦ Tap to see Glimpses ✦
            </span>
          </motion.button>
        ) : (
          <motion.p
            key="hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              fontFamily: "'EB Garamond', serif",
              color: "#49332E",
              fontSize: 13,
            }}
            className="mb-6 px-6"
          >
            swipe to explore →
          </motion.p>
        )}
      </AnimatePresence>

      {/* Photo Strip */}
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
              ref={scrollRef}
              className="flex gap-4 overflow-x-auto px-6 pb-4"
              style={{
                scrollSnapType: "x mandatory",
                WebkitOverflowScrolling: "touch",
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
            >
              {photos.map((photo, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: i * 0.08,
                    duration: 0.5,
                    ease: "easeOut",
                  }}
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
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover"
                    style={{ display: "block" }}
                  />
                </motion.div>
              ))}
            </div>

            {/* Dot indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {photos.map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: "#7A4E1255",
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      
    </motion.section>
  );
}
