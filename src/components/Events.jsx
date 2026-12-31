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
    overlay: "linear-gradient(to bottom, rgba(100,50,0,0.2) 0%, rgba(60,20,0,0.80) 100%)",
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
    overlay: "linear-gradient(to bottom, rgba(80,20,40,0.3) 0%, rgba(50,10,20,0.82) 100%)",
    accentColor: "#E8A0B0",
    tagBg: "#FDEEF2",
    tagText: "#8B2040",
    mapsUrl: "https://maps.app.goo.gl/xaUo95frVzuECoss9?g_st=ic",
  },
];

const caps = "'Cinzel', serif";
const serif = "'Cormorant Garamond', serif";
const body = "'EB Garamond', serif";

function Divider({ className }) {
  return (
    <div className={`flex items-center gap-3 w-full max-w-xs ${className}`}>
      <div className="h-px flex-1" style={{ background: "linear-gradient(to right, transparent, #C9A84C)" }} />
      <span style={{ color: "#C9A84C" }}>✦</span>
      <div className="h-px flex-1" style={{ background: "linear-gradient(to left, transparent, #C9A84C)" }} />
    </div>
  );
}

export default function Events() {
  return (
    <section
      className="relative z-[7] isolate -mt-16 pt-32 pb-24 px-5 flex flex-col items-center overflow-hidden"
      style={{
        maskImage: "linear-gradient(to bottom, transparent 0, black 64px)",
        WebkitMaskImage: "linear-gradient(to bottom, transparent 0, black 64px)",
      }}
    >
      <PhotoBackground src="/bg-3.webp" top="#9A4458" bottom="#6E1F35" tint="rgba(42,10,20,0.3)" />
      <Divider className="mb-6" />

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6 }}
        style={{ fontFamily: caps, color: "#E8C987", letterSpacing: "0.2em" }}
        className="text-xs uppercase mb-3"
      >
        Mark your calendars
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.6 }}
        style={{ fontFamily: serif, fontStyle: "italic", fontWeight: 300, color: "#FFF7F2", fontSize: 44 }}
        className="mb-12 text-center"
      >
        The Celebrations
      </motion.h2>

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
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${event.photo}')` }} />
            <div className="absolute inset-0" style={{ background: event.overlay }} />

            <div className="relative z-10 p-6 flex flex-col h-full" style={{ minHeight: 320 }}>
              <div className="self-start px-3 py-1 rounded-full mb-4" style={{ background: `${event.tagBg}CC`, backdropFilter: "blur(4px)" }}>
                <span style={{ fontFamily: caps, color: event.tagText, fontSize: 10, letterSpacing: "0.15em" }}>
                  ✦ {event.tagline} ✦
                </span>
              </div>

              <h3 style={{ fontFamily: "'Great Vibes', cursive", color: "#FFFFFF", fontSize: 52, lineHeight: 1.1 }} className="mb-1">
                {event.name}
              </h3>

              <p style={{ fontFamily: caps, color: event.accentColor, fontSize: 11, letterSpacing: "0.15em" }} className="uppercase mb-3">
                {event.date} · {event.time}
              </p>

              <div style={{ width: 40, height: 1, background: event.accentColor, opacity: 0.6, marginBottom: 12 }} />

              <p style={{ fontFamily: body, color: "#FAF3E0", fontSize: 16 }}>📍 {event.venue}</p>
              <p style={{ fontFamily: serif, fontStyle: "italic", color: "#F8EDE5", fontSize: 14 }} className="mb-3">
                {event.sublocation}
              </p>
              <p style={{ fontFamily: body, color: "#FFFFFF", fontSize: 15 }} className="mb-4 flex-1">
                {event.description}
              </p>

              {event.dressCode && (
                <div className="px-3 py-2 rounded-xl mb-4" style={{ background: `${event.tagBg}CC`, backdropFilter: "blur(4px)" }}>
                  <p style={{ fontFamily: body, color: event.tagText, fontSize: 14, lineHeight: 1.5 }}>{event.dressCode}</p>
                </div>
              )}

              {event.mapsUrl && (
                <a
                  href={event.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start px-5 py-2 rounded-full flex items-center gap-2"
                  style={{ background: event.accentColor, fontFamily: caps, color: "#1A0A00", fontSize: 11, letterSpacing: "0.12em", textDecoration: "none" }}
                >
                  📍 Get Directions
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <Divider className="mt-14" />
    </section>
  );
}
