
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";
import PhotoBackground from "./PhotoBackground";

export default function Wishes() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [wishes, setWishes] = useState([]);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, "wishes"),
      orderBy("createdAt", "desc")
    );

    return onSnapshot(
      q,
      (snapshot) => {
        setWishes(
          snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }))
        );
        setLoading(false);
        setError("");
      },
      (err) => {
        console.error(err);
        setLoading(false);
        setError("Unable to load wishes right now.");
      }
    );
  }, []);

  const submitWish = async (e) => {
    e.preventDefault();

    const cleanName = name.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanMessage) return;

    setSending(true);
    setError("");
    setNotice("");

    try {
      await addDoc(collection(db, "wishes"), {
        name: cleanName,
        message: cleanMessage,
        createdAt: serverTimestamp(),
      });

      setName("");
      setMessage("");
      setNotice("Thank you for your lovely wish! ❤️");
    } catch (err) {
      console.error(err);
      setError("Could not save your wish. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      className="relative isolate px-5 py-20 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #7A2E45 0%, #3D1A1A 100%)",
      }}
    >
      <PhotoBackground src="/bg-4.webp" top="#6E1F35" bottom="#3B2A2C" tint="rgba(42,10,20,0.3)" />
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-xl"
      >
        <p
          className="mb-3 text-center text-xs uppercase"
          style={{
            fontFamily: "'Cinzel', serif",
            color: "#C9A84C",
            letterSpacing: "0.2em",
          }}
        >
          A little love goes a long way
        </p>

        <h2
          className="mb-3 text-center text-4xl"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#FAF3E0",
          }}
        >
          Leave a Wish 💌
        </h2>

        <p className="mb-8 text-center text-[#FAF3E0AA]">
          Share your blessings and lovely messages
          for Vandana & Vaishnav.
        </p>

        <form onSubmit={submitWish} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={80}
            required
            className="w-full rounded-xl border border-[#C9A84C55] bg-white/10 px-4 py-3 text-[#FAF3E0] placeholder:text-[#FAF3E088] outline-none"
          />

          <textarea
            placeholder="Write your wishes for the couple..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            maxLength={500}
            rows={4}
            required
            className="w-full rounded-xl border border-[#C9A84C55] bg-white/10 px-4 py-3 text-[#FAF3E0] placeholder:text-[#FAF3E088] outline-none"
          />

          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={sending}
            className="rounded-xl px-5 py-3 disabled:opacity-60"
            style={{
              background: "#C9A84C",
              color: "#20180D",
              fontFamily: "'Cinzel', serif",
            }}
          >
            {sending ? "Sending..." : "✦ Send Wishes ✦"}
          </motion.button>
        </form>

        {notice && (
          <p role="status" className="mt-4 text-center text-[#FAF3E0]">
            {notice}
          </p>
        )}

        {error && (
          <p role="alert" className="mt-4 text-center text-red-200">
            {error}
          </p>
        )}

        <div className="mt-12">
          <h3
            className="mb-6 text-center text-2xl"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#C9A84C",
            }}
          >
            Wishes from Our Loved Ones ♥
          </h3>

          {loading && (
            <p className="text-center text-[#FAF3E0AA]">
              Loading wishes...
            </p>
          )}

          {!loading && !error && wishes.length === 0 && (
            <p className="text-center text-[#FAF3E0AA]">
              Be the first to leave a wish!
            </p>
          )}

          <div className="flex flex-col gap-4">
            <AnimatePresence>
              {wishes.map((item) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-2xl border border-[#C9A84C55] bg-white/10 p-5"
                >
                  <p className="whitespace-pre-wrap break-words text-[#FAF3E0]">
                    {item.message}
                  </p>

                  <p
                    className="mt-4 break-words text-right text-sm"
                    style={{ color: "#C9A84C" }}
                  >
                    — {item.name}
                  </p>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
