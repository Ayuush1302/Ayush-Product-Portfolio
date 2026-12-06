import { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { FolderTopic, andersonData } from '@/data/anderson';

interface BurstItem {
  id: string;
  name: string;
  logo: string;
  originX: number;
  originY: number;
  midX: number;
  finalX: number;
  peakY: number;
  bottomY: number;
  finalRotate: number;
  delay: number;
  duration: number;
}

interface FolderCardProps {
  folder: FolderTopic;
  index: number;
}

export function FolderCard({ folder, index }: FolderCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [burstItems, setBurstItems] = useState<BurstItem[]>([]);
  const waveCountRef = useRef(0);
  const linkRef = useRef<HTMLAnchorElement>(null);

  // Check if this folder should show the tech stack burst effect
  const isStackType =
    folder.type === 'stack' ||
    folder.slug === 'tech-stacks' ||
    folder.slug === 'stack';

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (isStackType && linkRef.current) {
      const rect = linkRef.current.getBoundingClientRect();
      const originX = rect.left + rect.width / 2;
      const originY = rect.top + rect.height * 0.38;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const wave = waveCountRef.current;
      waveCountRef.current += 1;

      const total = andersonData.techStacks.length;
      const newWave: BurstItem[] = andersonData.techStacks.map((tool, i) => {
        const spreadIdx = (i * 5 + wave * 3) % total;
        const norm = total > 1 ? spreadIdx / (total - 1) : 0.5;
        const randomJitterX = (Math.random() - 0.5) * (vw * 0.08);
        const finalX = Math.max(20, Math.min(vw - 68, vw * (0.03 + norm * 0.9) + randomJitterX));
        const midX = originX + (finalX - originX) * (0.42 + Math.random() * 0.16);
        const peakY = Math.max(40, originY - (130 + Math.random() * 140));
        // Messy stacking: each hover wave piles higher from the bottom until filling the screen
        const pileLift = Math.min(vh - 96, wave * 28 + Math.random() * 30);
        const bottomY = Math.max(40, vh - 58 - pileLift);
        const finalRotate = (Math.random() - 0.5) * 68;

        return {
          id: `${wave}-${i}`,
          name: tool.name,
          logo: tool.logo,
          originX,
          originY,
          midX,
          finalX,
          peakY,
          bottomY,
          finalRotate,
          delay: i * 0.022,
          duration: 1.15 + Math.random() * 0.25,
        };
      });

      setBurstItems((prev) => {
        const next = [...prev, ...newWave];
        // Cap total DOM nodes to keep animations buttery-smooth even after many hovers
        return next.length > 320 ? next.slice(next.length - 320) : next;
      });
    }
  };

  const renderCardContent = (src: string, padClass = 'p-1.5') => {
    if (src.startsWith('text:')) {
      const label = src.slice(5);
      return (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-b from-white to-[#f3f4f6] px-1.5 text-center">
          <span className="text-[8px] sm:text-[8.5px] font-bold leading-[1.2] tracking-[-0.01em] text-[#0c0407]/85 break-words">
            {label}
          </span>
        </div>
      );
    }
    return (
      <img
        src={src}
        alt=""
        className={`w-full h-full ${src.endsWith('.svg') || src.includes('-logo') ? `object-contain ${padClass}` : 'object-cover'}`}
        loading="eager"
      />
    );
  };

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
      className="w-full max-w-[165px] sm:max-w-[175px] mx-auto select-none"
    >
      <Link
        ref={linkRef}
        to={`/topics/${folder.slug}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative block w-full aspect-[240/192] cursor-pointer outline-hidden"
        style={{ perspective: 850 }}
        aria-label={`Open ${folder.title} folder (${folder.subtitle || 'Files'})`}
      >
        <div className="relative w-full h-full">
          {/* 1. Back Folder Shell (solid rounded back plate) */}
          <div className="absolute inset-0 z-1 pointer-events-none">
            <svg
              viewBox="0 0 240 192"
              className="w-full h-full drop-shadow-[0_4px_14px_rgba(27,136,201,0.28)]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="8"
                y="16"
                width="224"
                height="164"
                rx="24"
                ry="24"
                fill="#1b88c9"
                stroke="rgba(255, 255, 255, 0.2)"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* 2. Inner Cavity Depth Shadow */}
          <div className="absolute inset-x-[12px] bottom-[14px] top-[26px] rounded-[20px] bg-gradient-to-b from-black/40 via-black/15 to-transparent pointer-events-none z-1" />

          {/* 3. Items nestled inside: emerging and fanning out on hover */}
          <div className="absolute inset-0 z-2 overflow-visible pointer-events-none">
            {isStackType ? (
              /* Empty folder at rest — icons burst out across the screen on hover */
              null
            ) : folder.card4 ? (
              /* --- The 4 Layered Project Preview Cards --- */
              <div className="absolute inset-0 overflow-visible">
                {/* Card 1: Leftmost */}
                <motion.div
                  animate={{
                    y: isHovered ? -44 : 0,
                    x: isHovered ? -14 : 0,
                    rotate: isHovered ? -20 : -14,
                    scale: isHovered ? 1.06 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 330, damping: 23 }}
                  className="absolute top-[12%] left-[4%] w-[30%] aspect-[3/4] rounded-[10px] overflow-hidden shadow-[0_6px_16px_rgba(0,0,0,0.35)] border border-white/20 origin-bottom-center z-1 bg-white"
                >
                  <img
                    src={folder.card1}
                    alt=""
                    className={`w-full h-full ${folder.card1.endsWith('.svg') || folder.card1.includes('-logo') ? 'object-contain p-1.5' : 'object-cover'}`}
                    loading="eager"
                  />
                </motion.div>

                {/* Card 2: Center-Left */}
                <motion.div
                  animate={{
                    y: isHovered ? -64 : 0,
                    x: isHovered ? -4 : 0,
                    rotate: isHovered ? -7 : -5,
                    scale: isHovered ? 1.1 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 330, damping: 23, delay: 0.01 }}
                  className="absolute top-[4%] left-[24%] w-[31%] aspect-[3/4] rounded-[10px] overflow-hidden shadow-[0_8px_20px_rgba(0,0,0,0.4)] border border-white/25 origin-bottom-center z-2 bg-white"
                >
                  <img
                    src={folder.card2}
                    alt=""
                    className={`w-full h-full ${folder.card2.endsWith('.svg') || folder.card2.includes('-logo') ? 'object-contain p-2' : 'object-cover'}`}
                    loading="eager"
                  />
                </motion.div>

                {/* Card 3: Center-Right */}
                <motion.div
                  animate={{
                    y: isHovered ? -62 : 0,
                    x: isHovered ? 5 : 0,
                    rotate: isHovered ? 8 : 6,
                    scale: isHovered ? 1.1 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 330, damping: 23, delay: 0.02 }}
                  className="absolute top-[4%] left-[45%] w-[31%] aspect-[3/4] rounded-[10px] overflow-hidden shadow-[0_8px_20px_rgba(0,0,0,0.4)] border border-white/25 origin-bottom-center z-3 bg-white"
                >
                  <img
                    src={folder.card3}
                    alt=""
                    className={`w-full h-full ${folder.card3.endsWith('.svg') || folder.card3.includes('-logo') ? 'object-contain p-2' : 'object-cover'}`}
                    loading="eager"
                  />
                </motion.div>

                {/* Card 4: Rightmost */}
                <motion.div
                  animate={{
                    y: isHovered ? -42 : 0,
                    x: isHovered ? 14 : 0,
                    rotate: isHovered ? 20 : 14,
                    scale: isHovered ? 1.06 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 330, damping: 23, delay: 0.03 }}
                  className="absolute top-[12%] left-[65%] w-[30%] aspect-[3/4] rounded-[10px] overflow-hidden shadow-[0_6px_16px_rgba(0,0,0,0.35)] border border-white/20 origin-bottom-center z-2 bg-white"
                >
                  <img
                    src={folder.card4}
                    alt=""
                    className={`w-full h-full ${folder.card4.endsWith('.svg') || folder.card4.includes('-logo') ? 'object-contain p-1.5' : 'object-cover'}`}
                    loading="eager"
                  />
                </motion.div>
              </div>
            ) : (
              /* --- The 3 Layered Project Preview Cards --- */
              <div className="absolute inset-0 overflow-visible">
                {/* Card 1: Left */}
                <motion.div
                  animate={{
                    y: isHovered ? -50 : 0,
                    x: isHovered ? -10 : 0,
                    rotate: isHovered ? -15 : -8,
                    scale: isHovered ? 1.08 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 330, damping: 23 }}
                  className="absolute top-[10%] left-[8%] w-[35%] aspect-[3/4] rounded-[10px] overflow-hidden shadow-[0_6px_16px_rgba(0,0,0,0.35)] border border-white/20 origin-bottom-center z-2 bg-white"
                >
                  {renderCardContent(folder.card1, 'p-1.5')}
                </motion.div>

                {/* Card 2: Center */}
                <motion.div
                  animate={{
                    y: isHovered ? -66 : 0,
                    scale: isHovered ? 1.12 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 330, damping: 23, delay: 0.015 }}
                  className="absolute top-[4%] left-[32%] w-[37%] aspect-[3/4] rounded-[10px] overflow-hidden shadow-[0_10px_24px_rgba(0,0,0,0.45)] border border-white/25 origin-bottom-center z-3 bg-white"
                >
                  {renderCardContent(folder.card2, 'p-2')}
                </motion.div>

                {/* Card 3: Right */}
                <motion.div
                  animate={{
                    y: isHovered ? -46 : 0,
                    x: isHovered ? 10 : 0,
                    rotate: isHovered ? 18 : 12,
                    scale: isHovered ? 1.08 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 330, damping: 23 }}
                  className="absolute top-[12%] left-[56%] w-[35%] aspect-[3/4] rounded-[10px] overflow-hidden shadow-[0_6px_16px_rgba(0,0,0,0.35)] border border-white/20 origin-bottom-center z-2 bg-white"
                >
                  {renderCardContent(folder.card3, 'p-1.5')}
                </motion.div>
              </div>
            )}
          </div>

          {/* 4. The 3D Hinged Opening Front Flap */}
          <motion.div
            style={{
              transformOrigin: '50% 98%', // Hinges along the bottom curve!
              transformStyle: 'preserve-3d',
            }}
            animate={{
              rotateX: isHovered ? -26 : 0, // Opens forward toward viewer!
              y: isHovered ? 14 : 0,
              scaleY: isHovered ? 0.93 : 1,
            }}
            transition={{
              type: 'spring',
              stiffness: 280,
              damping: 22,
            }}
            className="absolute inset-0 z-4 pointer-events-none"
          >
            {/* Front Flap SVG with Asymmetric Tab Shape (Exact Match to Reference dbd1be09) */}
            <svg
              viewBox="0 0 240 192"
              className="w-full h-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{
                filter: isHovered
                  ? 'drop-shadow(0 16px 26px rgba(27, 136, 201, 0.4)) drop-shadow(0 4px 8px rgba(0, 0, 0, 0.15))'
                  : 'drop-shadow(0 -1px 4px rgba(27, 136, 201, 0.2)) drop-shadow(0 4px 10px rgba(27, 136, 201, 0.25))',
                transition: 'filter 0.35s ease',
              }}
            >
              {/* Flap path: tab on top-left (y=26), smooth S-curve down to shoulder (y=52) */}
              <path
                d="M 8 156
                   L 8 38
                   C 8 29, 14 26, 24 26
                   L 72 26
                   C 86 26, 96 34, 106 43
                   L 114 50
                   C 122 54, 128 55, 138 55
                   L 216 55
                   C 225 55, 232 62, 232 72
                   L 232 156
                   C 232 170, 222 180, 208 180
                   L 32 180
                   C 18 180, 8 170, 8 156
                   Z"
                fill="#6dd1f9"
                stroke="rgba(255, 255, 255, 0.5)"
                strokeWidth="1.2"
              />
            </svg>

            {/* Single clean folder label using the subtext design and color */}
            <div className="absolute bottom-[14%] left-[12%] z-5 flex items-start text-left pointer-events-none select-none max-w-[82%]">
              <span className="text-[11.5px] sm:text-[12px] text-[#08334e]/80 font-medium tracking-normal">
                {folder.title}
              </span>
            </div>
          </motion.div>
        </div>
      </Link>

      {/* Portal overlay: throws all Tech Stack logos across the screen & drops them to the bottom */}
      {isStackType &&
        burstItems.length > 0 &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" aria-hidden="true">
            {burstItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{
                  x: item.originX - 22,
                  y: item.originY - 22,
                  scale: 0.3,
                  opacity: 0,
                  rotate: 0,
                }}
                animate={{
                  x: [item.originX - 22, item.midX - 22, item.finalX - 22, item.finalX - 22, item.finalX - 22],
                  y: [item.originY - 22, item.peakY, item.bottomY, item.bottomY - 12, item.bottomY],
                  scale: [0.3, 1.15, 1, 1, 1],
                  opacity: [0, 1, 1, 1, 1],
                  rotate: [0, item.finalRotate * 1.8, item.finalRotate, item.finalRotate * 0.85, item.finalRotate],
                }}
                transition={{
                  duration: item.duration,
                  delay: item.delay,
                  times: [0, 0.32, 0.78, 0.9, 1],
                  ease: ['easeOut', 'easeIn', 'easeOut', 'easeIn'],
                }}
                className="fixed top-0 left-0 w-11 h-11 sm:w-12 sm:h-12 rounded-[12px] bg-white shadow-[0_10px_25px_rgba(0,0,0,0.22)] border border-black/10 p-2 flex items-center justify-center will-change-transform"
              >
                <img
                  src={item.logo}
                  alt=""
                  className="w-full h-full object-contain"
                />
              </motion.div>
            ))}
          </div>,
          document.body
        )}
    </motion.div>
  );
}