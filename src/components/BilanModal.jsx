import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import Modal from './Modal';
import { RECAP_QUIZ } from '../data/presentationData';

const POINTS_BREAKDOWN = [
  { label: 'Définition & Rôle de la Note', pts: 4, color: 'bg-blue-500', text: 'text-blue-300' },
  { label: 'Types de notes & Caractéristiques', pts: 6, color: 'bg-emerald-500', text: 'text-emerald-300' },
  { label: 'Règles d’or, Erreurs & Fond', pts: 6, color: 'bg-amber-500', text: 'text-amber-300' },
  { label: 'Cas pratiques concrets', pts: 4, color: 'bg-sky-500', text: 'text-sky-300' },
];

export default function BilanModal({ isOpen, onClose }) {
  const [answers, setAnswers] = useState({});

  const answeredCount = Object.keys(answers).length;
  const score = RECAP_QUIZ.reduce((acc, item, idx) => (answers[idx] === item.answer ? acc + 1 : acc), 0);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      badge="Synthèse & Évaluation"
      title="Bilan Final — Module 109 : La Note"
      subtitle="Récapitulatif du barème de l’exposé (20 pts) et mini-quiz de validation."
      accent="emerald"
      maxWidth="max-w-4xl"
    >
      <div className="space-y-6">
        {/* Points Bar Breakdown */}
        <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h4 className="flex items-center gap-2 font-display text-base font-bold text-white">
              <Award className="h-5 w-5 text-amber-400" />
              Structure & Barème de l’exposé (20 points)
            </h4>
            <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-0.5 text-xs font-bold text-emerald-300">
              Total : 20 / 20 pts
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {POINTS_BREAKDOWN.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-800 bg-slate-900/70 p-3 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`font-mono-code text-lg font-bold ${item.text}`}>{item.pts} pts</span>
                  <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                </div>
                <p className="mt-1.5 text-xs font-medium text-slate-300 leading-snug">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Quiz */}
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-display text-base font-bold text-white">
              Auto-évaluation express ({answeredCount}/{RECAP_QUIZ.length} répondues)
            </h4>
            <div className="flex items-center gap-3">
              {answeredCount > 0 && (
                <span className="font-mono-code text-sm font-bold text-emerald-400">
                  Score : {score} / {RECAP_QUIZ.length}
                </span>
              )}
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={() => setAnswers({})}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Réinitialiser
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {RECAP_QUIZ.map((item, qIdx) => {
              const selected = answers[qIdx];
              const isAnswered = selected !== undefined;

              return (
                <div
                  key={qIdx}
                  className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2.5"
                >
                  <p className="text-sm font-semibold text-white">
                    <span className="text-blue-400 mr-1.5">Q{qIdx + 1}.</span>
                    {item.q}
                  </p>
                  <div className="space-y-1.5">
                    {item.options.map((opt, oIdx) => {
                      const isThis = selected === oIdx;
                      const isCorrect = oIdx === item.answer;
                      let btnClass =
                        'border-slate-700/80 bg-slate-950/60 text-slate-300 hover:border-blue-500/50 hover:text-white';

                      if (isAnswered) {
                        if (isCorrect) {
                          btnClass = 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200';
                        } else if (isThis && !isCorrect) {
                          btnClass = 'border-rose-500/60 bg-rose-500/15 text-rose-200';
                        } else {
                          btnClass = 'border-slate-800 bg-slate-950/40 text-slate-500';
                        }
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                          className={`w-full flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition ${btnClass}`}
                        >
                          <span>{opt}</span>
                          {isAnswered && isCorrect && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                          )}
                          {isAnswered && isThis && !isCorrect && (
                            <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <motion.p
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-slate-300 bg-slate-950/70 rounded-lg border border-slate-800 p-2.5 leading-relaxed"
                    >
                      <span className="font-semibold text-amber-300">Explication : </span>
                      {item.explanation}
                    </motion.p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Modal>
  );
}
