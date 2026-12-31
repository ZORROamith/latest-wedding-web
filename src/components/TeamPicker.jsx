import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { addDoc, collection, onSnapshot, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import PhotoBackground from "./PhotoBackground";

const TEAMS = {
  bride: {
    label: "Team Bride", name: "Bride 💗", icon: "💃", color: "#E85D8E", textColor: "#A92B5C",
    hearts: "💗 ✨ 💕", confetti: ["#E85D8E", "#F8A8C3", "#FAF3E0"],
    messages: ["Yas! Team Bride is unstoppable! 💃", "She's got the best squad already! 👑", "Team Bride just got stronger! 🌸"],
  },
  groom: {
    label: "Team Groom", name: "Groom 💙", icon: "🕺", color: "#1F3A5F", textColor: "#1F3A5F",
    hearts: "💙 ✨ 💙", confetti: ["#1F3A5F", "#C9A84C", "#FAF3E0"],
    messages: ["The groom's army grows! 🕺", "Vaishnav is grateful! 🙌", "Boys are back in town! 🎉"],
  },
};

const serif = "'Cormorant Garamond', serif";
const body = "'EB Garamond', serif";
const caps = "'Cinzel', serif";

function Divider({ className }) {
  return (
    <div className={`flex items-center gap-3 w-full max-w-xs ${className}`}>
      <div className="h-px flex-1" style={{ background: "linear-gradient(to right, transparent, #C9A84C)" }} />
      <span style={{ color: "#C9A84C", fontSize: 18 }}>✦</span>
      <div className="h-px flex-1" style={{ background: "linear-gradient(to left, transparent, #C9A84C)" }} />
    </div>
  );
}

// Frosted glass card that tilts towards the mouse or finger, with a coloured glow underneath
function GlassCard({ color, active, dim, children, ...props }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({
      x: (0.5 - (e.clientY - r.top) / r.height) * 18,
      y: ((e.clientX - r.left) / r.width - 0.5) * 18,
    });
  };
  const reset = () => setTilt({ x: 0, y: 0 });

  return (
    <div className="flex-1 flex" style={{ perspective: 700 }} onPointerMove={move} onPointerLeave={reset} onPointerUp={reset} onPointerCancel={reset}>
      <motion.button
        {...props}
        animate={{ rotateX: tilt.x, rotateY: tilt.y, y: active ? -8 : 0 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 250, damping: 18 }}
        className="relative flex-1 py-5 rounded-2xl flex flex-col items-center justify-end gap-1 backdrop-blur-md"
        style={{
          transformStyle: "preserve-3d",
          background: `linear-gradient(145deg, rgba(255,255,255,0.65), ${color}${active ? "66" : "1F"})`,
          border: `1px solid ${active ? color : "rgba(255,255,255,0.85)"}`,
          boxShadow: `0 18px 28px -10px ${color}${active ? "CC" : "66"}, inset 0 1px 0 rgba(255,255,255,0.9)`,
          opacity: dim ? 0.75 : 1,
          cursor: props.disabled ? "default" : "pointer",
        }}
      >
        {children}
      </motion.button>
    </div>
  );
}

