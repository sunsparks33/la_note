import { motion } from 'framer-motion';
import { ArrowRight, BookMarked, CheckCircle2, FileText, Layers, Sparkles } from 'lucide-react';

const PLAN_ITEMS = [
  { num: '01', title: 'Définition & Rôle', pts: '4 pts', color: 'border-blue-500/30 bg-blue-500/10 text-blue-300' },
  { num: '02', title: 'Structure Interactive', pts: 'Anatomie', color: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300' },
  { num: '03', title: 'Types de Notes', pts: '6 pts', color: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300' },
  { num: '04', title: 'Règles d’or & Fond', pts: '6 pts', color: 'border-amber-500/30 bg-amber-500/10 text-amber-300' },
  { num: '05', title: 'Cas Pratiques', pts: '4 pts', color: 'border-blue-500/30 bg-blue-500/10 text-blue-300' },
  { num: '06', title: 'Bilan & Finale', pts: '20 / 20', color: 'border-amber-500/30 bg-amber-500/10 text-amber-300' },
];

export default function Slide1Cover({ onNext, onGoTo }) {
  return (
    <div className="mx-auto flex h-full w-full max-w-7xl flex-col justify-center px-6 sm:px-10 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Hero */}
        <motion.div
          className="lg:col-span-7 space-y-6"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs sm:text-sm font-semibold text-blue-300">
            <BookMarked className="h-4 w-4 text-blue-400" />
            <span>OFPPT • Module 109 : Les Écrits Professionnels</span>
          </div>

          <div className="space-y-3">
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              Maîtriser{' '}
              <span className="bg-gradient-to-r from-blue-400 via-emerald-400 to-amber-300 bg-clip-text text-transparent">
                La Note
              </span>{' '}
              Professionnelle
            </h1>
            <p className="max-w-2xl text-base sm:text-xl text-slate-300 leading-relaxed">
              L’écrit de référence de la communication interne : informer avec clarté,
              ordonner avec précision et synthétiser pour décider.
            </p>
          </div>

          {/* Quick badges */}
          <div className="flex flex-wrap gap-3 text-xs sm:text-sm text-slate-300">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/80 px-3.5 py-2">
              <FileText className="h-4 w-4 text-emerald-400" />
              Anatomie & Modèles
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/80 px-3.5 py-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400" />
              Audits de Rédaction
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/80 px-3.5 py-2">
              <Layers className="h-4 w-4 text-blue-400" />
              Cas Pratiques OFPPT
            </span>
          </div>

          {/* CTA */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={onNext}
              className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-blue-600 to-emerald-600 px-6 py-3.5 text-base font-bold text-white shadow-xl shadow-blue-950/50 transition hover:brightness-110"
            >
              <span>Commencer la présentation</span>
              <ArrowRight className="h-5 w-5" />
            </motion.button>

            <span className="text-xs sm:text-sm text-slate-400">
              Appuyez sur <kbd className="rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono-code text-slate-200">Espace</kbd> ou <kbd className="rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono-code text-slate-200">→</kbd>
            </span>
          </div>
        </motion.div>

        {/* Right Interactive Plan Card */}
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="rounded-3xl border border-slate-800/90 bg-slate-900/75 p-5 sm:p-6 shadow-2xl backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-400" />
                <h2 className="font-display text-base sm:text-lg font-bold text-white">
                  Sommaire & Barème
                </h2>
              </div>
              <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                20 points
              </span>
            </div>

            <div className="space-y-2.5">
              {PLAN_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.num}
                  type="button"
                  whileHover={{ x: 4 }}
                  onClick={() => onGoTo(idx + 1)}
                  className="w-full flex items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-950/60 px-4 py-2.5 text-left transition hover:border-blue-500/40 hover:bg-slate-800/70"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono-code text-xs font-bold text-slate-500">{item.num}</span>
                    <span className="text-sm font-semibold text-slate-100">{item.title}</span>
                  </div>
                  <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${item.color}`}>
                    {item.pts}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
