import { useRef } from "react";
import { useVideoPlayback } from "../hooks/useVideoPlayback";

type MutedLoopVideoProps = {
  src: string;
  className?: string;
  /** LCP / hero: preload auto, play without waiting for intersection */
  priority?: boolean;
  /** Below-fold: preload none until in view */
  playInView?: boolean;
  enabled?: boolean;
  loop?: boolean;
  onLoadedData?: () => void;
};

export default function MutedLoopVideo({
  src,
  className,
  priority = false,
  playInView = !priority,
  enabled = true,
  loop = true,
  onLoadedData,
}: MutedLoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useVideoPlayback(ref, {
    enabled,
    playInView: priority ? false : playInView,
    src,
  });

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      autoPlay
      muted
      loop={loop}
      playsInline
      preload={priority ? "auto" : "none"}
      aria-hidden
      onLoadedData={onLoadedData}
    />
  );
}
