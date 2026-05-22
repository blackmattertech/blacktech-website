import { type RefObject, useEffect, useRef } from "react";

const MOBILE_MAX_CONCURRENT =
  typeof window !== "undefined" &&
  window.matchMedia("(max-width: 768px)").matches
    ? 2
    : 6;

const playingVideos = new Set<HTMLVideoElement>();

export function configureMutedInlineVideo(video: HTMLVideoElement) {
  video.defaultMuted = true;
  video.muted = true;
  video.playsInline = true;
  video.setAttribute("muted", "");
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "true");
}

function releaseVideo(video: HTMLVideoElement) {
  playingVideos.delete(video);
}

function pauseForCapacity(video: HTMLVideoElement) {
  while (playingVideos.size >= MOBILE_MAX_CONCURRENT) {
    const first = playingVideos.values().next().value;
    if (!first || first === video) break;
    first.pause();
    releaseVideo(first);
  }
}

async function tryPlayVideo(video: HTMLVideoElement) {
  configureMutedInlineVideo(video);
  pauseForCapacity(video);
  try {
    await video.play();
    playingVideos.add(video);
  } catch {
    releaseVideo(video);
  }
}

export function pauseVideo(video: HTMLVideoElement | null) {
  if (!video) return;
  video.pause();
  releaseVideo(video);
}

export type UseVideoPlaybackOptions = {
  /** When false, listeners are not attached and video is paused. */
  enabled?: boolean;
  /** Only play while intersecting the viewport (recommended below the fold). */
  playInView?: boolean;
  rootMargin?: string;
  threshold?: number;
  /** Re-run when src changes */
  src?: string | null;
};

/**
 * Muted inline autoplay with mobile-friendly retries and optional in-view gating.
 */
export function useVideoPlayback(
  ref: RefObject<HTMLVideoElement | null>,
  {
    enabled = true,
    playInView = false,
    rootMargin = "0px 0px 15% 0px",
    threshold = 0.2,
    src,
  }: UseVideoPlaybackOptions = {},
) {
  const inViewRef = useRef(false);
  const gestureBoundRef = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const tryPlay = () => {
      if (!enabled) return;
      if (playInView && !inViewRef.current) return;
      void tryPlayVideo(video);
    };

    const onVisibilityChange = () => {
      if (!document.hidden) tryPlay();
      else pauseVideo(video);
    };

    const bindGestureOnce = () => {
      if (gestureBoundRef.current) return;
      gestureBoundRef.current = true;
      window.addEventListener("touchstart", tryPlay, {
        once: true,
        passive: true,
      });
      window.addEventListener("pointerdown", tryPlay, {
        once: true,
        passive: true,
      });
    };

    configureMutedInlineVideo(video);

    if (!enabled) {
      pauseVideo(video);
      return;
    }

    if (!playInView) {
      tryPlay();
      bindGestureOnce();
      video.addEventListener("canplay", tryPlay);
      document.addEventListener("visibilitychange", onVisibilityChange);
      return () => {
        video.removeEventListener("canplay", tryPlay);
        document.removeEventListener("visibilitychange", onVisibilityChange);
        pauseVideo(video);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          tryPlay();
          bindGestureOnce();
        } else {
          pauseVideo(video);
        }
      },
      { rootMargin, threshold },
    );

    observer.observe(video);
    video.addEventListener("canplay", tryPlay);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer.disconnect();
      video.removeEventListener("canplay", tryPlay);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      pauseVideo(video);
    };
  }, [ref, enabled, playInView, rootMargin, threshold, src]);
}
