
import { useEffect, useRef } from "react";

export default function BackgroundMusic() {
  const audioRef = useRef(null);

  useEffect(() => {
    const startMusic = () => {
      const audio = audioRef.current;
      if (!audio) return;

      audio.volume = 0.5;

      audio.play().catch((error) => {
        console.error("Music could not start:", error);
      });
    };

    window.addEventListener("startWeddingMusic", startMusic);

    return () => {
      window.removeEventListener("startWeddingMusic", startMusic);
    };
  }, []);

  return (
    <audio
      ref={audioRef}
      src="/wedding-music.mp3"
      preload="auto"
      loop
    />
  );
}
