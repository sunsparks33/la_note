import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function NavigationControls({
  currentIndex,
  totalSlides,
  slidesMeta,
  onPrev,
  onNext,
  onGoTo,
  isFullscreen,
  onToggleFullscreen,
}) {
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalSlides - 1;

  return (
    <footer className="relative z-30 shrink-0 border-t border-slate-800/70 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-8 py-2.5">
        {/* Left: Keyboard hints */}
        <div className="hidden lg:flex items-center gap-3 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono-code text-[11px] text-slate-300">
              ←
            </kbd>
            <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono-code text-[11px] text-slate-300">
              →
            </kbd>
            <span>ou</span>
            <kbd className="rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono-code text-[11px] text-slate-300">
              Espace
            </kbd>
            <span className="text-slate-500">pour naviguer</span>
          </span>
        </div>

        {/* Center: Slide step pills */}
        <div className="flex items-center gap-1.5 sm:gap-2 mx-auto lg:mx-0">
          {slidesMeta.map((slide, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => onGoTo(idx)}
                title={`${idx + 1}. ${slide.shortTitle}`}
                aria-label={`Aller à la diapositive ${idx + 1} : ${slide.shortTitle}`}
                className="group relative flex items-center justify-center py-1 px-0.5 focus:outline-none"
              >
                <motion.span
                  layout
                  className={`block h-2 rounded-full transition-colors ${
                    active
                      ? 'w-8 bg-gradient-to-r from-blue-400 to-emerald-400 shadow-[0_0_12px_rgba(59,130,246,0.55)]'
                      : 'w-2.5 bg-slate-700 group-hover:bg-slate-500'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Right: Prev / Counter / Next / Fullscreen */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrev}
            disabled={isFirst}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/90 px-3 py-1.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Précédent</span>
          </button>

          <span className="min-w-[3.75rem] text-center font-mono-code text-xs font-semibold text-slate-300">
            {String(currentIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </span>

          <button
            type="button"
            onClick={onNext}
            disabled={isLast}
            className="inline-flex items-center gap-1.5 rounded-xl border border-blue-500/40 bg-blue-600/90 px-3.5 py-1.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <span className="hidden sm:inline">{isLast ? 'Fin' : 'Suivant'}</span>
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            title={isFullscreen ? 'Quitter le plein écran (F)' : 'Mode projecteur plein écran (F)'}
            aria-label="Basculer en plein écran"
            className="hidden sm:inline-flex items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/90 p-2 text-slate-300 transition hover:border-slate-500 hover:text-white"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </footer>
  );
}
