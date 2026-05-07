import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Music2, VolumeX } from "lucide-react";

type AudioCtx = {
  playChant: () => void;
  ambientOn: boolean;
  toggleAmbient: () => void;
};

const Ctx = createContext<AudioCtx | null>(null);

export const useAmbientAudio = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAmbientAudio must be used within AmbientAudioProvider");
  return ctx;
};

export const AmbientAudioProvider = ({ children }: { children: React.ReactNode }) => {
  const ambientRef = useRef<HTMLAudioElement | null>(null);
  const [ambientOn, setAmbientOn] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Initialize audio elements once
  useEffect(() => {
    const ambient = new Audio("/audio/ambient-raga.mp3");
    ambient.loop = true;
    ambient.volume = 0.18;
    ambient.preload = "auto";
    ambientRef.current = ambient;

    return () => {
      ambient.pause();
    };
  }, []);

  // Start ambient on first user interaction (browser autoplay policy)
  useEffect(() => {
    if (hasInteracted) return;
    const start = () => {
      setHasInteracted(true);
      if (ambientOn && ambientRef.current) {
        ambientRef.current.play().catch(() => {});
      }
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    };
    window.addEventListener("pointerdown", start, { once: true });
    window.addEventListener("keydown", start, { once: true });
    return () => {
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    };
  }, [hasInteracted, ambientOn]);

  const toggleAmbient = useCallback(() => {
    setAmbientOn((prev) => {
      const next = !prev;
      const a = ambientRef.current;
      if (!a) return next;
      if (next) a.play().catch(() => {});
      else a.pause();
      return next;
    });
  }, []);

  const playChant = useCallback(() => {
    // Chant playback intentionally disabled — ambient BGM only.
  }, []);

  return (
    <Ctx.Provider value={{ playChant, ambientOn, toggleAmbient }}>
      {children}
      <button
        onClick={toggleAmbient}
        aria-label={ambientOn ? "Mute background music" : "Play background music"}
        title={ambientOn ? "Mute background music" : "Play background music"}
        className="fixed bottom-5 right-5 z-50 size-12 rounded-full bg-kumkum text-sand shadow-kumkum hover:bg-saffron transition-colors flex items-center justify-center"
      >
        {ambientOn ? <Music2 className="size-5" /> : <VolumeX className="size-5" />}
      </button>
    </Ctx.Provider>
  );
};