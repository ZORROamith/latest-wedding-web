import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import PhotoBackground from "./PhotoBackground";


const PETALS = Array.from({ length: 12 });

function FloatingPetal({ index }) {
  const left = `${8 + ((index * 8) % 90)}%`;
  const duration = 6 + (index % 4);
  const delay = (index * 0.7) % 5;
  const size = 14 + (index % 3) * 6;

    const petalColor = index % 2 === 0 ? "#FFFFFF" : "#E8A0B5";

  return (
    <motion.div
      style={{
        position: "absolute",
        top: -40,
        left,
        fontSize: size,
        pointerEvents: "none",
        zIndex: 0,
        color: petalColor,
        textShadow: `0 0 8px ${petalColor}88`,
      }}
      animate={{ y: ["0vh", "110vh"], rotate: [0, 360], opacity: [0, 1, 1, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: "linear" }}
    >
      ✿
    </motion.div>
  );
}

export default function Closing() {

  const addToCalendar = () => {
    const details = encodeURIComponent(
      "Wedding ceremonies at 10:30 AM on Sunday, 31 January 2027, at Chakolas Pavillion Convention Centre, Kuttenellur, Thrissur. Reception on Sunday, 7 February 2027, from 5:30 PM to 9:00 PM at Akhilanjali Convention Centre, Cherthala."
    );
    const url =
      "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent("Wedding of Vandana & Vaishnav") +
      "&dates=20270131T040000Z/20270131T050000Z" +
      "&location=" + encodeURIComponent("Chakolas Pavillion Convention Centre, Kuttenellur, Thrissur") +
      "&details=" + details;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
  className="relative isolate py-20 px-5 flex flex-col items-center overflow-hidden"
>
  <PhotoBackground src="/bg-5.webp" top="#3B2A2C" bottom="#121C16" tint="rgba(10,20,14,0.25)" />
      {/* Floating petals */}
      {PETALS.map((_, i) => (
        <FloatingPetal key={i} index={i} />
      ))}

      {/* Love note */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 flex flex-col items-center text-center mb-14 max-w-sm"
      >
        <div className="flex items-center gap-3 mb-8 w-full max-w-xs">
          <div
            style={{
              flex: 1,
              height: 1,
              background: "linear-gradient(to right, transparent, #C9A84C)",
            }}
          />
          <span style={{ color: "#C9A84C" }}>✦</span>
          <div
            style={{
              flex: 1,
              height: 1,
              background: "linear-gradient(to left, transparent, #C9A84C)",
            }}
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          style={{
            fontFamily: "'Cinzel', serif",
            color: "#C9A84C",
            letterSpacing: "0.2em",
          }}
          className="text-xs uppercase mb-4"
        >
          A note from us
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#FFF7F2",
            fontSize: 19,
            lineHeight: 1.8,
          }}
          className="mb-6 italic"
        >
          With the blessings of our families, we warmly invite you to join us as Vandana and Vaishnav begin their life together. Your presence will make our celebration truly special.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          style={{
            fontFamily: "'Pinyon Script', cursive",
            color: "#C9A84C",
            fontSize: 42,
          }}
        >
          Vandana & Vaishnav
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-xl mt-8 text-center">
          <div>
            <p style={{ fontFamily: "'Cinzel', serif", color: "#F8EDE5", letterSpacing: "0.12em", fontSize: 12 }}>VANDANA</p>
            <p style={{ fontFamily: "'EB Garamond', serif", color: "#FFFFFF", fontSize: 16, lineHeight: 1.6 }}>
              D/o (Late) Devadasan &amp; Jayasree<br />
              Vandanam, Avinissery House<br />
              Christopher Nagar, Ollur, Thrissur
            </p>
          </div>
          <div>
            <p style={{ fontFamily: "'Cinzel', serif", color: "#F8EDE5", letterSpacing: "0.12em", fontSize: 12 }}>VAISHNAV</p>
            <p style={{ fontFamily: "'EB Garamond', serif", color: "#FFFFFF", fontSize: 16, lineHeight: 1.6 }}>
              S/o Sabu B. &amp; Bindu R.<br />
              Sree Balakrishna House<br />
              Maruthorvattom, Cherthala, Alappuzha
            </p>
          </div>
        </div>

        
      </motion.div>

      {/* Add to Calendar */}
      <motion.button
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.6 }}
        whileTap={{ scale: 0.95 }}
        onClick={addToCalendar}
        className="relative z-10 px-7 py-3 rounded-full mb-16 flex items-center gap-2"
        style={{
          border: "1px solid #C9A84C",
          background: "transparent",
          cursor: "pointer",
          fontFamily: "'Cinzel', serif",
          color: "#C9A84C",
          fontSize: 11,
          letterSpacing: "0.15em",
        }}
      >
        📌 Add to Calendar
      </motion.button>
        
         {/* Wedding Photo */}
<motion.div
  initial={{ opacity: 0, y: 25, scale: 0.96 }}
  whileInView={{ opacity: 1, y: 0, scale: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
  className="relative z-10 w-full max-w-sm px-3 mb-0"
>
  <img
    src="/closing-photo.png"
    alt="Vandana and Vaishnav"
    loading="lazy"
    className="relative z-10 flex flex-col items-center mt-0"
  />
</motion.div>






      {/* Final sign off */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 1 }}
        className="relative z-10 flex flex-col items-center mt-20"
      >
        <div className="flex items-center gap-3 mb-3 w-full max-w-xs">
          <div
            style={{
              flex: 1,
              height: 1,
              background: "linear-gradient(to right, transparent, #C9A84C55)",
            }}
          />
          <span style={{ color: "#C9A84C55" }}>✦</span>
          <div
            style={{
              flex: 1,
              height: 1,
              background: "linear-gradient(to left, transparent, #C9A84C55)",
            }}
          />
        </div>
        <p
          style={{
            fontFamily: "'Cinzel', serif",
            color: "#FFFFFF",
            fontSize: 10,
            letterSpacing: "0.2em",
          }}
          className="uppercase"
        >
          31 · 01 · 2027 · Thrissur
        </p>
        <p
          style={{
            fontFamily: "'Pinyon Script', cursive",
            color: "#E8C987",
            fontSize: 32,
            marginTop: 8,
          }}
        >
          with love ♥
        </p>
      </motion.div>
    </section>
  );
}
