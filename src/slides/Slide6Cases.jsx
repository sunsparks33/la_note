import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, CheckSquare, FileCheck, Square } from 'lucide-react';
import Modal from '../components/Modal';
import { CASE_STUDIES } from '../data/presentationData';

const TAB_ACTIVE = {
  blue: 'border-blue-400 bg-blue-500/15 text-white',
  emerald: 'border-emerald-400 bg-emerald-500/15 text-white',
  amber: 'border-amber-400 bg-amber-500/15 text-white',
};

export default function Slide6Cases() {
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [auditOpen, setAuditOpen] = useState(false);
  const [checkedMap, setCheckedMap] = useState({});

  const currentCase = CASE_STUDIES[activeCaseIdx];

  const toggleCheck = (caseId, idx) => {
    const key = `${caseId}-${idx}`;
    setCheckedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const completedCount = currentCase.checklist.filter((_, idx) => checkedMap[`${currentCase.id}-${idx}`]).length;

  return (
    <div className="mx-auto flex h-full w-full max-w-7xl flex-col justify-center px-6 sm:px-10 py-5 gap-4">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-300 mb-1.5">
            Section 4 • 4 points
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Cas Pratiques Concrets de Notes
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setAuditOpen(true)}
          className="inline-flex items-center gap-2 self-start lg:self-auto rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
        >
          <FileCheck className="h-4 w-4 text-emerald-400" />
          <span>Checklist d’audit ({completedCount}/{currentCase.checklist.length})</span>
        </button>
      </div>

      {/* Case Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {CASE_STUDIES.map((c, idx) => {
          const isActive = idx === activeCaseIdx;
          return (
            <motion.button
              key={c.id}
              type="button"
              whileHover={{ y: -2 }}
              onClick={() => setActiveCaseIdx(idx)}
              className={`rounded-xl border p-3.5 text-left transition ${
                isActive
                  ? TAB_ACTIVE[c.accent]
                  : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-600'
              }`}
            >
              <span className="block text-[11px] font-bold uppercase tracking-wider text-blue-300">
                {c.tag}
              </span>
              <span className="mt-1 block font-display text-sm font-bold leading-snug">
                {c.title}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Active Case Display */}
      <motion.div
        key={currentCase.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
      >
        {/* Scenario Context (Left) */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-800 bg-slate-900/75 p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Briefcase className="h-4 w-4" />
              <span>Contexte professionnel</span>
            </div>
            <h3 className="font-display text-lg font-bold text-white">{currentCase.title}</h3>
            <p className="text-sm text-slate-300 leading-relaxed">{currentCase.scenario}</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 space-y-1.5 text-xs">
            <p><span className="text-slate-400">Émetteur :</span> <span className="text-slate-200">{currentCase.meta.emitter}</span></p>
            <p><span className="text-slate-400">Destinataire :</span> <span className="text-slate-200">{currentCase.meta.recipient}</span></p>
            <p><span className="text-slate-400">Référence :</span> <span className="font-mono-code text-blue-300">{currentCase.meta.ref}</span></p>
          </div>
        </div>

        {/* Rendered Note Draft (Right) */}
        <div className="lg:col-span-8 rounded-2xl border border-slate-700/80 bg-slate-950/90 p-5 sm:p-6 shadow-2xl space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3 text-xs">
            <span className="font-mono-code font-semibold text-blue-400">{currentCase.meta.ref}</span>
            <span className="text-slate-400">{currentCase.meta.date}</span>
          </div>

          <div className="rounded-lg border-l-4 border-amber-400 bg-slate-900/90 px-3.5 py-2 text-sm">
            <span className="font-bold text-amber-300">Objet : </span>
            <span className="font-semibold text-white">{currentCase.object}</span>
          </div>

          <div className="space-y-2 text-sm text-slate-200 leading-relaxed">
            {currentCase.body.map((line, i) => (
              <p key={i} className={line.startsWith('•') || /^\d+\./.test(line) ? 'pl-3 text-slate-300' : ''}>
                {line}
              </p>
            ))}
          </div>

          <div className="border-t border-slate-800 pt-3 text-right text-xs font-semibold text-emerald-300">
            {currentCase.signature}
          </div>
        </div>
      </motion.div>

      {/* Interactive Audit Checklist Modal */}
      <Modal
        isOpen={auditOpen}
        onClose={() => setAuditOpen(false)}
        badge="Grille de vérification"
        title={`Audit du cas : ${currentCase.title}`}
        subtitle="Cochez chaque critère vérifié dans la note modèle ci-contre."
        accent={currentCase.accent}
      >
        <div className="space-y-3">
          {currentCase.checklist.map((item, idx) => {
            const isChecked = Boolean(checkedMap[`${currentCase.id}-${idx}`]);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => toggleCheck(currentCase.id, idx)}
                className={`w-full flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                  isChecked
                    ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-100'
                    : 'border-slate-800 bg-slate-950/70 text-slate-200 hover:border-slate-600'
                }`}
              >
                {isChecked ? (
                  <CheckSquare className="h-5 w-5 shrink-0 text-emerald-400" />
                ) : (
                  <Square className="h-5 w-5 shrink-0 text-slate-500" />
                )}
                <span className="text-sm font-medium">{item}</span>
              </button>
            );
          })}

          <div className="pt-2 text-xs text-slate-400">
            Progression sur ce cas :{' '}
            <span className="font-bold text-emerald-300">
              {completedCount} / {currentCase.checklist.length} critères validés
            </span>
          </div>
        </div>
      </Modal>
    </div>
  );
}
