export const SLIDES_META = [
  {
    id: 1,
    slug: 'cover',
    shortTitle: 'Accueil',
    title: 'La Note Professionnelle',
    subtitle: 'Page de garde & Plan de l’exposé',
    points: null,
    accent: 'blue',
  },
  {
    id: 2,
    slug: 'definition',
    shortTitle: 'Définition & Rôle',
    title: 'Définition & Rôle de la Note',
    subtitle: 'Fonctions clés & place dans l’entreprise',
    points: '4 pts',
    accent: 'blue',
  },
  {
    id: 3,
    slug: 'structure',
    shortTitle: 'Structure Interactive',
    title: 'Anatomie d’une Note Efficace',
    subtitle: 'Exploration interactive des mentions obligatoires',
    points: 'Fondamental',
    accent: 'emerald',
  },
  {
    id: 4,
    slug: 'types',
    shortTitle: 'Types de Notes',
    title: 'Typologie & Caractéristiques',
    subtitle: 'Flux hiérarchiques, tonalités et usages',
    points: '6 pts',
    accent: 'emerald',
  },
  {
    id: 5,
    slug: 'rules',
    shortTitle: 'Fond & Règles d’or',
    title: 'Présentation du Fond & Audit de Rédaction',
    subtitle: 'Règles d’or, méthode CQQCOQP et pièges à éviter',
    points: '6 pts',
    accent: 'amber',
  },
  {
    id: 6,
    slug: 'cases',
    shortTitle: 'Cas Pratiques',
    title: 'Cas Pratiques Concrets',
    subtitle: 'Mises en situation réelles & audits guidés',
    points: '4 pts',
    accent: 'blue',
  },
  {
    id: 7,
    slug: 'conclusion',
    shortTitle: 'Bilan & Finale',
    title: 'Bilan Final & Synthèse',
    subtitle: 'Points clés du Module 109 & questions',
    points: '20 pts',
    accent: 'emerald',
  },
];

export const ROLES_DATA = [
  {
    id: 'informer',
    title: 'Informer rapidement',
    badge: 'Diffusion',
    accent: 'blue',
    summary: 'Transmettre un fait, une décision ou une actualité interne de manière univoque.',
    details:
      'La note permet de porter une information fiable à la connaissance d’un service, d’une équipe ou de l’ensemble du personnel (ex. : calendrier d’examens, nouvelle procédure d’accueil).',
    example: '« À compter du 15 mai, l’accès à l’atelier B s’effectuera par badge numérique. »',
    keyPoint: 'Zéro ambiguïté : un fait vérifié, une date précise, un public ciblé.',
  },
  {
    id: 'instruire',
    title: 'Instruire & Ordonner',
    badge: 'Action',
    accent: 'emerald',
    summary: 'Donner des directives claires et encadrer l’exécution d’une tâche.',
    details:
      'Dans un flux descendant, la note fixe un cadre opérationnel obligatoire. Elle précise qui fait quoi, quand et selon quelles modalités.',
    example: '« Les chefs de département sont priés de remettre les procès-verbaux avant vendredi 16h00. »',
    keyPoint: 'Verbes d’action précis et délais explicites pour déclencher l’exécution.',
  },
  {
    id: 'synthetiser',
    title: 'Synthétiser & Éclairer',
    badge: 'Décision',
    accent: 'amber',
    summary: 'Condenser un dossier complexe pour faciliter la prise de décision hiérarchique.',
    details:
      'Dans un flux ascendant ou transversal, la note évite au décideur de lire des dizaines de pages en dégageant les enjeux, les options et une recommandation argumentée.',
    example: '« Comparatif de trois prestataires de maintenance informatique : option B recommandée (-18 % de coût). »',
    keyPoint: 'Séparer les faits objectifs des analyses et propositions.',
  },
  {
    id: 'tracer',
    title: 'Garantir la Traçabilité',
    badge: 'Preuve',
    accent: 'blue',
    summary: 'Conserver une trace écrite officielle et datée au sein de l’organisation.',
    details:
      'Contrairement à une consigne orale vite oubliée, la note numérotée et archivée engage la responsabilité de l’émetteur et sert de référence administrative.',
    example: 'Réf. N° 042/ISTA/DIR/2026 — Archivée au registre des notes internes.',
    keyPoint: 'Référence unique + date + signature/visa = valeur probante interne.',
  },
];

