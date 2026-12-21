import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertOctagon, CheckCircle2, ClipboardCheck, Sparkles, XCircle } from 'lucide-react';
import Modal from '../components/Modal';
import { GOLDEN_RULES, WRITING_AUDITS } from '../data/presentationData';

const RULE_BORDER = {
  blue: 'border-blue-500/30 hover:border-blue-400/70',
  emerald: 'border-emerald-500/30 hover:border-emerald-400/70',
  amber: 'border-amber-500/30 hover:border-amber-400/70',
};

const RULE_DOT = {
  blue: 'bg-blue-400',
  emerald: 'bg-emerald-400',
  amber: 'bg-amber-400',
};

export default function Slide5RulesAudit() {
  const [selectedAudit, setSelectedAudit] = useState(null);
  const [auditTab, setAuditTab] = useState('before');

  const openAudit = (audit) => {
    setAuditTab('before');
    setSelectedAudit(audit);
  };

  return (
    <div className="mx-auto flex h-full w-full max-w-7xl flex-col justify-center px-6 sm:px-10 py-5 gap-4">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300 mb-1.5">
            Section 3 • 6 points
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Présentation du Fond : Règles d’or & Erreurs à Éviter
          </h2>
        </div>
      </div>

      {/* 6 Golden Rules Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {GOLDEN_RULES.map((rule, idx) => (
          <motion.div
            key={rule.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            whileHover={{ y: -3 }}
            className={`rounded-2xl border bg-slate-900/75 p-4 shadow-md transition ${
              RULE_BORDER[rule.accent]
            }`}
          >
            <div className="flex items-center gap-2.5 mb-1.5">
              <span className={`h-2.5 w-2.5 rounded-full ${RULE_DOT[rule.accent]}`} />
              <h3 className="font-display text-base font-bold text-white">{rule.title}</h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{rule.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Interactive Writing Audits Section */}
      <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-r from-slate-900/90 via-slate-900/80 to-amber-950/25 p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5 text-amber-400" />
            <h3 className="font-display text-base sm:text-lg font-bold text-white">
              Audits de Rédaction Interactifs (Avant / Après)
            </h3>
          </div>
          <span className="text-xs font-medium text-amber-300">
            Cliquez sur un brouillon défectueux pour lancer l’audit complet
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {WRITING_AUDITS.map((audit) => (
            <motion.button
              key={audit.id}
              type="button"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => openAudit(audit)}
              className="group flex items-center justify-between gap-4 rounded-xl border border-slate-700/80 bg-slate-950/70 p-4 text-left transition hover:border-amber-400/60 hover:bg-slate-900"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <AlertOctagon className="h-4 w-4 text-rose-400 shrink-0" />
                  <span className="text-sm font-bold text-white group-hover:text-amber-200 transition">
                    {audit.title}
                  </span>
                </div>
                <p className="text-xs text-slate-400 line-clamp-1">{audit.context}</p>
                <span className="inline-block rounded-full bg-rose-500/15 border border-rose-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-rose-300">
                  {audit.severity}
                </span>
              </div>

              <span className="shrink-0 rounded-xl border border-amber-500/40 bg-amber-500/15 px-3 py-1.5 text-xs font-bold text-amber-200 group-hover:bg-amber-500/25">
                Auditer
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Audit Detail Modal */}
      <Modal
        isOpen={Boolean(selectedAudit)}
        onClose={() => setSelectedAudit(null)}
        badge="Audit de Rédaction"
        title={selectedAudit?.title || ''}
        subtitle={selectedAudit?.context || ''}
        accent="amber"
        maxWidth="max-w-4xl"
      >
        {selectedAudit && (
          <div className="space-y-4">
            {/* Switch Tabs */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setAuditTab('before')}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition ${
                  auditTab === 'before'
                    ? 'border-rose-500/60 bg-rose-500/15 text-rose-200'
                    : 'border-slate-700 bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                <XCircle className="h-4 w-4 text-rose-400" />
                <span>1. Brouillon fautif & Diagnostic</span>
              </button>

              <button
                type="button"
                onClick={() => setAuditTab('after')}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition ${
                  auditTab === 'after'
                    ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200'
                    : 'border-slate-700 bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>2. Version corrigée conforme</span>
              </button>
            </div>

            {auditTab === 'before' ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-6 rounded-xl border border-rose-500/30 bg-rose-950/15 p-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-300">
                    Texte original à corriger
                  </span>
                  <pre className="mt-2 whitespace-pre-wrap font-sans text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {selectedAudit.flawedDraft}
                  </pre>
                </div>

                <div className="lg:col-span-6 space-y-2.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    Erreurs relevées par l’audit
                  </span>
                  {selectedAudit.errors.map((err, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs sm:text-sm"
                    >
                      <p className="font-semibold text-rose-300">{err.zone}</p>
                      <p className="mt-1 text-slate-300">{err.issue}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/15 p-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                    Version professionnelle corrigée
                  </span>
                  <pre className="mt-2.5 whitespace-pre-wrap font-sans text-xs sm:text-sm text-slate-100 leading-relaxed">
                    {selectedAudit.correctedDraft}
                  </pre>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs sm:text-sm font-semibold text-emerald-200">
                  <Sparkles className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>{selectedAudit.scoreGain}</span>
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
