import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, GitCompare, Info, ShieldCheck, Target, Zap } from 'lucide-react';
import Modal from '../components/Modal';
import { COMPARISON_TOOLS, ROLES_DATA } from '../data/presentationData';

const ROLE_ICONS = {
  informer: Info,
  instruire: Target,
  synthetiser: Zap,
  tracer: ShieldCheck,
};

const CARD_STYLES = {
  blue: 'border-blue-500/30 hover:border-blue-400/70 hover:shadow-blue-950/50',
  emerald: 'border-emerald-500/30 hover:border-emerald-400/70 hover:shadow-emerald-950/50',
  amber: 'border-amber-500/30 hover:border-amber-400/70 hover:shadow-amber-950/50',
};

const BADGE_STYLES = {
  blue: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  amber: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
};

export default function Slide2Definition() {
  const [selectedRole, setSelectedRole] = useState(null);
  const [showCompare, setShowCompare] = useState(false);

  return (
    <div className="mx-auto flex h-full w-full max-w-7xl flex-col justify-center px-6 sm:px-10 py-5 gap-5">
      {/* Slide Title + Definition Banner */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-300 mb-2">
            <span>Section 1 • 4 points</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Définition & Rôle de la Note
          </h2>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowCompare(true)}
          className="inline-flex items-center gap-2 self-start lg:self-auto rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2.5 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
        >
          <GitCompare className="h-4 w-4 text-emerald-400" />
          <span>Comparer : Note vs Lettre vs E-mail</span>
        </motion.button>
      </div>

      {/* Core Definition Card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-blue-500/30 bg-gradient-to-r from-slate-900/95 via-slate-900/85 to-blue-950/40 p-5 sm:p-6 shadow-xl"
      >
        <div className="flex items-start gap-4">
          <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-500/40 bg-blue-500/15 text-blue-400">
            <BookOpen className="h-6 w-6" />
          </div>
          <div className="space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
              Définition officielle (Module 109)
            </span>
            <p className="text-base sm:text-xl font-medium text-slate-100 leading-relaxed">
              La <span className="font-bold text-white">note professionnelle</span> est un document écrit
              <span className="text-emerald-300 font-semibold"> interne</span>, bref, objectif et structuré,
              qui circule au sein d’une même entreprise ou administration pour{' '}
              <span className="text-amber-300 font-semibold">informer, prescrire ou synthétiser</span>, sans
              formalisme épistolaire inutile.
            </p>
          </div>
        </div>
      </motion.div>

      {/* 4 Key Roles Grid */}
      <div>
        <div className="mb-2.5 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400">
          <span>Les 4 missions essentielles</span>
          <span className="text-blue-400">Cliquez sur une carte pour voir l’exemple concret</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ROLES_DATA.map((role, idx) => {
            const Icon = ROLE_ICONS[role.id] || Info;
            return (
              <motion.button
                key={role.id}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * idx }}
                whileHover={{ y: -5, scale: 1.015 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => setSelectedRole(role)}
                className={`group flex flex-col justify-between rounded-2xl border bg-slate-900/75 p-5 text-left shadow-lg transition ${
                  CARD_STYLES[role.accent]
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-800/80 text-slate-100">
                      <Icon className="h-5 w-5 text-blue-400" />
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                        BADGE_STYLES[role.accent]
                      }`}
                    >
                      {role.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-white group-hover:text-blue-200 transition">
                    {role.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{role.summary}</p>
                </div>

                <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-blue-400">
                  <span>Voir détails & exemple</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Role Detail Modal */}
      <Modal
        isOpen={Boolean(selectedRole)}
        onClose={() => setSelectedRole(null)}
        badge={selectedRole ? `Rôle clé • ${selectedRole.badge}` : ''}
        title={selectedRole?.title || ''}
        accent={selectedRole?.accent || 'blue'}
      >
        {selectedRole && (
          <div className="space-y-4">
            <p className="text-base text-slate-200 leading-relaxed">{selectedRole.details}</p>

            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Exemple de formulation professionnelle
              </span>
              <p className="text-sm sm:text-base italic text-slate-100">{selectedRole.example}</p>
            </div>

            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Point clé à retenir
              </span>
              <p className="mt-1 text-sm text-amber-100">{selectedRole.keyPoint}</p>
            </div>
          </div>
        )}
      </Modal>

      {/* Comparison Modal */}
      <Modal
        isOpen={showCompare}
        onClose={() => setShowCompare(false)}
        badge="Audit Comparatif"
        title="La Note vs La Lettre vs L’E-mail"
        subtitle="Savoir choisir le bon support écrit selon la situation professionnelle."
        accent="emerald"
        maxWidth="max-w-4xl"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
                <th className="py-3 pr-4">Critère</th>
                <th className="py-3 px-4 text-blue-300">La Note</th>
                <th className="py-3 px-4 text-emerald-300">La Lettre</th>
                <th className="py-3 pl-4 text-amber-300">L’E-mail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {COMPARISON_TOOLS.map((row) => (
                <tr key={row.criterion} className="hover:bg-slate-800/30">
                  <td className="py-3.5 pr-4 font-semibold text-white">{row.criterion}</td>
                  <td className="py-3.5 px-4 text-blue-100 bg-blue-500/5">{row.note}</td>
                  <td className="py-3.5 px-4 text-slate-300">{row.letter}</td>
                  <td className="py-3.5 pl-4 text-slate-300">{row.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Modal>
    </div>
  );
}
