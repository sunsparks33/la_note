import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowLeftRight, ArrowUp, ArrowUpRight, FileSpreadsheet, Layers } from 'lucide-react';
import Modal from '../components/Modal';
import { NOTE_TYPES } from '../data/presentationData';

const FLOW_BADGE = {
  blue: 'border-blue-500/40 bg-blue-500/15 text-blue-300',
  emerald: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300',
  amber: 'border-amber-500/40 bg-amber-500/15 text-amber-300',
};

const BORDER_GLOW = {
  blue: 'border-blue-500/30 hover:border-blue-400/75',
  emerald: 'border-emerald-500/30 hover:border-emerald-400/75',
  amber: 'border-amber-500/30 hover:border-amber-400/75',
};

export default function Slide4Types() {
  const [selectedType, setSelectedType] = useState(null);
  const [showMatrix, setShowMatrix] = useState(false);

  return (
    <div className="mx-auto flex h-full w-full max-w-7xl flex-col justify-center px-6 sm:px-10 py-5 gap-5">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300 mb-2">
            Section 2 • 6 points
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Types de Notes & Caractéristiques
          </h2>
          <p className="mt-1 text-sm sm:text-base text-slate-300">
            Chaque note obéit à un flux hiérarchique précis et adopte un ton adapté à son objectif.
          </p>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowMatrix(true)}
          className="inline-flex items-center gap-2 self-start lg:self-auto rounded-xl border border-amber-500/40 bg-amber-500/15 px-4 py-2.5 text-sm font-semibold text-amber-200 transition hover:bg-amber-500/25"
        >
          <FileSpreadsheet className="h-4 w-4 text-amber-400" />
          <span>Tableau comparatif des 4 types</span>
        </motion.button>
      </div>

      {/* Flow Legend */}
      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5">
          <ArrowDown className="h-3.5 w-3.5 text-blue-400" />
          <span><strong className="text-white">Descendant :</strong> Direction → Équipes</span>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5">
          <ArrowUp className="h-3.5 w-3.5 text-amber-400" />
          <span><strong className="text-white">Ascendant :</strong> Collaborateur → Direction</span>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5">
          <ArrowLeftRight className="h-3.5 w-3.5 text-emerald-400" />
          <span><strong className="text-white">Transversal :</strong> Inter-services</span>
        </span>
      </div>

      {/* 4 Note Types Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {NOTE_TYPES.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.07 }}
            whileHover={{ y: -4, scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => setSelectedType(item)}
            className={`group flex flex-col justify-between rounded-2xl border bg-slate-900/75 p-5 text-left shadow-lg transition ${
              BORDER_GLOW[item.flowTone]
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 border border-slate-700">
                    <Layers className="h-4 w-4 text-emerald-400" />
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-emerald-200 transition">
                    {item.title}
                  </h3>
                </div>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                    FLOW_BADGE[item.flowTone]
                  }`}
                >
                  {item.flow}
                </span>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">{item.objective}</p>

              <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                <div className="rounded-lg bg-slate-950/60 border border-slate-800/80 px-3 py-2">
                  <span className="block text-slate-400">Tonalité</span>
                  <span className="font-semibold text-slate-100">{item.tone}</span>
                </div>
                <div className="rounded-lg bg-slate-950/60 border border-slate-800/80 px-3 py-2">
                  <span className="block text-slate-400">Public cible</span>
                  <span className="font-semibold text-slate-100 line-clamp-1">{item.target}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-xs font-semibold text-emerald-400">
              <span>Formules types & exemple réel</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </motion.button>
        ))}
      </div>

      {/* Type Detail Modal */}
      <Modal
        isOpen={Boolean(selectedType)}
        onClose={() => setSelectedType(null)}
        badge={selectedType ? `Typologie • ${selectedType.flow}` : ''}
        title={selectedType?.title || ''}
        subtitle={selectedType?.objective || ''}
        accent={selectedType?.flowTone || 'emerald'}
      >
        {selectedType && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Ton attendu</span>
                <p className="mt-1 text-sm font-semibold text-white">{selectedType.tone}</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Structure logique</span>
                <p className="mt-1 text-sm font-semibold text-emerald-300">{selectedType.structureTip}</p>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400">
                Formules professionnelles prêtes à l’emploi
              </h4>
              <ul className="space-y-2">
                {selectedType.formulas.map((f, i) => (
                  <li
                    key={i}
                    className="rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-2.5 text-sm italic text-slate-200"
                  >
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                Extrait authentique
              </span>
              <p className="mt-1 text-sm text-slate-100 leading-relaxed">{selectedType.exampleExcerpt}</p>
            </div>

            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs sm:text-sm text-amber-100">
              <span className="font-bold text-amber-300">Critère d’audit : </span>
              {selectedType.auditCriteria}
            </div>
          </div>
        )}
      </Modal>

      {/* Comparative Matrix Modal */}
      <Modal
        isOpen={showMatrix}
        onClose={() => setShowMatrix(false)}
        badge="Synthèse Typologique"
        title="Tableau Comparatif des 4 Notes"
        subtitle="Vue d’ensemble pour éviter toute confusion le jour de l’examen."
        accent="amber"
        maxWidth="max-w-5xl"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
                <th className="py-3 pr-3">Type</th>
                <th className="py-3 px-3">Flux</th>
                <th className="py-3 px-3">Ton</th>
                <th className="py-3 px-3">Objectif principal</th>
                <th className="py-3 pl-3">Point de vigilance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {NOTE_TYPES.map((t) => (
                <tr key={t.id} className="hover:bg-slate-800/30">
                  <td className="py-3.5 pr-3 font-bold text-white whitespace-nowrap">{t.title}</td>
                  <td className="py-3.5 px-3 text-blue-300 whitespace-nowrap">{t.flow}</td>
                  <td className="py-3.5 px-3 text-emerald-300">{t.tone}</td>
                  <td className="py-3.5 px-3 text-slate-300">{t.objective}</td>
                  <td className="py-3.5 pl-3 text-amber-200">{t.auditCriteria}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Modal>
    </div>
  );
}
