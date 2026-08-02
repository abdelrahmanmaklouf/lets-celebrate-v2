import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Manages a single looping background-music <audio> element.
 * Playback only ever starts in response to a user gesture (play()),
 * satisfying browser autoplay policies.
 */
export function useBackgroundAudio(src: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0;
    audio.preload = "auto";
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, [src]);

  const fadeTo = useCallback((target: number, durationMs = 1200) => {
    const audio = audioRef.current;
    if (!audio) return;
    const start = audio.volume;
    const startTime = performance.now();

    function step(now: number) {
      if (!audio) return;
      const t = Math.min((now - startTime) / durationMs, 1);
      audio.volume = start + (target - start) * t;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, []);

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
      setIsPlaying(true);
      fadeTo(isMuted ? 0 : 0.55);
    } catch {
      // Autoplay blocked — this is fine, the UI still offers a manual toggle.
      setIsPlaying(false);
    }
  }, [fadeTo, isMuted]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      fadeTo(next ? 0 : 0.55, 400);
      return next;
    });
  }, [fadeTo]);

  return { play, isPlaying, isMuted, toggleMute };
}