export default function TeamPicker() {
  const [votes, setVotes] = useState({ bride: 0, groom: 0 });
  const [chosen, setChosen] = useState(() => localStorage.getItem("weddingTeam2027") || null);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [voteError, setVoteError] = useState("");
  const [burst, setBurst] = useState(null);

  useEffect(
    () =>
      onSnapshot(
        collection(db, "votes"),
        (snapshot) => {
          const counts = { bride: 0, groom: 0 };
          snapshot.forEach((doc) => {
            const team = doc.data().team;
            if (team === "bride" || team === "groom") counts[team]++;
          });
          setVotes(counts);
          setVoteError("");
        },
        (error) => {
          console.error("Vote loading error:", error);
          setVoteError("Could not load votes. Please try again.");
        }
      ),
    []
  );

  const pick = async (team) => {
    if (chosen || saving) return;
    setSaving(true);
    setVoteError("");
    try {
      await addDoc(collection(db, "votes"), { team, createdAt: serverTimestamp() });
      localStorage.setItem("weddingTeam2027", team);
      setChosen(team);
      setBurst(team);
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors: TEAMS[team].confetti });
      const list = TEAMS[team].messages;
      setMessage(list[Math.floor(Math.random() * list.length)]);
    } catch (error) {
      console.error("Vote saving error:", error);
      setVoteError("Your vote could not be saved. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const pct = { bride: Math.max(0, Math.min(100, 50 + votes.bride - votes.groom)) };
  pct.groom = 100 - pct.bride;
  const leader = votes.bride > votes.groom ? "bride" : votes.groom > votes.bride ? "groom" : null;

  const renderButton = (key) => {
    const team = TEAMS[key];
    const lift = { transform: "translateZ(28px)" }; // floats the content above the glass
    return (
      <GlassCard
        color={team.color}
        active={chosen === key}
        dim={!!chosen && chosen !== key}
        onClick={() => pick(key)}
        disabled={!!chosen || saving}
      >
        <span className="text-xl h-7" style={lift}>{leader === key ? "👑" : ""}</span>
        <span className="text-4xl" style={lift}>{team.icon}</span>
        <AnimatePresence>
          {burst === key && (
            <motion.span
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: -35, scale: 1.3 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
              onAnimationComplete={() => setBurst(null)}
              className="absolute top-8 pointer-events-none text-xl whitespace-nowrap"
            >
              {team.hearts}
            </motion.span>
          )}
        </AnimatePresence>
        <span style={{ ...lift, fontFamily: caps, color: team.textColor, fontSize: 13, fontWeight: 600, letterSpacing: "0.1em" }}>{team.label}</span>
        <span style={{ ...lift, fontFamily: body, color: team.textColor, fontSize: 14 }}>{votes[key]} strong</span>
      </GlassCard>
    );
  };

  return (
    <section
      className="relative z-[5] isolate -mt-20 pt-32 pb-16 px-6 flex flex-col items-center text-center overflow-hidden"
      style={{
        maskImage: "linear-gradient(to bottom, transparent 0, black 80px)",
        WebkitMaskImage: "linear-gradient(to bottom, transparent 0, black 80px)",
      }}
    >
      <PhotoBackground src="/bg-1.webp" top="#3C1C25" bottom="#E3A5B0" tint="rgba(255,246,241,0.45)" />
      <Divider className="mb-8" />

      <p className="text-xs uppercase mb-3 font-semibold" style={{ fontFamily: caps, color: "#6B430F", letterSpacing: "0.2em" }}>
        Pick your side
      </p>
      <h2 className="text-4xl font-light mb-2" style={{ fontFamily: serif, color: "#2A161A" }}>
        Whose side are you on?
      </h2>
      <p className="text-base mb-10" style={{ fontFamily: body, color: "#4A3335" }}>
        Choose wisely. The couple is watching. 👀
      </p>

      <div className="flex gap-4 w-full max-w-sm mb-8">
        {renderButton("bride")}
        <span className="self-center" style={{ fontFamily: caps, color: "#6B430F", fontSize: 13 }}>VS</span>
        {renderButton("groom")}
      </div>

      {voteError && <p role="alert" className="mb-4 text-sm text-red-700">{voteError}</p>}

      <div className="w-full max-w-sm mb-6">
        <div className="flex rounded-full overflow-hidden h-2 mb-2">
          {["bride", "groom"].map((key) => (
            <motion.div key={key} animate={{ width: `${pct[key]}%` }} transition={{ duration: 0.8 }} style={{ background: TEAMS[key].color }} />
          ))}
        </div>
        <div className="flex justify-between">
          {["bride", "groom"].map((key) => (
            <span key={key} style={{ fontFamily: caps, color: TEAMS[key].textColor, fontSize: 12 }}>{pct[key]}%</span>
          ))}
        </div>
      </div>

      {chosen && (
        <div className="mb-8">
          <p style={{ fontFamily: serif, color: "#7A2E2E", fontSize: 24 }}>Thank you for joining Team {TEAMS[chosen].name}</p>
          <p style={{ fontFamily: body, color: "#4A3335", fontSize: 16 }}>{message}</p>
        </div>
      )}

      <p className="mb-2" style={{ fontFamily: serif, fontStyle: "italic", color: "#7A2E2E", fontSize: 32 }}>
        We can't wait to celebrate with you!
      </p>
      <Divider className="mt-8" />
    </section>
  );
}
