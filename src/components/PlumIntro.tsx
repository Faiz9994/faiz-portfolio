"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const PETAL_COUNT = 34;

/** Single curved plum-blossom petal (used for the burst/stream behind the emblem) */
function SinglePetal({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 40 48"
      className={className}
      style={style}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M20 46 C10 34, 2 22, 9 10 C14 2, 26 2, 31 10 C38 22, 30 34, 20 46 Z"
        fill="#E10600"
      />
      <path
        d="M20 44 C18 30, 19 18, 20 11"
        stroke="#FF8FA3"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

/** Mount Hua Sect inspired 5-petal swirling plum blossom emblem */
function MountHuaEmblem({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="mhGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#FF4D6D" stopOpacity="0.65" />
          <stop offset="55%" stopColor="#E10600" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#E10600" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mhPetalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF758F" />
          <stop offset="55%" stopColor="#E10600" />
          <stop offset="100%" stopColor="#800F2F" />
        </linearGradient>
      </defs>

      {/* Atmospheric aura */}
      <circle cx="120" cy="120" r="112" fill="url(#mhGlow)" />

      {/* 5 overlapping plump Mount Hua petals with swirling ink gaps */}
      {[0, 72, 144, 216, 288].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 120 120)`}>
          {/* Dark sumi-e shadow edge */}
          <path
            d="M120 120 C84 106, 68 62, 96 34 C118 14, 154 22, 162 52 C169 78, 148 104, 120 120 Z"
            fill="#0A0A0A"
            opacity="0.32"
            transform="translate(3, 4)"
          />
          {/* Main petal */}
          <path
            d="M120 120 C82 104, 66 60, 95 32 C117 12, 152 20, 160 50 C167 76, 146 102, 120 120 Z"
            fill="url(#mhPetalGrad)"
            stroke="#0A0A0A"
            strokeWidth="5"
            strokeLinejoin="round"
          />
        </g>
      ))}

      {/* Swirling dark ink-wash center */}
      <path
        d="M120 92 C136 92, 148 104, 146 120 C144 134, 132 144, 118 143 C106 142, 98 132, 102 121 C105 113, 115 111, 121 116 C125 120, 123 126, 119 127"
        stroke="#0A0A0A"
        strokeWidth="9"
        strokeLinecap="round"
        fill="#0A0A0A"
      />
      <circle cx="120" cy="120" r="6" fill="#F5F5F0" opacity="0.85" />
    </svg>
  );
}

export default function PlumIntro() {
  const [visible, setVisible] = useState(true);

  const petals = useMemo(
    () =>
      Array.from({ length: PETAL_COUNT }, (_, i) => {
        const angle = (i / PETAL_COUNT) * Math.PI * 2 + (i % 3) * 0.14;
        const radius = 520 + (i % 4) * 165;
        return {
          id: i,
          tx: Math.cos(angle) * radius,
          ty: Math.sin(angle) * radius,
          rotateStart: (i * 37) % 360,
          rotateEnd: (i * 37) % 360 + (i % 2 === 0 ? 260 : -260),
          delay: 0.65 + (i % 9) * 0.14,
          duration: 1.55 + (i % 3) * 0.35,
          size: 16 + (i % 4) * 7,
          blur: i % 5 === 0 ? "blur-[1px]" : "",
        };
      }),
    []
  );

  useEffect(() => {
    if (sessionStorage.getItem("faiz-intro-seen")) {
      setVisible(false);
      return;
    }
    sessionStorage.setItem("faiz-intro-seen", "1");

    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, 3400);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  const skipIntro = () => {
    setVisible(false);
    document.body.style.overflow = "";
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="plum-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#f5f5f0]"
        >
          {/* Individual petals streaming outward from behind the emblem */}
          {petals.map((p) => (
            <motion.div
              key={p.id}
              initial={{
                x: 0,
                y: 0,
                scale: 0.25,
                opacity: 0,
                rotate: p.rotateStart,
              }}
              animate={{
                x: p.tx,
                y: p.ty,
                scale: [0.25, 1.15, 0.7],
                opacity: [0, 0.92, 0],
                rotate: p.rotateEnd,
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`pointer-events-none absolute z-0 ${p.blur}`}
            >
              <SinglePetal
                className="drop-shadow-[0_0_8px_rgba(225,6,0,0.45)]"
                style={{ width: p.size, height: p.size * 1.2 } as React.CSSProperties}
              />
            </motion.div>
          ))}

          {/* Center Mount Hua emblem: grows slowly, revolves in place, then opens into landing page */}
          <motion.div
            initial={{ scale: 0.2, rotate: -45, opacity: 0 }}
            animate={{
              scale: [0.2, 0.95, 1.32, 2.6],
              rotate: [-45, 35, 115, 195],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 3.05,
              times: [0, 0.32, 0.72, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10"
          >
            <MountHuaEmblem className="h-48 w-48 drop-shadow-[0_0_36px_rgba(225,6,0,0.4)] sm:h-64 sm:w-64" />
          </motion.div>

          <button
            type="button"
            onClick={skipIntro}
            className="fixed bottom-6 right-6 z-20 rounded-full border border-foreground/25 bg-[#f5f5f0]/90 px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-foreground backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
