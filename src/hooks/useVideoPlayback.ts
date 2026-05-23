import { type RefObject, useEffect, useRef } from "react";

const MOBILE_MAX_CONCURRENT =
  typeof window !== "undefined" &&
  window.matchMedia("(max-width: 768px)").matches
    ? 2
    : 6;

const playingVideos = new Set<HTMLVideoElement>();

/** Tailwind-friendly class: no pointer hit-target, hide WebKit play overlay. */
export const INLINE_VIDEO_CLASS =
  "inline-bg-video pointer-events-none select-none";

export function configureMutedInlineVideo(video: HTMLVideoElement) {
  video.defaultMuted = true;
  video.muted = true;
  video.autoplay = true;
  video.playsInline = true;
  video.controls = false;
  video.disablePictureInPicture = true;
  video.disableRemotePlayback = true;
  video.setAttribute("muted", "");
  video.setAttribute("autoplay", "");
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "true");
  video.setAttribute("controls", "false");
  video.setAttribute(
    "controlslist",
    "nodownload noplaybackrate nofullscreen noremoteplayback",
  );
  video.setAttribute("disablepictureinpicture", "");
  video.setAttribute("disableremoteplayback", "");
  video.setAttribute("x-webkit-airplay", "deny");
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
    return true;
  } catch {
    releaseVideo(video);
    return false;
  }
}

function schedulePlayRetries(video: HTMLVideoElement, tryPlay: () => void) {
  const delays = [0, 120, 300, 600, 1200];
  const timers = delays.map((ms) =>
    window.setTimeout(() => {
      if (video.paused) tryPlay();
    }, ms),
  );
  return () => timers.forEach((id) => clearTimeout(id));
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
      const unlock = () => tryPlay();
      window.addEventListener("touchstart", unlock, {
        once: true,
        passive: true,
      });
      window.addEventListener("pointerdown", unlock, {
        once: true,
        passive: true,
      });
      window.addEventListener("click", unlock, { once: true, passive: true });
    };

    configureMutedInlineVideo(video);

    if (!enabled) {
      pauseVideo(video);
      return;
    }

    const mediaEvents = [
      "loadedmetadata",
      "loadeddata",
      "canplay",
      "canplaythrough",
    ] as const;
    mediaEvents.forEach((event) => video.addEventListener(event, tryPlay));

    const clearRetries = schedulePlayRetries(video, tryPlay);

    if (!playInView) {
      tryPlay();
      bindGestureOnce();
      document.addEventListener("visibilitychange", onVisibilityChange);
      return () => {
        mediaEvents.forEach((event) =>
          video.removeEventListener(event, tryPlay),
        );
        document.removeEventListener("visibilitychange", onVisibilityChange);
        clearRetries();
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
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer.disconnect();
      mediaEvents.forEach((event) =>
        video.removeEventListener(event, tryPlay),
      );
      document.removeEventListener("visibilitychange", onVisibilityChange);
      clearRetries();
      pauseVideo(video);
    };
  }, [ref, enabled, playInView, rootMargin, threshold, src]);
}