export const COMPARISON_TOOLS = [
  {
    criterion: 'Destinataire principal',
    note: 'Interne à l’organisation (collègues, équipes, direction)',
    letter: 'Externe (clients, fournisseurs, administrations)',
    email: 'Interne ou externe (rapide, informel à semi-formel)',
  },
  {
    criterion: 'Formules d’appel & politesse',
    note: 'Aucune (« Monsieur », « Veuillez agréer… » supprimés)',
    letter: 'Obligatoires et normées',
    email: 'Allégées (« Bonjour », « Cordialement »)',
  },
  {
    criterion: 'Longueur & style',
    note: '1 page idéalement — direct, factuel, structuré',
    letter: '1 à 2 pages — courtois, protocolaire',
    email: 'Très bref — orienté échange immédiat',
  },
  {
    criterion: 'Valeur officielle',
    note: 'Forte (numérotée, visée, affichable/archivable)',
    letter: 'Très forte (contractuelle ou juridique)',
    email: 'Variable selon contexte et archivage',
  },
];

export const STRUCTURE_ZONES = [
  {
    id: 'entete',
    order: 1,
    label: '1. En-tête & Identification',
    short: 'Émetteur • Destinataire • Référence',
    accent: 'blue',
    description:
      'Identifie immédiatement l’organisme (logo/raison sociale), le service émetteur (« De : … »), le ou les destinataires (« À : … ») ainsi que le numéro d’enregistrement.',
    rules: [
      'Mentionner clairement le service émetteur et sa fonction.',
      'Préciser le destinataire (individuel, collectif ou « Pour affichage »).',
      'Attribuer un numéro d’ordre chronologique pour l’archivage.',
    ],
    sample: 'OFPPT — Direction Régionale • De : Direction ISTA • À : Tous les formateurs • Réf : NS/2026/014',
    pitfall: 'Oublier le destinataire exact ou envoyer une note anonyme sans référence.',
  },
  {
    id: 'date',
    order: 2,
    label: '2. Lieu, Date & Titre',
    short: 'Ancrage temporel & Nature du document',
    accent: 'emerald',
    description:
      'Situe la note dans le temps et annonce sa nature juridique ou organisationnelle (NOTE DE SERVICE, NOTE D’INFORMATION, NOTE DE SYNTHÈSE).',
    rules: [
      'Écrire la ville et la date complète en toutes lettres (ex. : Casablanca, le 08 décembre 2026).',
      'Centrer ou mettre en valeur le titre exact en majuscules.',
      'Ne jamais confondre le titre du document avec son objet.',
    ],
    sample: 'Casablanca, le 08 décembre 2026 — NOTE DE SERVICE',
    pitfall: 'Écrire uniquement « NOTE » sans préciser sa nature, ou omettre la date d’émission.',
  },
  {
    id: 'objet',
    order: 3,
    label: '3. Objet (Accroche)',
    short: 'Le thème en une ligne percutante',
    accent: 'amber',
    description:
      'Résume le sujet central en 5 à 10 mots maximum. Un lecteur pressé doit comprendre dès l’objet s’il est concerné et de quoi il s’agit.',
    rules: [
      'Formuler avec un groupe nominal précis (pas de phrase complète avec point).',
      'Éviter les titres vagues (« Urgent », « Important », « Divers »).',
      'Inclure si possible la période ou le périmètre concerné.',
    ],
    sample: 'Objet : Calendrier des évaluations de fin de module — Session janvier 2027',
    pitfall: 'Mettre « Objet : Information » — cela n’informe de rien !',
  },
  {
    id: 'corps',
    order: 4,
    label: '4. Corps Structuré (3 temps)',
    short: 'Introduction • Développement • Conclusion',
    accent: 'blue',
    description:
      'Cœur du message organisé selon la logique de la pyramide inversée : l’essentiel d’abord, puis les modalités, puis l’action attendue.',
    rules: [
      'Introduction (2-3 lignes) : rappeler le contexte ou la décision sans formule d’appel (« Monsieur » interdit).',
      'Développement : puces, tableaux ou sous-titres courts (1 idée = 1 paragraphe).',
      'Conclusion opérationnelle : échéance, point de contact et action attendue.',
    ],
    sample: '« Afin d’assurer le bon déroulement des examens… Les surveillances sont réparties comme suit… Tout empêchement doit être signalé avant le 12/12. »',
    pitfall: 'Rédiger un bloc compact de 25 lignes sans alinéas ni puces, ou terminer par « Veuillez agréer… ».',
  },
  {
    id: 'signature',
    order: 5,
    label: '5. Signature, Cachet & Ampliations',
    short: 'Validation officielle & Diffusion',
    accent: 'emerald',
    description:
      'Authentifie l’émetteur par son nom, son titre, sa signature manuscrite/numérique, et liste les copies pour information (« Copie à / Ampliations »).',
    rules: [
      'Placer le titre du signataire au-dessus ou au-dessous du nom.',
      'Ajouter les pièces jointes (PJ) s’il y a des annexes.',
      'Mentionner les destinataires en copie (ex. : Direction régionale, Archive).',
    ],
    sample: 'Le Directeur de l’Établissement — M. Karim BENALI [Signature & Cachet] • Copie : Surveillant général, Archive.',
    pitfall: 'Signer sans indiquer ni le nom complet ni la fonction hiérarchique.',
  },
];

