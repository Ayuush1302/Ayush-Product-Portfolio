import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

interface StackFolderCardProps {
  index?: number;
  slug?: string;
  title?: string;
  subtitle?: string;
}

export function StackFolderCard({
  index = 7,
  slug = 'stack',
  title = 'Stack',
  subtitle = '5 Files',
}: StackFolderCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: 'spring',
        duration: 0.5,
        bounce: 0,
        delay: 0.04 * index,
      }}
      className="w-full max-w-[172px] sm:max-w-[176px] mx-auto"
    >
      <Link
        to={`/topics/${slug}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative block w-full aspect-[240/192] cursor-pointer outline-hidden select-none"
        aria-label={`Open ${title} folder (${subtitle})`}
      >
        <motion.div
          animate={{
            y: isHovered ? -5 : 0,
            scale: isHovered ? 1.015 : 1,
          }}
          transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          className="relative w-full h-full"
        >
          {/* 1. Back Folder Shell (Dark rounded container) */}
          <div className="absolute inset-0 z-1 pointer-events-none">
            <svg
              viewBox="0 0 240 192"
              className="w-full h-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="8"
                y="16"
                width="224"
                height="168"
                rx="22"
                ry="22"
                fill="#18181a"
                stroke="rgba(255, 255, 255, 0.08)"
                strokeWidth="1.2"
              />
            </svg>
          </div>

          {/* 2. The 5 Floating Tech Stack App Icons (Nestled at rest, bursting on hover) */}
          <div className="absolute inset-0 z-2 overflow-visible pointer-events-none">
            {/* ICON 1: Framer (Blue Squircle) - Left */}
            <motion.div
              animate={{
                y: isHovered ? -32 : 0,
                x: isHovered ? -6 : 0,
                rotate: isHovered ? -14 : -9,
                scale: isHovered ? 1.08 : 1,
              }}
              transition={{ type: 'spring', stiffness: 330, damping: 22 }}
              className="absolute top-[3%] left-[9%] w-[27%] aspect-square rounded-[14px] bg-gradient-to-br from-[#0099ff] via-[#0080ff] to-[#0055ff] p-[16%] shadow-[0_8px_18px_rgba(0,102,255,0.4)] border border-white/25 flex items-center justify-center origin-bottom-center z-2"
            >
              <svg viewBox="0 0 24 24" className="w-full h-full fill-white drop-shadow-xs">
                <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" />
              </svg>
            </motion.div>

            {/* ICON 2: Gemini AI Star (White Squircle with Rainbow Star) - Mid-Left */}
            <motion.div
              animate={{
                y: isHovered ? -42 : 0,
                x: isHovered ? -4 : 0,
                rotate: isHovered ? 8 : 4,
                scale: isHovered ? 1.10 : 1,
              }}
              transition={{ type: 'spring', stiffness: 330, damping: 22, delay: 0.02 }}
              className="absolute -top-[10%] left-[24%] w-[27%] aspect-square rounded-[14px] bg-white p-[15%] shadow-[0_10px_20px_rgba(0,0,0,0.3)] border border-black/10 flex items-center justify-center origin-bottom-center z-1"
            >
              <svg viewBox="0 0 24 24" className="w-full h-full">
                <defs>
                  <linearGradient id="geminiStarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="35%" stopColor="#3b82f6" />
                    <stop offset="70%" stopColor="#ec4899" />
                    <stop offset="100%" stopColor="#f59e0b" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 2C12 7.523 7.523 12 2 12C7.523 12 12 16.477 12 22C12 16.477 16.477 12 22 12C16.477 12 12 7.523 12 2Z"
                  fill="url(#geminiStarGradient)"
                />
              </svg>
            </motion.div>

            {/* ICON 3: Apple App Store / Arc Ribbon (Overlapping loop with white outline) - Peak */}
            <motion.div
              animate={{
                y: isHovered ? -48 : 0,
                x: isHovered ? 4 : 0,
                rotate: isHovered ? -12 : -7,
                scale: isHovered ? 1.12 : 1,
              }}
              transition={{ type: 'spring', stiffness: 310, damping: 20, delay: 0.03 }}
              className="absolute -top-[18%] left-[45%] w-[30%] aspect-square flex items-center justify-center origin-bottom-center filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.35)] z-2"
            >
              <svg viewBox="0 0 60 60" className="w-full h-full">
                <defs>
                  <linearGradient id="ribbonPinkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#ff5277" />
                    <stop offset="100%" stopColor="#ff2d55" />
                  </linearGradient>
                  <linearGradient id="ribbonBlueGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#0a84ff" />
                    <stop offset="100%" stopColor="#0040dd" />
                  </linearGradient>
                </defs>
                {/* Thick White Sticker Border */}
                <g stroke="white" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="13" x2="44" y2="47" />
                  <line x1="38" y1="13" x2="16" y2="47" />
                  <line x1="13" y1="35" x2="47" y2="35" />
                </g>
                <line
                  x1="16"
                  y1="47"
                  x2="38"
                  y2="13"
                  stroke="url(#ribbonBlueGrad)"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <line
                  x1="22"
                  y1="13"
                  x2="44"
                  y2="47"
                  stroke="url(#ribbonPinkGrad)"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <line
                  x1="15"
                  y1="35"
                  x2="37"
                  y2="35"
                  stroke="white"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>

            {/* ICON 4: Figma (Dark Squircle with Colored Circles) - Center Front */}
            <motion.div
              animate={{
                y: isHovered ? -26 : 0,
                rotate: isHovered ? 12 : 7,
                scale: isHovered ? 1.08 : 1,
              }}
              transition={{ type: 'spring', stiffness: 340, damping: 24, delay: 0.01 }}
              className="absolute top-[6%] left-[36%] w-[27%] aspect-square rounded-[14px] bg-[#141416] p-[16%] shadow-[0_12px_24px_rgba(0,0,0,0.55)] border border-white/15 flex items-center justify-center z-4 origin-bottom-center"
            >
              <svg viewBox="0 0 38 57" className="w-[65%] h-[95%]">
                <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1ABCFE" />
                <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0ACF83" />
                <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262" />
                <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E" />
                <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF" />
              </svg>
            </motion.div>

            {/* ICON 5: Notion (Isometric White 3D Cube with 'N') - Right */}
            <motion.div
              animate={{
                y: isHovered ? -34 : 0,
                x: isHovered ? 6 : 0,
                rotate: isHovered ? 19 : 14,
                scale: isHovered ? 1.09 : 1,
              }}
              transition={{ type: 'spring', stiffness: 330, damping: 22 }}
              className="absolute -top-[4%] left-[58%] w-[30%] aspect-square flex items-center justify-center origin-bottom-center filter drop-shadow-[0_10px_22px_rgba(0,0,0,0.45)] z-3"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <path
                  d="M 30 14 
                     L 78 24 
                     C 84 25, 88 30, 88 36 
                     L 88 72 
                     C 88 78, 84 83, 78 85 
                     L 30 75 
                     C 24 74, 20 69, 20 63 
                     L 20 27 
                     C 20 21, 24 16, 30 14 Z"
                  fill="#ffffff"
                  stroke="#000000"
                  strokeWidth="6"
                  strokeLinejoin="round"
                />
                <path
                  d="M 22 28 L 76 38"
                  stroke="#e5e5e5"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M 38 34 L 38 66 M 38 34 L 66 66 M 66 34 L 66 66"
                  stroke="#000000"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </motion.div>
          </div>

          {/* 3. Front Flap (Exact Tab Cut Contour matching reference) */}
          <div className="absolute inset-0 z-5 pointer-events-none">
            <svg
              viewBox="0 0 240 192"
              className="w-full h-full drop-shadow-[0_-4px_16px_rgba(0,0,0,0.4)]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M 8 162
                   L 8 62
                   C 8 52, 14 46, 24 46
                   L 74 46
                   C 86 46, 94 51, 102 60
                   L 112 72
                   C 118 80, 126 84, 136 84
                   L 216 84
                   C 225 84, 232 91, 232 100
                   L 232 162
                   C 232 174, 224 184, 212 184
                   L 28 184
                   C 16 184, 8 174, 8 162
                   Z"
                fill="#1c1c1e"
                stroke="rgba(255, 255, 255, 0.09)"
                strokeWidth="1.2"
              />
            </svg>
          </div>

          {/* 4. Left-Aligned Label: Title & Subtitle ("Stack" & "5 Files") */}
          <div className="absolute bottom-[14%] left-[10%] z-6 flex flex-col items-start text-left pointer-events-none select-none">
            <span className="font-bold text-[17px] sm:text-[19px] text-white tracking-[-0.02em] leading-tight drop-shadow-xs">
              {title}
            </span>
            <span className="text-[12px] sm:text-[13px] text-white/50 font-normal mt-0.5">
              {subtitle}
            </span>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
