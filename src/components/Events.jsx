import { motion } from "framer-motion";
import PhotoBackground from "./PhotoBackground";

const events = [
  {
    id: 1,
    name: "Wedding Ceremonies",
    tagline: "Blessings & Beginnings",
    date: "Sunday, 31st January 2027",
    time: "10:30 AM",
    venue: "Chakolas Pavillion Convention Centre",
    sublocation: "Kuttenellur, Thrissur",
    description: "The wedding ceremonies will continue at 10:30 AM at Chakolas Pavillion Convention Centre, Kuttenellur, Thrissur.",
    dressCode: null,
    photo: "/wedding.webp",
    overlay:
      "linear-gradient(to bottom, rgba(100,50,0,0.2) 0%, rgba(60,20,0,0.80) 100%)",
    accentColor: "#E8C987",
    tagBg: "#FDF3DC",
    tagText: "#7A5800",
    mapsUrl: "https://maps.app.goo.gl/ABWEcGZiPgRepMhi8",
  },
  {
    id: 2,
    name: "Reception",
    tagline: "Blessings & Celebrations",
    date: "Sunday, 7th February 2027",
    time: "5:30 PM – 9:00 PM",
    venue: "Akhilanjali Convention Centre ",
    sublocation: "Cherthala",
    description: "We warmly invite you to join us and celebrate this special occasion.",
    dressCode: null,
    photo: "/reception.webp",
    overlay:
      "linear-gradient(to bottom, rgba(80,20,40,0.3) 0%, rgba(50,10,20,0.82) 100%)",
    accentColor: "#E8A0B0",
    tagBg: "#FDEEF2",
    tagText: "#8B2040",
    mapsUrl: "https://maps.app.goo.gl/xaUo95frVzuECoss9?g_st=ic",
  },
];

export default function Events() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      style={{
        background: "linear-gradient(180deg, #FFF6F1 0%, #FBE3D6 100%)",
      }}
      className="relative isolate pt-10 pb-20 px-5 flex flex-col items-center overflow-hidden"
    >
      <PhotoBackground src="/bg-3.webp" top="#9A4458" bottom="#6E1F35" tint="rgba(42,10,20,0.3)" />
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 w-full max-w-xs">
        <div
          style={{
            flex: 1,
            height: 1,
            background: "linear-gradient(to right, transparent, #7A4E12)",
          }}
        />
        <span style={{ color: "#7A4E12" }}>✦</span>
        <div
          style={{
            flex: 1,
            height: 1,
            background: "linear-gradient(to left, transparent, #7A4E12)",
          }}
        />
      </div>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6 }}
        style={{
          fontFamily: "'Cinzel', serif",
          color: "#E8C987",
          letterSpacing: "0.2em",
        }}
        className="text-xs uppercase mb-3"
      >
        Mark your calendars
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.6 }}
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontStyle: "italic",
          fontWeight: 300,
          color: "#FFF7F2",
          fontSize: 44,
        }}
        className="text-5xl mb-12 text-center"
      >
        The Celebrations
      </motion.h2>

      {/* Event Cards */}
      <div className="flex flex-col gap-6 w-full max-w-sm">
        {events.map((event, i) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: i * 0.1, duration: 0.7, ease: "easeOut" }}
            className="relative rounded-3xl overflow-hidden"
            style={{ minHeight: 320 }}
          >
            {/* Background photo */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: `url('${event.photo}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            {/* Overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: event.overlay,
              }}
            />

            {/* Card content */}
            <div
              className="relative z-10 p-6 flex flex-col h-full"
              style={{ minHeight: 320 }}
            >
              {/* Top tag */}
              <div
                className="self-start px-3 py-1 rounded-full mb-4"
                style={{
                  background: `${event.tagBg}CC`,
                  backdropFilter: "blur(4px)",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Cinzel', serif",
                    color: event.tagText,
                    fontSize: 10,
                    letterSpacing: "0.15em",
                  }}
                >
                  ✦ {event.tagline} ✦
                </span>
              </div>

              {/* Emoji */}
              <span className="text-4xl mb-2">{event.emoji}</span>

              {/* Event name */}
              <h3
                style={{
                  fontFamily: "'Great Vibes', cursive",
                  color: "#FFFFFF",
                  fontSize: 52,
                  lineHeight: 1.1,
                }}
                className="mb-1"
              >
                {event.name}
              </h3>

              {/* Date & time */}
              <p
                style={{
                  fontFamily: "'Cinzel', serif",
                  color: event.accentColor,
                  fontSize: 11,
                  letterSpacing: "0.15em",
                }}
                className="uppercase mb-3"
              >
                {event.date} · {event.time}
              </p>

              <div
                style={{
                  width: 40,
                  height: 1,
                  background: event.accentColor,
                  opacity: 0.6,
                  marginBottom: 12,
                }}
              />

              {/* Venue */}
              <p
                style={{
                  fontFamily: "'EB Garamond', serif",
                  color: "#FAF3E0",
                  fontSize: 16,
                }}
              >
                📍 {event.venue}
              </p>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: "italic",
                  color: "#F8EDE5",
                  fontSize: 14,
                }}
                className="mb-3"
              >
                {event.sublocation}
              </p>

              {/* Description */}
              <p
                style={{
                  fontFamily: "'EB Garamond', serif",
                  color: "#FFFFFF",
                  fontSize: 15,
                }}
                className="mb-4 flex-1"
              >
                {event.description}
              </p>

              {/* Dress Code */}
              {event.dressCode && (
                <div
                  className="px-3 py-2 rounded-xl mb-4"
                  style={{
                    background: `${event.tagBg}CC`,
                    backdropFilter: "blur(4px)",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'EB Garamond', serif",
                      color: event.tagText,
                      fontSize: 14,
                      lineHeight: 1.5,
                    }}
                  >
                    {event.dressCode}
                  </p>
                </div>
              )}

              {/* Directions button */}
              {event.mapsUrl && (
                <a
                  href={event.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start px-5 py-2 rounded-full flex items-center gap-2"
                  style={{
                    background: event.accentColor,
                    fontFamily: "'Cinzel', serif",
                    color: "#1A0A00",
                    fontSize: 11,
                    letterSpacing: "0.12em",
                    textDecoration: "none",
                  }}
                >
                  📍 Get Directions
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom divider */}
      <div className="flex items-center gap-3 mt-14 w-full max-w-xs">
        <div
          style={{
            flex: 1,
            height: 1,
            background: "linear-gradient(to right, transparent, #7A4E12)",
          }}
        />
        <span style={{ color: "#7A4E12" }}>✦</span>
        <div
          style={{
            flex: 1,
            height: 1,
            background: "linear-gradient(to left, transparent, #7A4E12)",
          }}
        />
      </div>
    </motion.section>
  );
}
