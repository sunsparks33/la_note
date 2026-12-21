import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Modal from './Modal';

const ACCENT_RING = {
  blue: 'border-blue-500/30 hover:border-blue-400/60',
  emerald: 'border-emerald-500/30 hover:border-emerald-400/60',
  amber: 'border-amber-500/30 hover:border-amber-400/60',
};

export default function OverviewModal({ isOpen, onClose, slidesMeta, currentIndex, onSelectSlide }) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      badge="Navigation rapide"
      title="Plan de l’exposé — La Note (Module 109)"
      subtitle="Cliquez sur une diapositive pour y accéder directement."
      accent="blue"
      maxWidth="max-w-4xl"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {slidesMeta.map((slide, idx) => {
          const isCurrent = idx === currentIndex;
          return (
            <motion.button
              key={slide.id}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                onSelectSlide(idx);
                onClose();
              }}
              className={`group text-left rounded-xl border p-4 transition ${
                isCurrent
                  ? 'border-blue-400 bg-blue-500/15 shadow-lg shadow-blue-950/40'
                  : `bg-slate-800/50 ${ACCENT_RING[slide.accent] || ACCENT_RING.blue}`
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono-code text-xs font-semibold text-slate-400">
                  SLIDE {String(idx + 1).padStart(2, '0')}
                </span>
                {slide.points && (
                  <span className="rounded-full bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
                    {slide.points}
                  </span>
                )}
              </div>
              <h4 className="font-display text-base font-bold text-white group-hover:text-blue-200 transition">
                {slide.shortTitle}
              </h4>
              <p className="mt-1 text-xs text-slate-400 line-clamp-2">{slide.subtitle}</p>
              <div className="mt-3 flex items-center gap-1 text-xs font-medium text-blue-400 opacity-80 group-hover:opacity-100">
                <span>{isCurrent ? 'Diapositive active' : 'Ouvrir'}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </motion.button>
          );
        })}
      </div>
    </Modal>
  );
}