export const NOTE_TYPES = [
  {
    id: 'service',
    title: 'Note de Service',
    flow: 'Descendant ↓',
    flowTone: 'blue',
    tone: 'Impératif, précis, normatif',
    target: 'Subordonnés, équipes ou ensemble du personnel',
    objective: 'Donner un ordre, fixer une règle interne, modifier une organisation ou un horaire.',
    structureTip: 'Contexte bref → Directives numérotées → Date d’application & sanctions/suivi.',
    formulas: [
      '« Il est porté à la connaissance du personnel que… »',
      '« À compter du [date], les dispositions suivantes s’appliquent… »',
      '« Les responsables de pôle sont chargés de l’exécution de la présente note. »',
    ],
    exampleExcerpt:
      'Objet : Respect du port des EPI en atelier de maintenance. À compter du lundi 14 décembre, l’accès aux ateliers sans chaussures de sécurité est strictement interdit.',
    auditCriteria: 'Vérifier le caractère exécutoire, la date d’entrée en vigueur et l’absence de ton agressif.',
  },
  {
    id: 'information',
    title: 'Note d’Information',
    flow: 'Descendant / Transversal ↔',
    flowTone: 'emerald',
    tone: 'Neutre, factuel, pédagogique',
    target: 'Ensemble des collaborateurs, stagiaires ou services pairs',
    objective: 'Informer sur un événement, une évolution réglementaire, un déménagement ou un nouvel outil.',
    structureTip: 'Annonce principale → Détails pratiques (qui, où, quand) → Personne-ressource.',
    formulas: [
      '« Nous avons le plaisir d’informer les équipes que… »',
      '« Dans le cadre de l’amélioration continue, un nouveau dispositif… »',
      '« Pour toute précision complémentaire, merci de contacter le service… »',
    ],
    exampleExcerpt:
      'Objet : Ouverture de la bibliothèque numérique OFPPT. Les stagiaires disposent désormais d’un accès gratuit à 1 200 ouvrages via leurs identifiants institutionnels.',
    auditCriteria: 'Vérifier l’accessibilité du vocabulaire, l’exactitude des modalités et le contact utile.',
  },
  {
    id: 'synthese',
    title: 'Note de Synthèse',
    flow: 'Ascendant ↑ / Transversal ↔',
    flowTone: 'amber',
    tone: 'Objectif, analytique, structuré',
    target: 'Direction générale, comité de pilotage, supérieur hiérarchique',
    objective: 'Résumer un dossier volumineux (rapports, textes, offres) pour éclairer une décision rapide.',
    structureTip: 'Problématique → Analyse comparée (avantages/limites) → Scénarios & recommandation.',
    formulas: [
      '« La présente note a pour objet de présenter les principales conclusions de… »',
      '« Trois constats majeurs se dégagent des documents analysés… »',
      '« Au regard des contraintes budgétaires, l’option 2 apparaît la plus pertinente. »',
    ],
    exampleExcerpt:
      'Objet : Synthèse des retours de stage — Promotion TSGE 2026. 84 % des entreprises d’accueil saluent la maîtrise bureautique mais relèvent un besoin de renforcement en communication orale.',
    auditCriteria: 'Vérifier l’impartialité, la hiérarchisation des arguments et la fidélité aux sources.',
  },
  {
    id: 'explicative',
    title: 'Note Explicative / Compte-rendu',
    flow: 'Ascendant ↑',
    flowTone: 'blue',
    tone: 'Factuel, rigoureux, non émotionnel',
    target: 'Supérieur hiérarchique ou service demandeur',
    objective: 'Expliquer un incident, justifier un écart budgétaire/délai ou répondre à une demande de clarification.',
    structureTip: 'Rappel des faits chronologiques → Causes identifiées → Mesures correctives engagées.',
    formulas: [
      '« Suite à votre demande du [date], veuillez trouver ci-après les éléments d’explication… »',
      '« L’incident survenu le [date] résulte principalement de… »',
      '« Afin d’éviter toute récidive, les actions suivantes ont été engagées… »',
    ],
    exampleExcerpt:
      'Objet : Explication relative au retard de livraison du lot informatique n° 3. Un blocage douanier de 72 h a retardé l’acheminement ; la réception définitive est programmée pour jeudi.',
    auditCriteria: 'Vérifier l’absence de justification émotionnelle et la présence de solutions correctives.',
  },
];

