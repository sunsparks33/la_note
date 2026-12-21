import { motion } from 'framer-motion';
import { BookOpen, LayoutGrid, Award } from 'lucide-react';

const ACCENT_BAR = {
  blue: 'from-blue-500 via-sky-400 to-emerald-400',
  emerald: 'from-emerald-500 via-teal-400 to-blue-400',
  amber: 'from-amber-500 via-orange-400 to-emerald-400',
};

export default function ProgressBar({
  currentIndex,
  totalSlides,
  currentSlideMeta,
  onOpenOverview,
  onOpenBilan,
}) {
  const progress = ((currentIndex + 1) / totalSlides) * 100;
  const barGradient = ACCENT_BAR[currentSlideMeta?.accent] || ACCENT_BAR.blue;

  return (
    <header className="relative z-30 shrink-0 border-b border-slate-800/70 bg-slate-950/75 backdrop-blur-md">
      {/* Animated top progress bar */}
      <div className="h-1.5 w-full bg-slate-900 overflow-hidden">
        <motion.div
          className={`h-full bg-gradient-to-r ${barGradient}`}
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ type: 'spring', stiffness: 220, damping: 28 }}
        />
      </div>

      {/* Header bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-8 py-2.5">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/15 text-blue-400">
            <BookOpen className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <span className="text-blue-400">OFPPT • Module 109</span>
              <span className="hidden sm:inline text-slate-600">•</span>
              <span className="hidden sm:inline truncate text-slate-300">Les Écrits Professionnels : La Note</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {currentSlideMeta?.points && (
            <span className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
              <Award className="h-3.5 w-3.5" />
              {currentSlideMeta.points}
            </span>
          )}

          <button
            type="button"
            onClick={onOpenOverview}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-blue-500/50 hover:bg-slate-800 hover:text-white"
          >
            <LayoutGrid className="h-3.5 w-3.5 text-blue-400" />
            <span>Plan ({currentIndex + 1}/{totalSlides})</span>
          </button>

          <button
            type="button"
            onClick={onOpenBilan}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20 hover:text-emerald-200"
          >
            Bilan 20 pts
          </button>
        </div>
      </div>
    </header>
  );
}
