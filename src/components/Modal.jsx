import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

const ACCENT_MAP = {
  blue: {
    badge: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
    glow: 'from-blue-500/20 via-transparent to-transparent',
    border: 'border-blue-500/30',
  },
  emerald: {
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    glow: 'from-emerald-500/20 via-transparent to-transparent',
    border: 'border-emerald-500/30',
  },
  amber: {
    badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    glow: 'from-amber-500/20 via-transparent to-transparent',
    border: 'border-amber-500/30',
  },
};

export default function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  badge,
  accent = 'blue',
  maxWidth = 'max-w-3xl',
  children,
}) {
  const styles = ACCENT_MAP[accent] || ACCENT_MAP.blue;

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Dialog */}
          <motion.div
            role="dialog"
            aria-modal="true"
            className={`relative w-full ${maxWidth} max-h-[88vh] flex flex-col overflow-hidden rounded-2xl border ${styles.border} bg-slate-900/95 shadow-2xl shadow-black/70`}
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          >
            {/* Subtle top accent gradient */}
            <div className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${styles.glow}`} />

            {/* Header */}
            <div className="relative flex items-start justify-between gap-4 border-b border-slate-800/80 px-6 py-5">
              <div className="space-y-1.5">
                {badge && (
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide ${styles.badge}`}
                  >
                    {badge}
                  </span>
                )}
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
                  {title}
                </h3>
                {subtitle && <p className="text-sm text-slate-400">{subtitle}</p>}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer la fenêtre"
                className="shrink-0 rounded-xl border border-slate-700/70 bg-slate-800/70 p-2 text-slate-300 transition hover:border-slate-500 hover:bg-slate-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/60"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="relative overflow-y-auto px-6 py-5 text-slate-200">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
