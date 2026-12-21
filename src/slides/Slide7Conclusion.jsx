import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  Film,
  MessageCircleQuestion,
  Play,
  RotateCcw,
  Sparkles,
  Tv,
  Volume2,
  VolumeX,
} from 'lucide-react';
import DancingHamster from '../components/DancingHamster';

const TAKEAWAYS = [
  'Écrit interne officiel, sans formules de politesse épistolaires.',
  'Structure en 5 zones : En-tête, Date/Titre, Objet, Corps, Signature.',
  'Ton adapté au flux : Impératif (Service), Neutre (Info), Analytique (Synthèse).',
  'Clarté, concision (CQQCOQP) et pyramide inversée.',
];

const FESTIVE_SPARKS = [
  { top: '8%', left: '6%', color: 'bg-blue-400', delay: 0, size: 'h-2 w-2' },
  { top: '16%', left: '46%', color: 'bg-emerald-400', delay: 0.4, size: 'h-2.5 w-2.5' },
  { top: '10%', right: '8%', color: 'bg-amber-400', delay: 0.8, size: 'h-2 w-2' },
  { bottom: '14%', left: '10%', color: 'bg-amber-300', delay: 0.6, size: 'h-2 w-2' },
  { bottom: '10%', right: '14%', color: 'bg-blue-400', delay: 1.0, size: 'h-2.5 w-2.5' },
  { top: '52%', left: '2%', color: 'bg-emerald-300', delay: 0.2, size: 'h-1.5 w-1.5' },
];

export default function Slide7Conclusion({ onOpenBilan, onRestart }) {
  const [mediaMode, setMediaMode] = useState('video'); // 'video' | 'animation'
  const [isMuted, setIsMuted] = useState(false);
  const [needsManualPlay, setNeedsManualPlay] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (mediaMode !== 'video') return;
    const video = videoRef.current;
    if (!video) return;

    video.muted = isMuted;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Fallback to muted autoplay if browser policy blocks unmuted playback
        video.muted = true;
        setIsMuted(true);
        video.play().catch(() => {
          setNeedsManualPlay(true);
        });
      });
    }
  }, [mediaMode, isMuted]);

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const handleManualPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    setNeedsManualPlay(false);
    video.play().catch(() => {});
  };

  return (
    <div className="relative mx-auto flex h-full w-full max-w-7xl flex-col justify-center px-6 sm:px-10 py-5">
      {/* Subtle festive floating particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {FESTIVE_SPARKS.map((spark, idx) => (
          <motion.span
            key={idx}
            style={{
              top: spark.top,
              left: spark.left,
              right: spark.right,
              bottom: spark.bottom,
            }}
            className={`absolute rounded-full opacity-60 blur-[0.5px] ${spark.color} ${spark.size}`}
            animate={{
              y: [0, -14, 0],
              scale: [1, 1.4, 1],
              opacity: [0.3, 0.85, 0.3],
            }}
            transition={{
              duration: 3.2,
              delay: spark.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
        {/* Left: Conclusion & Thank You */}
        <motion.div
          className="lg:col-span-6 space-y-4"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span>Module 109 • La Note Professionnelle • OFPPT</span>
          </div>

          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white leading-[1.15]">
            C&apos;est la fin de notre présentation —{' '}
            <span className="bg-gradient-to-r from-blue-400 via-emerald-400 to-amber-300 bg-clip-text text-transparent">
              Merci pour votre attention !
            </span>
          </h2>

          {/* Concise Recap Card */}
          <div className="rounded-2xl border border-slate-800/90 bg-slate-900/75 p-4 sm:p-5 space-y-2.5 shadow-xl">
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400">
              L&apos;essentiel à retenir
            </h3>
            <ul className="space-y-2">
              {TAKEAWAYS.map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07 }}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                  <span>{point}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Q&A Invitation */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-3 rounded-2xl border border-amber-500/35 bg-amber-500/10 px-4 py-3"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300">
              <MessageCircleQuestion className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-sm sm:text-base font-bold text-amber-200">
                Avez-vous des questions ?
              </p>
              <p className="text-xs text-amber-100/75">
                La parole est à vous pour échanger sur le thème ou les cas pratiques.
              </p>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={onOpenBilan}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-blue-600 px-5 py-3 text-sm font-bold text-white shadow-xl shadow-emerald-950/50 transition hover:brightness-110"
            >
              <Award className="h-4 w-4" />
              <span>Récapitulatif de fin d&apos;exposé (20 pts)</span>
            </motion.button>

            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              <RotateCcw className="h-4 w-4 text-blue-400" />
              <span>Revenir au début</span>
            </button>
          </div>
        </motion.div>

        {/* Right / Centerpiece: Local Hamster Dance Video & Animation Stage */}
        <motion.div
          className="lg:col-span-6 relative"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.1 }}
        >
          {/* Subtle animated ambient glow behind the frame */}
          <motion.div
            className="pointer-events-none absolute -inset-2 rounded-[2rem] bg-gradient-to-r from-blue-500/25 via-emerald-500/25 to-amber-500/25 blur-2xl"
            animate={{ opacity: [0.45, 0.78, 0.45] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          />

          <div className="relative rounded-3xl border border-slate-700/80 bg-slate-900/85 p-4 sm:p-5 shadow-2xl backdrop-blur-xl space-y-3.5">
            {/* Frame Top Bar + Mode Switch */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                  AI Hamster Dance for Presentation
                </span>
              </div>

              <div className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/80 p-1">
                <button
                  type="button"
                  onClick={() => setMediaMode('video')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    mediaMode === 'video'
                      ? 'bg-blue-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Tv className="h-3.5 w-3.5" />
                  <span>Vidéo</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMediaMode('animation')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    mediaMode === 'animation'
                      ? 'bg-emerald-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Film className="h-3.5 w-3.5" />
                  <span>Animation SVG</span>
                </button>
              </div>
            </div>

            {/* Framed Content */}
            {mediaMode === 'video' ? (
              <div className="space-y-2.5">
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-700/80 bg-black shadow-inner">
                  <video
                    ref={videoRef}
                    src="/hamster-dance.mp4"
                    className="h-full w-full object-contain"
                    autoPlay
                    loop
                    playsInline
                    controls
                    muted={isMuted}
                    onPlay={() => setNeedsManualPlay(false)}
                  />

                  {needsManualPlay && (
                    <button
                      type="button"
                      onClick={handleManualPlay}
                      className="absolute inset-0 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs transition hover:bg-slate-950/45"
                    >
                      <span className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-xl">
                        <Play className="h-5 w-5 fill-white" />
                        <span>Lancer la vidéo</span>
                      </span>
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                  <span>Lecture locale intégrée (sans connexion requise)</span>
                  <button
                    type="button"
                    onClick={toggleMute}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-950/70 px-2.5 py-1 font-semibold text-slate-200 transition hover:border-blue-500/50 hover:text-white"
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5 text-amber-400" />
                        <span>Activer le son</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Son activé</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-950/75 py-4 px-3">
                <DancingHamster />
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
