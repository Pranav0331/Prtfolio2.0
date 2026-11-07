import React from 'react';
import { motion, useReducedMotion, type Transition } from 'framer-motion';

interface AIRobotProps {
  className?: string;
  size?: number; // width/height in px
  isInteractive?: boolean;
}

export const AIRobot: React.FC<AIRobotProps> = ({
  className = '',
  size = 90,
  isInteractive = true,
}) => {
  const shouldReduceMotion = useReducedMotion();

  // Floating animation parameters
  const floatTransition: Transition = shouldReduceMotion
    ? { duration: 0 }
    : {
        duration: 3.5,
        repeat: Infinity,
        ease: 'easeInOut',
      };

  return (
    <motion.div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
      whileHover={isInteractive && !shouldReduceMotion ? { scale: 1.08 } : undefined}
      transition={{ type: 'spring', stiffness: 350, damping: 20 }}
    >
      {/* 1. Subtle Radial Aura / Glow behind Robot */}
      <div
        className="absolute inset-2 rounded-full bg-cyan-500/20 blur-xl pointer-events-none"
        aria-hidden="true"
      />

      {/* 2. Floating Robot Container */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: [0, -5, 0],
              }
        }
        transition={floatTransition}
        className="relative flex flex-col items-center"
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-lg"
          role="img"
          aria-label="AI Assistant Robot Character"
        >
          <defs>
            {/* White 3D Shell Gradient */}
            <linearGradient id="robotWhiteShell" x1="20%" y1="10%" x2="80%" y2="90%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="60%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>

            {/* Dark Glossy OLED Visor Gradient */}
            <linearGradient id="visorGlass" x1="30%" y1="10%" x2="70%" y2="90%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="60%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>

            {/* Glowing Cyan Eye Gradient */}
            <radialGradient id="eyeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="70%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#0284c7" />
            </radialGradient>

            {/* Specular Highlight */}
            <linearGradient id="specularHead" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>

            {/* Cyan Core Light */}
            <radialGradient id="chestCore" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#67e8f9" />
              <stop offset="80%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#0284c7" />
            </radialGradient>
          </defs>

          {/* === ANTENNA === */}
          {/* Antenna Stem */}
          <rect x="48.5" y="10" width="3" height="8" rx="1.5" fill="#cbd5e1" />
          {/* Glowing Antenna Orb */}
          <circle cx="50" cy="8" r="4.5" fill="url(#chestCore)" />
          <circle cx="48.5" cy="6.5" r="1.5" fill="#ffffff" fillOpacity="0.8" />

          {/* === HEAD & VISOR === */}
          <g>
            {/* Robot Head Outer 3D Shell */}
            <rect
              x="22"
              y="16"
              width="56"
              height="44"
              rx="22"
              fill="url(#robotWhiteShell)"
              stroke="#e2e8f0"
              strokeWidth="0.8"
            />

            {/* Head Specular Highlight Ring */}
            <path
              d="M 28 22 Q 50 18 72 22"
              stroke="url(#specularHead)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Ear Pods (Left & Right) */}
            <rect x="18" y="30" width="5" height="14" rx="2.5" fill="#94a3b8" />
            <rect x="77" y="30" width="5" height="14" rx="2.5" fill="#94a3b8" />

            {/* Glossy Black OLED Visor Display */}
            <rect
              x="27"
              y="23"
              width="46"
              height="28"
              rx="14"
              fill="url(#visorGlass)"
              stroke="#334155"
              strokeWidth="0.5"
            />

            {/* Visor Specular Curve */}
            <path
              d="M 32 27 Q 50 24 68 27"
              stroke="#ffffff"
              strokeOpacity="0.3"
              strokeWidth="1.2"
              strokeLinecap="round"
            />

            {/* Glowing Cyan Eyes with Pulse Animation */}
            {/* Left Eye */}
            <motion.ellipse
              cx="41"
              cy="37"
              rx="4"
              ry="5.5"
              fill="url(#eyeGlow)"
              animate={shouldReduceMotion ? undefined : { scaleY: [1, 0.15, 1], opacity: [0.9, 1, 0.9] }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                repeatDelay: 2,
              }}
            />
            {/* Left Eye Catchlight */}
            <circle cx="39.5" cy="35" r="1.2" fill="#ffffff" />

            {/* Right Eye */}
            <motion.ellipse
              cx="59"
              cy="37"
              rx="4"
              ry="5.5"
              fill="url(#eyeGlow)"
              animate={shouldReduceMotion ? undefined : { scaleY: [1, 0.15, 1], opacity: [0.9, 1, 0.9] }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                repeatDelay: 2,
              }}
            />
            {/* Right Eye Catchlight */}
            <circle cx="57.5" cy="35" r="1.2" fill="#ffffff" />
          </g>

          {/* === NECK CONNECTOR === */}
          <rect x="46" y="60" width="8" height="4" rx="2" fill="#64748b" />

          {/* === FLOATING TORSO === */}
          <path
            d="M 33 64 C 33 63 67 63 67 64 C 69 74 65 84 50 85 C 35 84 31 74 33 64 Z"
            fill="url(#robotWhiteShell)"
            stroke="#e2e8f0"
            strokeWidth="0.8"
          />

          {/* Chest Light Indicator */}
          <circle cx="50" cy="73" r="3.5" fill="url(#chestCore)" />
          <circle cx="49" cy="72" r="1" fill="#ffffff" fillOpacity="0.8" />

          {/* === FLOATING LITTLE HANDS === */}
          {/* Left Floating Hand */}
          <ellipse
            cx="21"
            cy="70"
            rx="4.5"
            ry="6"
            fill="url(#robotWhiteShell)"
            stroke="#cbd5e1"
            strokeWidth="0.5"
          />
          {/* Right Floating Hand */}
          <ellipse
            cx="79"
            cy="70"
            rx="4.5"
            ry="6"
            fill="url(#robotWhiteShell)"
            stroke="#cbd5e1"
            strokeWidth="0.5"
          />
        </svg>
      </motion.div>
    </motion.div>
  );
};

export default AIRobot;
