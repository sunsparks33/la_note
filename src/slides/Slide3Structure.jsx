import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Eye, FileCheck2 } from 'lucide-react';
import Modal from '../components/Modal';
import { STRUCTURE_ZONES } from '../data/presentationData';

const ZONE_RING = {
  blue: 'border-blue-400 bg-blue-500/15 shadow-[0_0_20px_rgba(59,130,246,0.22)]',
  emerald: 'border-emerald-400 bg-emerald-500/15 shadow-[0_0_20px_rgba(16,185,129,0.22)]',
  amber: 'border-amber-400 bg-amber-500/15 shadow-[0_0_20px_rgba(245,158,11,0.22)]',
};

export default function Slide3Structure() {
  const [activeId, setActiveId] = useState(STRUCTURE_ZONES[0].id);
  const [showTemplateModal, setShowTemplateModal] = useState(false);

  const activeZone = STRUCTURE_ZONES.find((z) => z.id === activeId) || STRUCTURE_ZONES[0];

  return (
    <div className="mx-auto flex h-full w-full max-w-7xl flex-col justify-center px-6 sm:px-10 py-5 gap-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300 mb-1.5">
            Architecture & Mise en Page
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Structure Interactive d’une Note
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setShowTemplateModal(true)}
          className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl border border-blue-500/40 bg-blue-500/15 px-4 py-2 text-sm font-semibold text-blue-200 transition hover:bg-blue-500/25"
        >
          <Eye className="h-4 w-4 text-blue-400" />
          <span>Voir le gabarit complet</span>
        </button>
      </div>

      {/* Main Split: Interactive Document Blueprint (Left) + Inspector (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Interactive Note Document */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 sm:p-5 shadow-2xl flex flex-col justify-between space-y-2.5">
          <div className="flex items-center justify-between text-xs text-slate-400 pb-1 border-b border-slate-800">
            <span className="font-mono-code">DOCUMENT_TYPE_NOTE.PDF</span>
            <span className="text-emerald-400 font-medium">Cliquez sur une zone</span>
          </div>

          {/* Zone 1: En-tête */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.01 }}
            onClick={() => setActiveId('entete')}
            className={`w-full rounded-xl border p-3 text-left transition ${
              activeId === 'entete'
                ? ZONE_RING.blue
                : 'border-slate-800 bg-slate-950/70 hover:border-slate-600'
            }`}
          >
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-blue-400 mb-1">
              <span>1. En-tête & Identification</span>
              <span className="font-mono-code text-slate-400">Réf : NS/2026/014</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-200">
              <div>
                <span className="text-slate-400">Émetteur :</span> Direction ISTA
              </div>
              <div>
                <span className="text-slate-400">Destinataire :</span> Formateurs
              </div>
            </div>
          </motion.button>

          {/* Zone 2: Lieu, Date & Titre */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.01 }}
            onClick={() => setActiveId('date')}
            className={`w-full rounded-xl border p-3 text-left transition ${
              activeId === 'date'
                ? ZONE_RING.emerald
                : 'border-slate-800 bg-slate-950/70 hover:border-slate-600'
            }`}
          >
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-emerald-400 mb-1">
              <span>2. Lieu, Date & Titre</span>
              <span className="text-slate-300 font-normal">Casablanca, le 08 déc. 2026</span>
            </div>
            <div className="text-center font-display text-sm font-extrabold tracking-widest text-white">
              NOTE DE SERVICE
            </div>
          </motion.button>

          {/* Zone 3: Objet */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.01 }}
            onClick={() => setActiveId('objet')}
            className={`w-full rounded-xl border p-3 text-left transition ${
              activeId === 'objet'
                ? ZONE_RING.amber
                : 'border-slate-800 bg-slate-950/70 hover:border-slate-600'
            }`}
          >
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400 mb-0.5">
              3. Objet (Accroche)
            </div>
            <p className="text-xs sm:text-sm font-semibold text-white">
              Objet : Calendrier des évaluations de fin de module — Session janvier 2027
            </p>
          </motion.button>

          {/* Zone 4: Corps */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.01 }}
            onClick={() => setActiveId('corps')}
            className={`w-full rounded-xl border p-3 text-left transition ${
              activeId === 'corps'
                ? ZONE_RING.blue
                : 'border-slate-800 bg-slate-950/70 hover:border-slate-600'
            }`}
          >
            <div className="text-[11px] font-bold uppercase tracking-wider text-blue-400 mb-1">
              4. Corps Structuré (Intro • Développement • Conclusion)
            </div>
            <div className="space-y-1 text-xs text-slate-300">
              <p>• Contexte : Afin d’assurer le bon déroulement des examens…</p>
              <p>• Modalités : Les créneaux et salles sont fixés en annexe…</p>
              <p>• Action : Tout empêchement doit être signalé avant le 12/12.</p>
            </div>
          </motion.button>

          {/* Zone 5: Signature */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.01 }}
            onClick={() => setActiveId('signature')}
            className={`w-full rounded-xl border p-3 text-left transition ${
              activeId === 'signature'
                ? ZONE_RING.emerald
                : 'border-slate-800 bg-slate-950/70 hover:border-slate-600'
            }`}
          >
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-emerald-400 mb-1">
              <span>5. Signature, Cachet & Ampliations</span>
              <span className="text-slate-400 font-normal">Copie : Archive</span>
            </div>
            <div className="text-right text-xs font-semibold text-slate-200">
              Le Directeur — M. Karim BENALI [Visa & Cachet]
            </div>
          </motion.button>
        </div>

        {/* Right Inspector Panel */}
        <motion.div
          key={activeZone.id}
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
          className="lg:col-span-6 rounded-2xl border border-slate-800 bg-slate-900/75 p-5 sm:p-6 flex flex-col justify-between space-y-4"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full border border-blue-500/30 bg-blue-500/15 px-3 py-1 text-xs font-bold text-blue-300">
                Zone {activeZone.order} / 5
              </span>
              <span className="text-xs font-medium text-slate-400">{activeZone.short}</span>
            </div>

            <div>
              <h3 className="font-display text-2xl font-bold text-white">{activeZone.label}</h3>
              <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeZone.description}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Règles de conformité
              </h4>
              <ul className="space-y-2">
                {activeZone.rules.map((rule, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400">
                Exemple conforme
              </span>
              <p className="mt-1 text-xs sm:text-sm text-slate-200 font-mono-code leading-relaxed">
                {activeZone.sample}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 flex items-start gap-2.5">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
            <p className="text-xs sm:text-sm text-amber-100">
              <span className="font-bold">Erreur fréquente : </span>
              {activeZone.pitfall}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Full Template Modal */}
      <Modal
        isOpen={showTemplateModal}
        onClose={() => setShowTemplateModal(false)}
        badge="Gabarit Normalisé"
        title="Modèle Visuel Complet d’une Note Professionnelle"
        subtitle="Disposition recommandée pour une lecture immédiate sur format A4."
        accent="blue"
      >
        <div className="rounded-2xl border border-slate-700 bg-slate-950 p-6 font-sans text-sm text-slate-200 space-y-5">
          <div className="flex flex-wrap justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <p className="font-bold text-white">[LOGO / ORGANISME]</p>
              <p className="text-xs text-slate-400">De : [Service Émetteur]</p>
              <p className="text-xs text-slate-400">À : [Destinataire(s)]</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-400">[Ville], le [Date complète]</p>
              <p className="font-mono-code text-xs text-blue-400 mt-1">Réf. : [N° / Année / Service]</p>
            </div>
          </div>

          <div className="text-center">
            <span className="inline-block rounded-lg border border-slate-700 bg-slate-900 px-5 py-1.5 font-display text-base font-extrabold tracking-widest text-white">
              NOTE DE [SERVICE / INFORMATION / SYNTHÈSE]
            </span>
          </div>

          <div className="rounded-lg bg-slate-900/90 border-l-4 border-amber-400 px-4 py-2.5">
            <span className="font-bold text-amber-300">Objet : </span>
            <span>[Thème précis en une ligne]</span>
          </div>

          <div className="space-y-3 text-slate-300 leading-relaxed">
            <p>
              <span className="font-semibold text-white">[Introduction]</span> Annonce immédiate du fait, de la décision ou du but de la note (sans « Monsieur » ni « Bonjour »).
            </p>
            <p>
              <span className="font-semibold text-white">[Développement]</span> Détails pratiques présentés avec des puces ou sous-titres courts (Qui, Quoi, Quand, Où, Comment).
            </p>
            <p>
              <span className="font-semibold text-white">[Conclusion]</span> Action attendue, délai limite ou interlocuteur de contact (sans formule de politesse de lettre).
            </p>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-slate-800 pt-4 text-xs">
            <div className="text-slate-400">
              <p>PJ : [Pièces jointes éventuelles]</p>
              <p>Ampliations : [Copies pour information]</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-white">[Fonction du signataire]</p>
              <p className="text-slate-400 mt-3">[Nom, Prénom & Cachet]</p>
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 text-xs text-emerald-300">
          <FileCheck2 className="h-4 w-4" />
          <span>Astuce projecteur : une note réussie tient idéalement sur une seule page bien aérée.</span>
        </div>
      </Modal>
    </div>
  );
}