export const GOLDEN_RULES = [
  {
    id: 'cqqcoqp',
    title: 'Méthode CQQCOQP (5W)',
    accent: 'blue',
    desc: 'Chaque note doit répondre sans détour à : Quoi ? Qui ? Quand ? Où ? Comment ? Pourquoi ?',
  },
  {
    id: 'concision',
    title: 'Concision & 1 Idée / Paragraphe',
    accent: 'emerald',
    desc: 'Phrases courtes (15–20 mots max), mots de liaison logiques, aucune redondance littéraire.',
  },
  {
    id: 'objectivite',
    title: 'Objectivité & Neutralité',
    accent: 'amber',
    desc: 'S’appuyer sur des faits vérifiables et des chiffres. Bannir jugements de valeur, colère ou ironie.',
  },
  {
    id: 'pyramide',
    title: 'Pyramide Inversée',
    accent: 'blue',
    desc: 'Placer l’information vitale ou la décision dès les deux premières lignes avant d’exposer les détails.',
  },
  {
    id: 'lisibilite',
    title: 'Lisibilité Visuelle (Aération)',
    accent: 'emerald',
    desc: 'Titres courts, listes à puces, gras ciblé sur les dates et délais clés pour une lecture en 30 secondes.',
  },
  {
    id: 'registre',
    title: 'Registre Professionnel Pur',
    accent: 'amber',
    desc: 'Pas de formule d’appel (« Monsieur le Directeur ») ni de politesse épistolaire finale (« Veuillez agréer… »).',
  },
];

