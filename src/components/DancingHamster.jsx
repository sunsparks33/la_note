import { useState } from 'react';
import { motion } from 'framer-motion';
import { Music, Sparkles, Zap } from 'lucide-react';

export default function DancingHamster() {
  const [discoMode, setDiscoMode] = useState(true);
  const [fastTempo, setFastTempo] = useState(false);

  const beatDuration = fastTempo ? 0.34 : 0.56;

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      {/* Disco / Spotlight Glow */}
      <motion.div
        className="pointer-events-none absolute -inset-6 rounded-full blur-3xl"
        animate={
          discoMode
            ? {
                background: [
                  'radial-gradient(circle, rgba(59,130,246,0.35) 0%, rgba(16,185,129,0.12) 55%, transparent 75%)',
                  'radial-gradient(circle, rgba(16,185,129,0.35) 0%, rgba(245,158,11,0.15) 55%, transparent 75%)',
                  'radial-gradient(circle, rgba(245,158,11,0.32) 0%, rgba(59,130,246,0.15) 55%, transparent 75%)',
                ],
                scale: [1, 1.08, 1],
              }
            : {
                background:
                  'radial-gradient(circle, rgba(59,130,246,0.22) 0%, transparent 70%)',
                scale: 1,
              }
        }
        transition={{ duration: beatDuration * 3, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Floating Musical Notes */}
      <div className="pointer-events-none relative h-10 w-64">
        {[
          { left: '12%', delay: 0, color: 'text-blue-400', symbol: '♪' },
          { left: '48%', delay: 0.4, color: 'text-emerald-400', symbol: '♫' },
          { left: '80%', delay: 0.8, color: 'text-amber-400', symbol: '♬' },
        ].map((note, idx) => (
          <motion.span
            key={idx}
            style={{ left: note.left }}
            className={`absolute bottom-0 text-2xl font-bold ${note.color}`}
            animate={{
              y: [0, -34, -44],
              x: [0, idx % 2 === 0 ? -10 : 10, 0],
              opacity: [0, 1, 0],
              rotate: [-12, 14, -8],
            }}
            transition={{
              duration: beatDuration * 2.8,
              delay: note.delay,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          >
            {note.symbol}
          </motion.span>
        ))}
      </div>

      {/* Stage / Dance Pad */}
      <div className="relative flex flex-col items-center">
        {/* Dancing Hamster SVG Character */}
        <motion.div
          animate={{
            y: [0, -18, 0, -14, 0],
            rotate: [-5, 5, -5],
            scaleY: [1, 0.96, 1.04, 0.97, 1],
            scaleX: [1, 1.04, 0.96, 1.03, 1],
          }}
          transition={{
            duration: beatDuration * 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative z-10 cursor-pointer"
          onClick={() => setFastTempo((prev) => !prev)}
          title="Cliquez sur le hamster pour changer le rythme !"
        >
          <svg
            width="230"
            height="220"
            viewBox="0 0 240 230"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)]"
          >
            <defs>
              <linearGradient id="furGrad" x1="120" y1="28" x2="120" y2="205" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="55%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
              <linearGradient id="bellyGrad" x1="120" y1="95" x2="120" y2="195" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FEF3C7" />
                <stop offset="100%" stopColor="#FDE68A" />
              </linearGradient>
              <linearGradient id="sunglassGrad" x1="65" y1="80" x2="175" y2="105" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1E293B" />
                <stop offset="50%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
            </defs>

            {/* Left Ear */}
            <motion.g
              style={{ originX: '72px', originY: '56px' }}
              animate={{ rotate: [-10, 12, -10] }}
              transition={{ duration: beatDuration, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ellipse cx="68" cy="46" rx="22" ry="24" fill="#D97706" />
              <ellipse cx="68" cy="48" rx="13" ry="15" fill="#FDA4AF" />
            </motion.g>

            {/* Right Ear */}
            <motion.g
              style={{ originX: '168px', originY: '56px' }}
              animate={{ rotate: [10, -12, 10] }}
              transition={{ duration: beatDuration, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ellipse cx="172" cy="46" rx="22" ry="24" fill="#D97706" />
              <ellipse cx="172" cy="48" rx="13" ry="15" fill="#FDA4AF" />
            </motion.g>

            {/* Left Dancing Arm */}
            <motion.g
              style={{ originX: '54px', originY: '132px' }}
              animate={{ rotate: [-38, 28, -38] }}
              transition={{ duration: beatDuration, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect x="20" y="118" width="42" height="22" rx="11" fill="#F59E0B" />
              <circle cx="24" cy="129" r="11" fill="#FDE68A" />
            </motion.g>

            {/* Right Dancing Arm */}
            <motion.g
              style={{ originX: '186px', originY: '132px' }}
              animate={{ rotate: [38, -28, 38] }}
              transition={{ duration: beatDuration, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect x="178" y="118" width="42" height="22" rx="11" fill="#F59E0B" />
              <circle cx="216" cy="129" r="11" fill="#FDE68A" />
            </motion.g>

            {/* Chubby Body */}
            <ellipse cx="120" cy="124" rx="76" ry="78" fill="url(#furGrad)" />

            {/* White-Cream Belly & Face Patch */}
            <ellipse cx="120" cy="148" rx="52" ry="50" fill="url(#bellyGrad)" />
            <ellipse cx="120" cy="108" rx="58" ry="42" fill="#FEF3C7" opacity="0.35" />

            {/* Rosy Dancing Cheeks */}
            <motion.circle
              cx="70"
              cy="115"
              r="13"
              fill="#FB7185"
              animate={{ scale: [1, 1.16, 1], opacity: [0.65, 0.9, 0.65] }}
              transition={{ duration: beatDuration, repeat: Infinity }}
            />
            <motion.circle
              cx="170"
              cy="115"
              r="13"
              fill="#FB7185"
              animate={{ scale: [1, 1.16, 1], opacity: [0.65, 0.9, 0.65] }}
              transition={{ duration: beatDuration, repeat: Infinity }}
            />

            {/* Forehead stripes */}
            <path d="M112 48 C115 58, 115 62, 112 68" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
            <path d="M120 45 C120 56, 120 63, 120 71" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
            <path d="M128 48 C125 58, 125 62, 128 68" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />

            {/* Eyes OR Cool Disco Sunglasses */}
            {discoMode ? (
              <motion.g
                animate={{ y: [-1, 2, -1] }}
                transition={{ duration: beatDuration, repeat: Infinity }}
              >
                <rect x="69" y="79" width="44" height="24" rx="7" fill="url(#sunglassGrad)" stroke="#93C5FD" strokeWidth="2.5" />
                <rect x="127" y="79" width="44" height="24" rx="7" fill="url(#sunglassGrad)" stroke="#93C5FD" strokeWidth="2.5" />
                <line x1="113" y1="88" x2="127" y2="88" stroke="#93C5FD" strokeWidth="3" />
                <line x1="76" y1="85" x2="88" y2="97" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
                <line x1="134" y1="85" x2="146" y2="97" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
              </motion.g>
            ) : (
              <g>
                <circle cx="91" cy="91" r="10.5" fill="#0F172A" />
                <circle cx="88" cy="87" r="3.5" fill="#FFFFFF" />
                <circle cx="149" cy="91" r="10.5" fill="#0F172A" />
                <circle cx="146" cy="87" r="3.5" fill="#FFFFFF" />
              </g>
            )}

            {/* Cute Pink Nose */}
            <ellipse cx="120" cy="107" rx="7" ry="5" fill="#F43F5E" />

            {/* Happy Singing Mouth */}
            <motion.path
              d="M107 116 Q120 130 133 116"
              stroke="#78350F"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="#F43F5E"
              animate={{ scaleY: [0.85, 1.25, 0.85] }}
              transition={{ duration: beatDuration, repeat: Infinity }}
            />

            {/* Whiskers */}
            <line x1="48" y1="104" x2="72" y2="108" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
            <line x1="46" y1="114" x2="71" y2="114" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
            <line x1="192" y1="104" x2="168" y2="108" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
            <line x1="194" y1="114" x2="169" y2="114" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />

            {/* Tiny Holding Note Badge on Belly */}
            <rect x="97" y="138" width="46" height="32" rx="6" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="2" />
            <line x1="105" y1="147" x2="135" y2="147" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="105" y1="155" x2="131" y2="155" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="105" y1="162" x2="124" y2="162" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />

            {/* Left Foot */}
            <motion.ellipse
              cx="88"
              cy="198"
              rx="20"
              ry="11"
              fill="#FDE68A"
              stroke="#D97706"
              strokeWidth="2"
              animate={{ y: [0, -7, 0], rotate: [-8, 6, -8] }}
              transition={{ duration: beatDuration, repeat: Infinity }}
            />

            {/* Right Foot */}
            <motion.ellipse
              cx="152"
              cy="198"
              rx="20"
              ry="11"
              fill="#FDE68A"
              stroke="#D97706"
              strokeWidth="2"
              animate={{ y: [-7, 0, -7], rotate: [8, -6, 8] }}
              transition={{ duration: beatDuration, repeat: Infinity }}
            />
          </svg>
        </motion.div>

        {/* Animated Floor Shadow / Disco Pad */}
        <motion.div
          className="h-4 w-44 rounded-full bg-gradient-to-r from-blue-500/40 via-emerald-400/50 to-amber-500/40 blur-sm"
          animate={{
            scaleX: [1, 0.82, 1],
            opacity: [0.6, 0.9, 0.6],
          }}
          transition={{ duration: beatDuration, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Equalizer Bars */}
        <div className="mt-3 flex items-end gap-1.5 h-6">
          {[0.4, 0.9, 0.6, 1, 0.5, 0.85, 0.45].map((h, i) => (
            <motion.span
              key={i}
              className={`w-2 rounded-full ${
                i % 3 === 0 ? 'bg-blue-400' : i % 3 === 1 ? 'bg-emerald-400' : 'bg-amber-400'
              }`}
              animate={{ height: [`${h * 10}px`, `${h * 24}px`, `${h * 8}px`] }}
              transition={{
                duration: beatDuration * 0.9,
                delay: i * 0.08,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        {/* Interactive Dance Controls */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setDiscoMode((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              discoMode
                ? 'border-blue-400/50 bg-blue-500/20 text-blue-200'
                : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            {discoMode ? 'Mode Disco : ON' : 'Mode Classique'}
          </button>

          <button
            type="button"
            onClick={() => setFastTempo((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              fastTempo
                ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
            }`}
          >
            {fastTempo ? <Zap className="h-3.5 w-3.5 text-emerald-400" /> : <Music className="h-3.5 w-3.5 text-blue-400" />}
            {fastTempo ? 'Tempo Turbo ×2' : 'Tempo Normal'}
          </button>
        </div>
      </div>
    </div>
  );
}
