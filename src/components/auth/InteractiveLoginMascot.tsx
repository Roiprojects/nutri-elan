import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export type MascotField = 'idle' | 'email' | 'password' | 'text';
export type MascotMood = 'neutral' | 'error' | 'success';

interface InteractiveLoginMascotProps {
  focusedField: MascotField;
  textProgress?: number; // 0..1 eye tracking horizontal progress
  showPassword?: boolean;
  mood?: MascotMood;
  compact?: boolean;
}

/**
 * Custom Nutri Elan Sprout Buddy — reacts live to login interactions:
 * - Idle: gentle breathing & natural blink
 * - Email / Text focus: glossy eyes track typing progress left-to-right
 * - Password focus (hidden): paws smoothly cover eyes for privacy
 * - Password focus (revealed): one paw slides down for a cheeky peek
 * - Error: sympathetic head-shake
 * - Success: happy arc eyes + celebratory golden sparkles
 */
export const InteractiveLoginMascot: React.FC<InteractiveLoginMascotProps> = ({
  focusedField,
  textProgress = 0.5,
  showPassword = false,
  mood = 'neutral',
  compact = false,
}) => {
  const isTracking = focusedField === 'email' || focusedField === 'text';
  const isCovering = focusedField === 'password' && !showPassword && mood !== 'success';
  const isPeeking = focusedField === 'password' && showPassword && mood !== 'success';
  const isSuccess = mood === 'success';
  const isError = mood === 'error';

  // Map 0..1 typing length into smooth pupil offsets (-5..+5)
  const clampedProgress = Math.max(0, Math.min(1, textProgress));
  const eyeX = isTracking ? (clampedProgress - 0.5) * 9 : isPeeking ? 1.5 : 0;
  const eyeY = isTracking ? 2.5 : isPeeking ? 1.5 : 0;
  const headTilt = isTracking ? (clampedProgress - 0.5) * 9 : isPeeking ? -4 : 0;

  const statusText = isSuccess
    ? 'Verified! Opening your space...'
    : isError
    ? 'Oops — check your details'
    : isCovering
    ? 'Not peeking at your password!'
    : isPeeking
    ? 'Just a quick peek...'
    : isTracking
    ? 'Reading carefully...'
    : 'Ready when you are';

  return (
    <div className={`flex items-center gap-3.5 ${compact ? '' : 'mb-1'}`}>
      <motion.div
        animate={
          isError
            ? { x: [0, -7, 7, -5, 5, 0] }
            : isSuccess
            ? { y: [0, -6, 0], scale: [1, 1.06, 1] }
            : { y: [0, -2.5, 0] }
        }
        transition={
          isError
            ? { duration: 0.42 }
            : isSuccess
            ? { duration: 0.5 }
            : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
        }
        className="relative flex-shrink-0"
      >
        {/* Subtle Glowing Halo Behind Buddy */}
        <motion.div
          animate={{
            scale: isSuccess ? [1, 1.25, 1.1] : [1, 1.08, 1],
            opacity: isSuccess ? 0.55 : 0.35,
          }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className={`absolute inset-0 rounded-full blur-md pointer-events-none ${
            isSuccess
              ? 'bg-[#2E9E52]'
              : isError
              ? 'bg-[#F97316]'
              : 'bg-[#3B95F0]'
          }`}
        />

        {/* Celebratory Sparkle Bursts on Success */}
        <AnimatePresence>
          {isSuccess && (
            <>
              {[
                { x: -24, y: -22, delay: 0, color: '#F59E0B' },
                { x: 26, y: -20, delay: 0.08, color: '#2E9E52' },
                { x: -28, y: 12, delay: 0.14, color: '#3B95F0' },
                { x: 28, y: 14, delay: 0.1, color: '#F59E0B' },
              ].map((sp, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                  animate={{ opacity: [0, 1, 0], scale: [0, 1.2, 0.4], x: sp.x, y: sp.y }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.85, delay: sp.delay, ease: 'easeOut' }}
                  style={{ backgroundColor: sp.color }}
                  className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full pointer-events-none z-20"
                />
              ))}
            </>
          )}
        </AnimatePresence>

        {/* Interactive Nutri Elan Sprout Buddy SVG */}
        <motion.svg
          width={compact ? 62 : 70}
          height={compact ? 62 : 70}
          viewBox="0 0 96 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          animate={{ rotate: headTilt }}
          transition={{ type: 'spring', stiffness: 220, damping: 18 }}
          className="relative z-10 drop-shadow-[0_8px_16px_rgba(21,101,192,0.22)]"
          aria-hidden="true"
        >
          {/* Background Circular Badge */}
          <circle cx="48" cy="52" r="38" fill="#EBF5FE" stroke="#B9DCFA" strokeWidth="2.5" />

          {/* Sprouting Twin Nutri Elan Leaves on Top */}
          <motion.g
            animate={{ rotate: isSuccess ? [-8, 10, -4, 0] : isTracking ? [-3, 3, -3] : [-2, 2, -2] }}
            transition={{ duration: isSuccess ? 0.6 : 3.2, repeat: isSuccess ? 0 : Infinity, ease: 'easeInOut' }}
            style={{ originX: '48px', originY: '20px' }}
          >
            <path
              d="M48 21C45 12 37 8 32 10C33 16 39 21 48 21Z"
              fill="#2E9E52"
            />
            <path
              d="M48 21C51 11 59 7 65 9C63 16 57 21 48 21Z"
              fill="#1E7E3D"
            />
            <path d="M48 26V19" stroke="#1E7E3D" strokeWidth="2.6" strokeLinecap="round" />
          </motion.g>

          {/* Rounded Royal-Blue Millet Head */}
          <rect
            x="21"
            y="24"
            width="54"
            height="50"
            rx="24"
            fill="url(#buddyHeadGrad)"
          />

          {/* Soft Cream Inner Face */}
          <rect x="27" y="32" width="42" height="35" rx="17" fill="#FFFDF8" />

          {/* Rosy Cheeks */}
          <ellipse cx="34" cy="54" rx="4.2" ry="2.4" fill="#FDBA74" opacity="0.65" />
          <ellipse cx="62" cy="54" rx="4.2" ry="2.4" fill="#FDBA74" opacity="0.65" />

          {/* Eyes Layer */}
          {isSuccess ? (
            <g stroke="#0E2A47" strokeWidth="2.8" strokeLinecap="round" fill="none">
              <path d="M35 47C36.8 43.5 41.2 43.5 43 47" />
              <path d="M53 47C54.8 43.5 59.2 43.5 61 47" />
            </g>
          ) : (
            <g>
              {/* Left Eye Socket */}
              <circle cx="39" cy="46" r="5.5" fill="#EBF5FE" />
              {/* Right Eye Socket */}
              <circle cx="57" cy="46" r="5.5" fill="#EBF5FE" />

              {/* Left Pupil Tracking */}
              <motion.g
                animate={{ x: eyeX, y: eyeY }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              >
                <circle cx="39" cy="46" r="3.4" fill="#0E2A47" />
                <circle cx="40.3" cy="44.7" r="1.2" fill="#FFFFFF" />
              </motion.g>

              {/* Right Pupil Tracking */}
              <motion.g
                animate={{ x: eyeX, y: eyeY }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              >
                <circle cx="57" cy="46" r="3.4" fill="#0E2A47" />
                <circle cx="58.3" cy="44.7" r="1.2" fill="#FFFFFF" />
              </motion.g>
            </g>
          )}

          {/* Expressive Mouth */}
          {isError ? (
            <path
              d="M42.5 58.5C44.5 56 51.5 56 53.5 58.5"
              stroke="#C2410C"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          ) : isSuccess ? (
            <path
              d="M41 55C43 60.5 53 60.5 55 55"
              stroke="#1E6B47"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="#D1F2E0"
            />
          ) : (
            <path
              d={isPeeking ? 'M43 56.5C45.5 58.5 50.5 58.5 53 56.5' : 'M42 56C44.8 59.2 51.2 59.2 54 56'}
              stroke="#0E2A47"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          )}

          {/* Left Interactive Paw (Covers Left Eye on Password Focus!) */}
          <motion.g
            initial={false}
            animate={{
              y: isCovering || isPeeking ? -24 : 6,
              x: isCovering || isPeeking ? 8 : 0,
              rotate: isCovering || isPeeking ? 12 : 0,
            }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            style={{ originX: '30px', originY: '72px' }}
          >
            <rect
              x="22"
              y="60"
              width="19"
              height="15"
              rx="7.5"
              fill="#1565C0"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <circle cx="28" cy="67.5" r="1.8" fill="#A8D4FC" />
            <circle cx="32.5" cy="66" r="1.8" fill="#A8D4FC" />
            <circle cx="36" cy="68" r="1.6" fill="#A8D4FC" />
          </motion.g>

          {/* Right Interactive Paw (Covers Right Eye, Slides Slightly Down When Peeking!) */}
          <motion.g
            initial={false}
            animate={{
              y: isCovering ? -24 : isPeeking ? -8 : 6,
              x: isCovering ? -8 : isPeeking ? -2 : 0,
              rotate: isCovering ? -12 : isPeeking ? -6 : 0,
            }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            style={{ originX: '66px', originY: '72px' }}
          >
            <rect
              x="55"
              y="60"
              width="19"
              height="15"
              rx="7.5"
              fill="#1565C0"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <circle cx="60" cy="68" r="1.6" fill="#A8D4FC" />
            <circle cx="63.5" cy="66" r="1.8" fill="#A8D4FC" />
            <circle cx="68" cy="67.5" r="1.8" fill="#A8D4FC" />
          </motion.g>

          <defs>
            <linearGradient
              id="buddyHeadGrad"
              x1="21"
              y1="24"
              x2="75"
              y2="74"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#1E7BE0" />
              <stop offset="1" stopColor="#0E3F8A" />
            </linearGradient>
          </defs>
        </motion.svg>
      </motion.div>

      {/* Live Speech-Bubble Whisper Reflecting Current Interaction */}
      <AnimatePresence mode="wait">
        <motion.div
          key={statusText}
          initial={{ opacity: 0, x: -6, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 6, scale: 0.96 }}
          transition={{ duration: 0.18 }}
          className={`px-3.5 py-2 rounded-2xl rounded-bl-sm border text-xs font-bold shadow-sm ${
            isSuccess
              ? 'bg-[#ECF9F2] border-[#BBE5CE] text-[#1E6B47]'
              : isError
              ? 'bg-[#FFF5F5] border-[#FECACA] text-[#B42318]'
              : isCovering
              ? 'bg-[#F5F3FF] border-[#DDD6FE] text-[#6D28D9]'
              : 'bg-[#F4FAFF] border-[#CBE4FC] text-[#1565C0]'
          }`}
        >
          {statusText}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