export const WRITING_AUDITS = [
  {
    id: 'audit-1',
    title: 'Audit #1 — Note de service confuse et agressive',
    context: 'Un chef de service souhaite rappeler la ponctualité lors des réunions hebdomadaires.',
    severity: 'Critique (4 erreurs majeures)',
    flawedDraft: `Objet : Urgent !!

Bonjour tout le monde,

J’en ai assez de voir certaines personnes arriver toujours en retard aux réunions du lundi matin, ce qui est un manque de respect total envers ceux qui travaillent sérieusement. À partir de maintenant il faut être à l’heure sinon il y aura des conséquences graves.

Merci de faire un effort.
Veuillez agréer mes salutations distinguées.
Le chef.`,
    errors: [
      {
        zone: 'Objet : Urgent !!',
        issue: 'Objet muet et ponctuation émotionnelle (« !! ») : le lecteur ne connaît pas le thème.',
      },
      {
        zone: 'Bonjour tout le monde,',
        issue: 'Formule d’appel familière inappropriée dans une note de service officielle.',
      },
      {
        zone: '« J’en ai assez… manque de respect total… »',
        issue: 'Ton subjectif, accusateur et menaçant (« conséquences graves » flou) qui nuit à l’autorité.',
      },
      {
        zone: 'Veuillez agréer mes salutations distinguées. / Le chef.',
        issue: 'Formule de lettre commerciale inutile + signature imprécise (nom et service absents).',
      },
    ],
    correctedDraft: `NOTE DE SERVICE N° 018/RH/2026
De : Direction des Ressources Humaines
À : Ensemble des chefs de service et collaborateurs
Casablanca, le 08 décembre 2026

Objet : Respect des horaires des réunions hebdomadaires de coordination

Dans le cadre de l’optimisation du fonctionnement interne, il est rappelé que les réunions hebdomadaires débutent impérativement chaque lundi à 09h00 précises en salle B2.

À compter du lundi 14 décembre 2026 :
• Tout participant est invité à se présenter 5 minutes avant l’ouverture de la séance ;
• Les absences ou retards exceptionnels doivent être signalés au secrétariat avant 08h30.

La ponctualité de chacun conditionne la qualité et la durée maîtrisée de nos échanges.

M. Yassine EL AMRANI
Chef du Service Ressources Humaines`,
    scoreGain: '+5.5 / 6 pts — Ton neutre, structure claire, date d’application et signature complètes.',
  },
  {
    id: 'audit-2',
    title: 'Audit #2 — Note de synthèse biaisée et noyée',
    context: 'Une stagiaire remet une note de synthèse à sa directrice après une enquête sur deux logiciels de gestion.',
    severity: 'Moyen (3 erreurs de fond)',
    flawedDraft: `NOTE
Objet : Logiciels

Madame la Directrice,
J’ai regardé les deux logiciels qu’on m’a demandés. Logiciel A est vraiment nul parce que son interface est moche et en plus il plante souvent d’après ce que m’a dit un collègue. Logiciel B est génial, je pense qu’on doit absolument l’acheter même s’il coûte beaucoup plus cher car tout le monde l’adore. J’attends votre réponse rapide.

Salma.`,
    errors: [
      {
        zone: 'Madame la Directrice, / Salma.',
        issue: 'Mélange de format lettre et de note informelle ; absence d’en-tête, date et fonction.',
      },
      {
        zone: '« vraiment nul / interface moche / génial »',
        issue: 'Vocabulaire familier et subjectif. Aucun critère mesurable (coût, fonctionnalités, formation).',
      },
      {
        zone: '« d’après ce que m’a dit un collègue »',
        issue: 'Source non vérifiée : une note de synthèse exige des données objectives et sourcées.',
      },
    ],
    correctedDraft: `NOTE DE SYNTHÈSE N° 07/INFO/2026
De : Salma IDRISSI, Assistante de gestion
À : Mme la Directrice de l’Établissement
Casablanca, le 08 décembre 2026

Objet : Analyse comparative des solutions de gestion des absences (Alpha vs Bêta)

La présente note synthétise l’évaluation des deux progiciels testés durant 15 jours auprès du service scolarité.

1. Comparatif des critères clés :
• Solution Alpha : coût annuel de 12 000 DH ; ergonomie perfectible mais prise en main en 2 heures ; 0 incident technique relevé lors du test.
• Solution Bêta : coût annuel de 28 000 DH ; interface moderne et export automatisé des statistiques ; nécessite 2 jours de formation.

2. Recommandation :
Si la priorité est la maîtrise budgétaire immédiate, la solution Alpha répond aux besoins essentiels. Pour un gain de temps de 4 h/semaine sur le reporting, la solution Bêta offre le meilleur retour sur investissement à 18 mois.

Salma IDRISSI — Assistante de Gestion`,
    scoreGain: '+6 / 6 pts — Faits chiffrés, neutralité analytique, aide réelle à la décision.',
  },
];

