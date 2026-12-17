"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface CutVideoProps {
  src: string;
  onCovered: () => void;
  onFinish: () => void;
}

export default function CutVideo({ src, onCovered, onFinish }: CutVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    // Blocked autoplay, a missing clip, or a stalled connection must not lock the menu.
    let finished = false;
    let timer: ReturnType<typeof setTimeout>;
    function finish() {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      onFinish();
    }
    function watchProgress() {
      clearTimeout(timer);
      if (!finished) timer = setTimeout(finish, 8000);
    }

    watchProgress();
    video.addEventListener("timeupdate", watchProgress);
    video.addEventListener("ended", finish);
    video.addEventListener("error", finish);
    video.play().catch(finish);

    return () => {
      finished = true;
      clearTimeout(timer);
      video.removeEventListener("timeupdate", watchProgress);
      video.removeEventListener("ended", finish);
      video.removeEventListener("error", finish);
    };
  }, [onFinish]);

  // Keep the source photo on screen until the video fully covers it.
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(onCovered, 300);
    return () => clearTimeout(timer);
  }, [playing, onCovered]);

  return (
    <motion.video
      ref={ref}
      src={src}
      muted
      playsInline
      autoPlay
      aria-hidden
      onPlaying={() => setPlaying(true)}
      initial={{ opacity: 0 }}
      animate={{ opacity: playing ? 1 : 0 }}
      exit={{ opacity: 0, transition: { duration: 0.45 } }}
      transition={{ duration: 0.22 }}
      className="absolute inset-0 z-50 h-full w-full object-cover"
    />
  );
}
