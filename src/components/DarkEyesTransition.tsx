"use client";

import { useEffect, useRef, useState } from "react";

export const DARK_EYES_EVENT = "faiz:dark-eyes-transition";

const CLIP_START_SECONDS = 0.75;
const CLIP_DURATION_MS = 800;
const FADE_OUT_MS = 300;

export default function DarkEyesTransition() {
  const [active, setActive] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stopTimerRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const clearTimers = () => {
      if (stopTimerRef.current) {
        window.clearTimeout(stopTimerRef.current);
        stopTimerRef.current = null;
      }
      if (hideTimerRef.current) {
        window.clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
    };

    const seekAndPlay = (video: HTMLVideoElement) => {
      try {
        if (Math.abs(video.currentTime - CLIP_START_SECONDS) > 0.05) {
          video.currentTime = CLIP_START_SECONDS;
        }
      } catch {
        // Ignore seek errors before metadata is ready
      }
      void video.play().catch(() => {});
    };

    const onTrigger = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      clearTimers();
      setFadingOut(false);
      setActive(true);
      document.body.style.overflow = "hidden";

      requestAnimationFrame(() => {
        const video = videoRef.current;
        if (video) {
          seekAndPlay(video);
        }
      });

      stopTimerRef.current = window.setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.pause();
        }
        setFadingOut(true);

        hideTimerRef.current = window.setTimeout(() => {
          setActive(false);
          setFadingOut(false);
          document.body.style.overflow = "";
        }, FADE_OUT_MS);
      }, CLIP_DURATION_MS);
    };

    window.addEventListener(DARK_EYES_EVENT, onTrigger);
    return () => {
      window.removeEventListener(DARK_EYES_EVENT, onTrigger);
      clearTimers();
      document.body.style.overflow = "";
    };
  }, []);

  if (!active) return null;

  return (
    <div
      key="light-to-dark-video"
      style={{
        opacity: fadingOut ? 0 : 1,
        transition: `opacity ${FADE_OUT_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
      }}
      className="pointer-events-none fixed inset-0 z-[120] flex items-center justify-center overflow-hidden bg-[#0a0a0b]"
      aria-hidden="true"
    >
      <div
        className="relative h-[55vh] w-[96vw] max-w-6xl overflow-hidden"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 62% 52% at 50% 50%, #000 35%, rgba(0,0,0,0.6) 65%, transparent 90%)",
          maskImage:
            "radial-gradient(ellipse 62% 52% at 50% 50%, #000 35%, rgba(0,0,0,0.6) 65%, transparent 90%)",
        }}
      >
        <video
          ref={videoRef}
          src="/videos/flames-flicker.mp4"
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          onLoadedMetadata={(e) => {
            try {
              e.currentTarget.currentTime = CLIP_START_SECONDS;
            } catch {
              // Ignore seek errors
            }
          }}
          onCanPlay={(e) => {
            void e.currentTarget.play().catch(() => {});
          }}
          className="h-full w-full object-contain mix-blend-screen"
        />
      </div>
    </div>
  );
}