export const CASE_STUDIES = [
  {
    id: 'case-1',
    tag: 'Cas Pratique 1 • Note de Service',
    accent: 'blue',
    title: 'Réorganisation des examens de fin de module (OFPPT)',
    scenario:
      'Suite à un jour férié décalé, la direction d’un ISTA doit reporter les épreuves pratiques du groupe TDI-102 initialement prévues le mercredi 16 décembre au vendredi 18 décembre, en salle Info-3.',
    meta: {
      emitter: 'Direction Pédagogique — ISTA Al Massira',
      recipient: 'Formateurs concernés & Stagiaires du groupe TDI-102',
      ref: 'NS/2026/109-A',
      date: 'Casablanca, le 08 décembre 2026',
    },
    object: 'Report de l’épreuve pratique du Module 109 — Groupe TDI-102',
    body: [
      'En raison du calendrier officiel des jours fériés, l’épreuve pratique de fin de module initialement programmée le mercredi 16 décembre 2026 est reportée.',
      'Nouvelles modalités d’organisation :',
      '• Date et horaire : Vendredi 18 décembre 2026, de 08h30 à 11h30 ;',
      '• Lieu : Salle Informatique n° 3 (Bâtiment B) ;',
      '• Surveillants désignés : M. Tazi et Mme Chraïbi.',
      'Les stagiaires sont tenus de se présenter 15 minutes avant le début de l’épreuve munis de leur carte d’étudiant et d’une pièce d’identité.',
    ],
    signature: 'Le Directeur Pédagogique — M. Rachid BENNANI • Copie : Affichage, Surveillant général',
    checklist: [
      'En-tête complet (Émetteur, Destinataire, Réf, Date)',
      'Objet précis incluant le module et le groupe',
      'Pyramide inversée + puces horaires/lieu clairs',
      'Zéro formule d’appel ni politesse épistolaire',
    ],
  },
  {
    id: 'case-2',
    tag: 'Cas Pratique 2 • Note d’Information',
    accent: 'emerald',
    title: 'Lancement du portail numérique de suivi des stages',
    scenario:
      'Le service des relations entreprises déploie une nouvelle plateforme web permettant aux stagiaires de déposer leurs conventions de stage et rapports hebdomadaires sans déplacement physique.',
    meta: {
      emitter: 'Cellule Relations Entreprises & Stages',
      recipient: 'Ensemble des stagiaires de 2e année & Tuteurs',
      ref: 'NI/2026/045',
      date: 'Rabat, le 08 décembre 2026',
    },
    object: 'Mise en service du portail numérique de suivi des stages en entreprise',
    body: [
      'Dans le cadre de la digitalisation des services pédagogiques, l’établissement met en ligne le portail « StageConnect » à compter du lundi 14 décembre 2026.',
      'Ce nouvel espace permet aux stagiaires de :',
      '• Télécharger et soumettre leur convention de stage dématérialisée ;',
      '• Déposer les comptes rendus hebdomadaires validés par le tuteur ;',
      '• Suivre en temps réel l’état d’avancement de leur dossier.',
      'Les identifiants de connexion seront envoyés sur les adresses institutionnelles avant le 12 décembre. Un guide PDF est disponible au secrétariat et sur l’intranet.',
    ],
    signature: 'Mme Nadia OUazzani — Responsable Relations Entreprises • Contact : stages@ista.ma',
    checklist: [
      'Ton accueillant, neutre et pédagogique',
      'Réponse complète aux questions Quoi / Quand / Comment',
      'Point de contact et ressources d’accompagnement précisés',
      'Format aéré lisible en moins de 30 secondes',
    ],
  },
  {
    id: 'case-3',
    tag: 'Cas Pratique 3 • Note de Synthèse',
    accent: 'amber',
    title: 'Bilan de l’absentéisme et plan d’action trimestriel',
    scenario:
      'Le surveillant général adresse à la direction un condensé chiffré des absences du 1er trimestre ainsi que deux mesures concrètes pour améliorer l’assiduité.',
    meta: {
      emitter: 'Surveillance Générale',
      recipient: 'M. le Directeur de l’Établissement',
      ref: 'NSY/2026/012',
      date: 'Marrakech, le 08 décembre 2026',
    },
    object: 'Synthèse de l’assiduité du 1er trimestre et propositions d’amélioration',
    body: [
      'Le suivi statistique réalisé du 15 septembre au 30 novembre 2026 met en évidence un taux global d’absentéisme de 7,4 %, en hausse de 1,8 point par rapport à l’an passé.',
      'Principaux constats :',
      '• 62 % des absences se concentrent sur les créneaux du lundi à 08h30 et du samedi matin ;',
      '• Les filières industrielles affichent un meilleur taux de présence (95,1 %) que les filières tertiaires (90,2 %).',
      'Propositions soumises à validation :',
      '1. Envoi automatique d’un SMS aux parents/stagiaires dès la 2e absence non justifiée ;',
      '2. Entretien de remobilisation systématique au-delà de 12 heures d’absence cumulées.',
    ],
    signature: 'Le Surveillant Général — M. Hassan FASSI • PJ : Tableau détaillé par filière',
    checklist: [
      'Flux ascendant respecté avec ton analytique impartial',
      'Chiffres précis et comparatifs (taux, écarts, répartition)',
      'Séparation nette entre constats et recommandations',
      'Pièce jointe (PJ) mentionnée en bas de page',
    ],
  },
];

