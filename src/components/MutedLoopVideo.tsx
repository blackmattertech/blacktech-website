import { useRef } from "react";
import {
  INLINE_VIDEO_CLASS,
  useVideoPlayback,
} from "../hooks/useVideoPlayback";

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
      className={[INLINE_VIDEO_CLASS, className].filter(Boolean).join(" ")}
      src={src}
      autoPlay
      muted
      loop={loop}
      playsInline
      controls={false}
      disablePictureInPicture
      disableRemotePlayback
      controlsList="nodownload noplaybackrate nofullscreen noremoteplayback"
      preload={priority ? "auto" : "none"}
      aria-hidden
      tabIndex={-1}
      onLoadedData={onLoadedData}
    />
  );
}