export const RECAP_QUIZ = [
  {
    q: 'Quelle mention est strictement proscrite dans une note professionnelle ?',
    options: [
      '« Veuillez agréer, Monsieur, mes salutations distinguées »',
      'Un numéro de référence chronologique',
      'L’objet du document',
    ],
    answer: 0,
    explanation:
      'La note est un écrit interne direct : elle supprime les formules d’appel et de politesse propres à la lettre.',
  },
  {
    q: 'Quel type de note est utilisé pour résumer un dossier complexe à la Direction ?',
    options: ['Note de service', 'Note de synthèse', 'Note d’affichage'],
    answer: 1,
    explanation:
      'La note de synthèse (flux ascendant/transversal) condense des informations multiples pour aider à la décision.',
  },
  {
    q: 'Que signifie la règle de la « pyramide inversée » ?',
    options: [
      'Signer en haut de la page',
      'Placer les détails secondaires avant la conclusion',
      'Donner l’essentiel de l’information dès les premières lignes',
    ],
    answer: 2,
    explanation:
      'Le lecteur pressé doit saisir la décision ou le fait principal dès le début du corps de la note.',
  },
  {
    q: 'Sur un barème de 20 pts (Module 109), quelle est la répartition de cet exposé ?',
    options: [
      'Définition/Rôle (4) + Types (6) + Fond/Règles (6) + Cas pratiques (4)',
      'Introduction (10) + Conclusion (10)',
      'Mise en page uniquement (20)',
    ],
    answer: 0,
    explanation: '4 + 6 + 6 + 4 = 20 points : équilibre entre théorie, typologie, qualité rédactionnelle et pratique.',
  },
];
