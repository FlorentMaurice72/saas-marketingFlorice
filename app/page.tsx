import Link from "next/link";
import { Check, ArrowRight, Bell, FileText, TrendingUp, Grid3x3 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { ParcInteractif } from "@/components/marketing/ParcInteractif";

// ── Static data ──────────────────────────────────────────────────────────────

const PROBLEMS = [
  {
    emoji: "📂",
    title: "Informations dispersées",
    desc: "Vos baux dans un dossier, vos loyers dans un autre fichier, les coordonnées locataires dans vos emails. Retrouver une information prend trop de temps.",
  },
  {
    emoji: "💸",
    title: "Paiements suivis à la main",
    desc: "Chaque mois, vous vérifiez manuellement quels loyers sont arrivés. Les relances se font par SMS ou email tapé à la main. Les quittances aussi.",
  },
  {
    emoji: "🔍",
    title: "Disponibilités difficiles à voir",
    desc: "Impossible de savoir d'un coup d'œil combien de boxs sont libres, loués ou en attente. La réponse à un prospect vous oblige à ouvrir trois fichiers.",
  },
];

const FEATURES = [
  {
    icon: Grid3x3,
    label: "FONCTIONNALITÉ CLÉ",
    title: "Plan interactif de votre parc",
    desc: "Visualisez tous vos boxs en temps réel. Un code couleur vous indique instantanément ce qui est loué, libre ou en retard de paiement. Cliquez sur un box pour accéder à sa fiche complète.",
    checks: ["Vue d'ensemble immédiate", "Statuts en temps réel", "Accès rapide aux fiches"],
    benefit: "Répondez à un prospect en 5 secondes — vous savez exactement ce qui est disponible.",
    mockup: "plan",
  },
  {
    icon: TrendingUp,
    label: "SUIVI FINANCIER",
    title: "Loyers, quittances et impayés",
    desc: "Enregistrez un paiement en un clic. GestionPark calcule les prorata, génère la quittance et l'envoie par email automatiquement. Les impayés ressortent en rouge.",
    checks: ["Quittances PDF auto par email", "Calcul prorata automatique", "Tableau de bord impayés"],
    benefit: "Plus besoin de créer vos quittances à la main — elles partent automatiquement.",
    mockup: "loyers",
  },
  {
    icon: Bell,
    label: "AUTOMATISATIONS",
    title: "Alertes sans effort",
    desc: "Activez une fois, oubliez le reste. Relances impayés à J+5, J+15, J+30. Alerte fin de bail à 60, 30 et 7 jours. Révision ICC calculée à la date anniversaire.",
    checks: ["Relances impayés automatiques", "Alertes fin de bail 60/30/7j", "Révision ICC annuelle"],
    benefit: "Zéro impayé ignoré, zéro échéance oubliée — l'application gère à votre place.",
    mockup: "alertes",
  },
  {
    icon: FileText,
    label: "DOCUMENTS",
    title: "Bail signé en ligne & export comptable",
    desc: "Envoyez le bail à signer via YouSign en un clic. Le locataire signe depuis son téléphone. En fin d'année, exportez vos loyers en CSV et téléchargez votre bilan comptable.",
    checks: ["Signature électronique YouSign", "Export CSV loyers", "Bilan annuel PDF"],
    benefit: "Plus besoin d'imprimer, de scanner ou de chercher dans vos emails en janvier.",
    mockup: "docs",
  },
];

const PROFILES = [
  {
    emoji: "🏢",
    title: "Propriétaires de garages & box indépendants",
    desc: "Vous avez entre 5 et 30 unités gérées personnellement. GestionPark remplace vos fichiers Excel sans vous obliger à devenir gestionnaire immobilier à temps plein.",
  },
  {
    emoji: "📦",
    title: "Investisseurs en self-stockage",
    desc: "Vous avez constitué un parc de box de 20 à 100 unités. GestionPark centralise tout : plan, baux, loyers, alertes et exports comptables pour votre déclaration fiscale.",
  },
  {
    emoji: "🅿️",
    title: "Propriétaires de parkings et entrepôts",
    desc: "Vous louez des places de parking, des entrepôts ou des containers. GestionPark gère tous ces types d'unités dans la même interface, sur un ou plusieurs sites.",
  },
];

const PLAN_INCLUDES = [
  "Boxs, garages, parkings, entrepôts illimités",
  "Plan interactif avec codes couleur",
  "Suivi des loyers et quittances automatiques",
  "Alertes impayés, fin de bail et révision ICC",
  "État des lieux d'entrée et de sortie",
  "Signature électronique YouSign",
  "Export comptable CSV et bilan PDF",
  "Multi-sites",
  "Support par email",
];

const FAQ = [
  {
    q: "GestionPark convient-il à mon parc de 8 garages ?",
    a: "Oui, GestionPark est conçu pour les propriétaires de 5 à 100 unités. Il n'y a pas de minimum d'unités. Vous pouvez commencer avec 1 box et en ajouter autant que vous voulez.",
  },
  {
    q: "Dois-je installer quelque chose ?",
    a: "Non. GestionPark est une application web qui fonctionne depuis n'importe quel navigateur, sur ordinateur, tablette ou téléphone. Aucune installation requise.",
  },
  {
    q: "Mes données sont-elles sécurisées ?",
    a: "Vos données sont hébergées en France, sur une infrastructure sécurisée et sauvegardée quotidiennement. Elles vous appartiennent et peuvent être exportées à tout moment.",
  },
  {
    q: "Puis-je essayer avant de payer ?",
    a: "Oui, l'essai est gratuit pendant 30 jours, sans carte bancaire. Vous avez accès à toutes les fonctionnalités pendant cette période.",
  },
  {
    q: "La signature YouSign est-elle incluse dans l'abonnement ?",
    a: "GestionPark intègre YouSign pour l'envoi des baux à signer. Les signatures électroniques sont consommées selon votre usage YouSign. Les premières signatures sont incluses dans notre offre.",
  },
];

// ── Mockup SVGs ───────────────────────────────────────────────────────────────

function MockupPlan() {
  return (
    <svg viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <rect width="400" height="220" fill="#F8FAFC" rx="8" />
      <rect x="8" y="8" width="384" height="20" rx="4" fill="#0F2C59" />
      <text x="20" y="22" fontFamily="sans-serif" fontSize="10" fill="white" fontWeight="600">Plan interactif — Entrepôt Roissy A</text>
      {/* Row A */}
      {[["A-01","#DCFCE7","#86EFAC","#166534"],["A-02","#DCFCE7","#86EFAC","#166534"],["A-03","#FEE2E2","#FCA5A5","#991B1B"],["A-04","#FEF9C3","#FDE047","#854D0E"],["A-05","#DCFCE7","#86EFAC","#166534"],["A-06","#DCFCE7","#86EFAC","#166534"]].map(([id, bg, bd, tx], i) => (
        <g key={id}>
          <rect x={8 + i * 65} y={36} width={58} height={48} rx="6" fill={bg} stroke={bd} strokeWidth="1" />
          <text x={8 + i * 65 + 29} y={58} fontFamily="sans-serif" fontSize="10" fill={tx} textAnchor="middle" fontWeight="700">{id}</text>
          <text x={8 + i * 65 + 29} y={72} fontFamily="sans-serif" fontSize="8" fill={tx} textAnchor="middle" opacity=".7">{["12 m²","8 m²","15 m²","10 m²","12 m²","20 m²"][i]}</text>
        </g>
      ))}
      {/* Row B */}
      {[["B-01","#EFF6FF","#BFDBFE","#1D4ED8"],["B-02","#DCFCE7","#86EFAC","#166534"],["B-03","#F1F5F9","#CBD5E1","#475569"],["B-04","#DCFCE7","#86EFAC","#166534"],["B-05","#EFF6FF","#BFDBFE","#1D4ED8"],["B-06","#DCFCE7","#86EFAC","#166534"]].map(([id, bg, bd, tx], i) => (
        <g key={id}>
          <rect x={8 + i * 65} y={92} width={58} height={48} rx="6" fill={bg} stroke={bd} strokeWidth="1" />
          <text x={8 + i * 65 + 29} y={114} fontFamily="sans-serif" fontSize="10" fill={tx} textAnchor="middle" fontWeight="700">{id}</text>
          <text x={8 + i * 65 + 29} y={128} fontFamily="sans-serif" fontSize="8" fill={tx} textAnchor="middle" opacity=".7">{["8 m²","10 m²","25 m²","12 m²","8 m²","15 m²"][i]}</text>
        </g>
      ))}
      {/* Stats */}
      <rect x="8" y="150" width="384" height="60" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      {[["9 loués","#166534","#DCFCE7"],["3 libres","#1D4ED8","#EFF6FF"],["0 retards","#991B1B","#FEE2E2"],["617 €/mois","#0047AB","#EFF6FF"]].map(([label, tx, bg], i) => (
        <g key={label}>
          <rect x={16 + i * 96} y={160} width="80" height="36" rx="6" fill={bg} />
          <text x={56 + i * 96} y={175} fontFamily="sans-serif" fontSize="11" fill={tx} textAnchor="middle" fontWeight="700">{label.split(" ")[0]}</text>
          <text x={56 + i * 96} y={188} fontFamily="sans-serif" fontSize="8" fill={tx} textAnchor="middle" opacity=".7">{label.split(" ").slice(1).join(" ")}</text>
        </g>
      ))}
    </svg>
  );
}

function MockupLoyers() {
  return (
    <svg viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <rect width="400" height="220" fill="#F8FAFC" rx="8" />
      <rect x="8" y="8" width="384" height="20" rx="4" fill="#0F2C59" />
      <text x="20" y="22" fontFamily="sans-serif" fontSize="10" fill="white" fontWeight="600">Suivi loyers — Décembre 2026</text>
      <rect x="8" y="34" width="384" height="18" fill="#F1F5F9" />
      {["LOCATAIRE","BOX","MONTANT","STATUT","ACTION"].map((h, i) => (
        <text key={h} x={[18,120,185,255,330][i]} y={47} fontFamily="sans-serif" fontSize="8" fill="#64748B" fontWeight="600">{h}</text>
      ))}
      {[
        ["M. Dupont","A-01","95 €","Payé","Quittance","#DCFCE7","#166534"],
        ["Mme Leroy","A-02","72 €","Payé","Quittance","#DCFCE7","#166534"],
        ["M. Martin","A-05","95 €","En attente","Encaisser","#FEF9C3","#854D0E"],
        ["M. Petit","B-02","85 €","Impayé","Relancer","#FEE2E2","#991B1B"],
        ["Mme Simon","B-04","95 €","Payé","Quittance","#DCFCE7","#166534"],
      ].map(([nom, box, mnt, statut, action, bg, tx], i) => (
        <g key={nom}>
          <rect x="8" y={52 + i * 26} width="384" height="25" fill={i % 2 === 0 ? "white" : "#F8FAFC"} />
          <text x="18" y={68 + i * 26} fontFamily="sans-serif" fontSize="9" fill="#0F172A">{nom}</text>
          <text x="120" y={68 + i * 26} fontFamily="sans-serif" fontSize="9" fill="#0F172A">{box}</text>
          <text x="185" y={68 + i * 26} fontFamily="sans-serif" fontSize="9" fill="#0F172A">{mnt}</text>
          <rect x="248" y={56 + i * 26} width="58" height="13" rx="6" fill={bg} />
          <text x="277" y={66 + i * 26} fontFamily="sans-serif" fontSize="8" fill={tx} textAnchor="middle" fontWeight="600">{statut}</text>
          <rect x="326" y={56 + i * 26} width="58" height="13" rx="4" fill={statut === "Impayé" ? "#EF4444" : statut === "En attente" ? "#0047AB" : "#E2E8F0"} />
          <text x="355" y={66 + i * 26} fontFamily="sans-serif" fontSize="8" fill={statut === "Impayé" || statut === "En attente" ? "white" : "#475569"} textAnchor="middle" fontWeight="500">{action}</text>
        </g>
      ))}
      <rect x="8" y="186" width="384" height="26" rx="4" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="18" y="203" fontFamily="sans-serif" fontSize="10" fill="#0F2C59" fontWeight="700">Total encaissé : 347 €</text>
      <text x="200" y="203" fontFamily="sans-serif" fontSize="9" fill="#991B1B">1 impayé · 85 €</text>
      <text x="300" y="203" fontFamily="sans-serif" fontSize="9" fill="#854D0E">1 en attente · 95 €</text>
    </svg>
  );
}

function MockupAlertes() {
  return (
    <svg viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <rect width="400" height="220" fill="#F8FAFC" rx="8" />
      <text x="16" y="24" fontFamily="sans-serif" fontSize="12" fill="#0F2C59" fontWeight="700">Automatisations actives</text>
      {[
        ["🔔","Relances impayés J+5, J+15, J+30","Email automatique au locataire",true],
        ["📅","Alerte fin de bail","60j, 30j et 7j avant échéance",true],
        ["📈","Révision annuelle ICC","Nouveau loyer calculé à la date anniversaire",true],
        ["📧","Envoi quittances automatique","PDF envoyé dès qu'un paiement est enregistré",true],
      ].map(([emoji, title, sub, on], i) => (
        <g key={i.toString()}>
          <rect x="8" y={36 + i * 46} width="384" height="38" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
          <text x="22" y={56 + i * 46} fontFamily="sans-serif" fontSize="16" textAnchor="middle">{emoji}</text>
          <text x="40" y={52 + i * 46} fontFamily="sans-serif" fontSize="10" fill="#0F2C59" fontWeight="600">{title}</text>
          <text x="40" y={65 + i * 46} fontFamily="sans-serif" fontSize="8" fill="#64748B">{sub}</text>
          <rect x="348" y={45 + i * 46} width="34" height="18" rx="9" fill={on ? "#0097A7" : "#E2E8F0"} />
          <circle cx={on ? 372 : 356} cy={54 + i * 46} r="7" fill="white" />
        </g>
      ))}
      <rect x="8" y="222" width="384" height="0" />
    </svg>
  );
}

function MockupDocs() {
  return (
    <svg viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <rect width="400" height="220" fill="#F8FAFC" rx="8" />
      <text x="16" y="24" fontFamily="sans-serif" fontSize="12" fill="#0F2C59" fontWeight="700">Documents & Export</text>
      {/* Signature card */}
      <rect x="8" y="34" width="186" height="80" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="22" y="54" fontFamily="sans-serif" fontSize="20" textAnchor="middle">✍️</text>
      <text x="40" y="52" fontFamily="sans-serif" fontSize="10" fill="#0F2C59" fontWeight="600">Signature YouSign</text>
      <text x="40" y="65" fontFamily="sans-serif" fontSize="8" fill="#64748B">Bail M. Dupont · Box A-01</text>
      <rect x="16" y="74" width="70" height="12" rx="6" fill="#FEF9C3" />
      <text x="51" y="83" fontFamily="sans-serif" fontSize="7" fill="#854D0E" textAnchor="middle" fontWeight="600">En attente</text>
      <rect x="96" y="74" width="88" height="12" rx="4" fill="#0047AB" />
      <text x="140" y="83" fontFamily="sans-serif" fontSize="8" fill="white" textAnchor="middle" fontWeight="600">Envoyer le lien ↗</text>
      {/* Export card */}
      <rect x="206" y="34" width="186" height="80" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="220" y="52" fontFamily="sans-serif" fontSize="10" fill="#0F2C59" fontWeight="600">Export comptable 2026</text>
      <rect x="214" y="58" width="90" height="14" rx="4" fill="#EFF6FF" />
      <text x="259" y="68" fontFamily="sans-serif" fontSize="8" fill="#0047AB" textAnchor="middle" fontWeight="600">↓ CSV loyers</text>
      <rect x="314" y="58" width="70" height="14" rx="4" fill="#F0FDFC" />
      <text x="349" y="68" fontFamily="sans-serif" fontSize="8" fill="#0097A7" textAnchor="middle" fontWeight="600">↓ Bilan PDF</text>
      <text x="214" y="88" fontFamily="sans-serif" fontSize="20">📊</text>
      <text x="236" y="90" fontFamily="sans-serif" fontSize="10" fill="#0F2C59" fontWeight="700">12 480 €</text>
      <text x="236" y="103" fontFamily="sans-serif" fontSize="8" fill="#64748B">Loyers encaissés en 2026</text>
      {/* Timeline */}
      <rect x="8" y="124" width="384" height="88" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="20" y="140" fontFamily="sans-serif" fontSize="10" fill="#0F2C59" fontWeight="600">Suivi de signature — Bail M. Martin</text>
      {[["✓","Contrat créé","01/12 · 09:42","#0097A7","white"],["✓","Lien envoyé","martin@email.fr","#0097A7","white"],["3","Signé par locataire","En attente…","#E2E8F0","#94A3B8"],["4","Archivé signé","Après signature","#E2E8F0","#94A3B8"]].map(([num, title, sub, circleBg, circleTx], i) => (
        <g key={i.toString()}>
          <circle cx={26} cy={158 + i * 16} r="8" fill={circleBg} />
          <text x={26} y={162 + i * 16} fontFamily="sans-serif" fontSize="8" fill={circleTx} textAnchor="middle" fontWeight="700">{num}</text>
          <text x={40} y={158 + i * 16} fontFamily="sans-serif" fontSize="9" fill="#0F172A" fontWeight={i < 2 ? "600" : "400"}>{title}</text>
          <text x={200} y={158 + i * 16} fontFamily="sans-serif" fontSize="8" fill="#64748B">{sub}</text>
        </g>
      ))}
    </svg>
  );
}

const MOCKUP_COMPONENTS = {
  plan: MockupPlan,
  loyers: MockupLoyers,
  alertes: MockupAlertes,
  docs: MockupDocs,
} as const;

// ── Page ─────────────────────────────────────────────────────────────────────

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      {/* ── HERO ────────────────────────────────────────────────────── */}
      <section className="pt-24 pb-16 sm:pt-32 sm:pb-20 overflow-hidden" style={{ background: "linear-gradient(160deg,#0F2C59 0%,#152E5B 55%,#1A4080 100%)" }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white/80 mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-gp-teal" />
                Application de gestion de boxs & parkings
              </span>

              <h1 className="font-display text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.25rem] mb-6">
                Votre parc de box.{" "}
                <span style={{ color: "#0097A7" }}>Enfin sous contrôle.</span>
              </h1>

              <p className="text-lg leading-relaxed text-white/70 mb-8 max-w-lg">
                Gérez vos locations, visualisez vos disponibilités, suivez vos loyers et pilotez votre activité depuis une seule interface. Pensé pour les propriétaires de 5 à 100 unités.
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                <Link
                  href="/auth/register"
                  className="inline-flex h-12 items-center gap-2 rounded-xl px-7 text-base font-semibold text-white transition-all hover:opacity-90"
                  style={{ backgroundColor: "#0097A7" }}
                >
                  Essayer gratuitement
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#demo"
                  className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-7 text-base font-semibold text-white/90 transition-all hover:bg-white/18"
                >
                  Voir la démonstration
                </Link>
              </div>

              <div className="flex flex-wrap gap-5">
                {["Aucune carte bancaire", "Configuré en 5 minutes", "Données en France"].map((t) => (
                  <span key={t} className="flex items-center gap-1.5 text-sm text-white/60">
                    <Check className="h-3.5 w-3.5" style={{ color: "#0097A7" }} />
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Right — dashboard mockup */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-1.5 shadow-2xl backdrop-blur">
              <div className="rounded-xl bg-white overflow-hidden">
                <div className="flex items-center gap-2 border-b border-slate-100 px-5 py-3">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-amber-400" />
                  <div className="h-3 w-3 rounded-full bg-emerald-400" />
                  <div className="ml-4 h-5 w-40 rounded-full bg-slate-100" />
                </div>
                <div className="p-5">
                  {/* KPI tiles */}
                  <div className="grid grid-cols-4 gap-3 mb-4">
                    {[
                      { label: "Taux d'occupation", value: "86 %", color: "text-emerald-600" },
                      { label: "Loyers du mois", value: "3 450 €", color: "text-blue-600" },
                      { label: "Impayés", value: "180 €", color: "text-red-500" },
                      { label: "Baux actifs", value: "43", color: "text-slate-700" },
                    ].map((k) => (
                      <div key={k.label} className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                        <p className="text-xs text-slate-400 mb-1">{k.label}</p>
                        <p className={`text-lg font-display font-bold ${k.color}`}>{k.value}</p>
                      </div>
                    ))}
                  </div>
                  {/* Mini park grid */}
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                    <p className="text-xs font-semibold text-slate-500 mb-2">Plan interactif — Entrepôt Roissy A</p>
                    <div className="grid grid-cols-10 gap-1">
                      {["loué","loué","libre","loué","loué","réservé","loué","libre","loué","loué",
                        "loué","libre","loué","loué","indisponible","loué","loué","libre","loué","loué"].map((s, i) => (
                        <div
                          key={i}
                          className="h-5 rounded-sm border"
                          style={{
                            background: s === "loué" ? "#DCFCE7" : s === "libre" ? "#DBEAFE" : s === "réservé" ? "#FEF9C3" : "#F1F5F9",
                            borderColor: s === "loué" ? "#86EFAC" : s === "libre" ? "#93C5FD" : s === "réservé" ? "#FDE047" : "#CBD5E1",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ───────────────────────────────────────────────────── */}
      <section className="border-y border-slate-100 bg-slate-50/60 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 text-center">
            {[
              { value: "5 min", label: "Pour créer votre bien et vos premiers boxs" },
              { value: "Zéro impayé", label: "Oublié grâce aux relances automatiques" },
              { value: "0 €", label: "De frais cachés — un seul abonnement" },
              { value: "1 clic", label: "Pour enregistrer un paiement et envoyer la quittance" },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl font-bold" style={{ color: "#0047AB" }}>{s.value}</p>
                <p className="mt-1 text-sm text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROBLEM ─────────────────────────────────────────────────── */}
      <section className="py-20" style={{ backgroundColor: "#0F2C59" }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest" style={{ color: "#0097A7" }}>Le constat</p>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Vous gérez encore vos boxs<br className="hidden sm:block" /> avec un tableur ?
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {PROBLEMS.map((p) => (
              <div key={p.title} className="rounded-xl border border-white/10 bg-white/5 p-7">
                <div className="mb-4 text-3xl">{p.emoji}</div>
                <h3 className="font-display mb-2 text-lg font-bold text-white">{p.title}</h3>
                <p className="text-sm leading-relaxed text-white/60">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ────────────────────────────────────────────────── */}
      <section id="fonctionnalites" className="py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 pt-14 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest" style={{ color: "#0097A7" }}>Fonctionnalités</p>
            <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
              Tout votre parc, une seule interface.
            </h2>
          </div>

          {FEATURES.map((f, i) => {
            const MockupComp = MOCKUP_COMPONENTS[f.mockup as keyof typeof MOCKUP_COMPONENTS];
            const isFlipped = i % 2 === 1;
            return (
              <div key={f.title} className="py-14 border-b border-slate-100 last:border-b-0">
                <div className={`grid gap-10 lg:grid-cols-2 lg:gap-16 items-center ${isFlipped ? "lg:[&>*:first-child]:order-2" : ""}`}>
                  {/* Text */}
                  <div>
                    <p className="mb-3 text-xs font-bold uppercase tracking-widest" style={{ color: "#0097A7" }}>{f.label}</p>
                    <h3 className="font-display mb-4 text-2xl font-bold text-slate-900 sm:text-3xl">{f.title}</h3>
                    <p className="mb-6 text-slate-500 leading-relaxed">{f.desc}</p>
                    <ul className="mb-6 space-y-2.5">
                      {f.checks.map((c) => (
                        <li key={c} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "#0097A7" }} />
                          {c}
                        </li>
                      ))}
                    </ul>
                    <div className="rounded-xl border p-4 text-sm" style={{ borderColor: "#99F6E4", backgroundColor: "#F0FDFC" }}>
                      <span className="mr-2 text-xs font-bold uppercase tracking-wider" style={{ color: "#0097A7" }}>Bénéfice clé</span>
                      <span className="text-slate-600">{f.benefit}</span>
                    </div>
                  </div>
                  {/* Mockup */}
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 shadow-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="h-2.5 w-2.5 rounded-full bg-red-400" />
                      <div className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                      <div className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <MockupComp />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── INTERACTIVE DEMO ────────────────────────────────────────── */}
      <section id="demo" className="bg-slate-50 py-20 border-y border-slate-100">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest" style={{ color: "#0097A7" }}>Essayez maintenant</p>
            <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
              Explorez un parc de démonstration
            </h2>
            <p className="mt-3 text-slate-500">
              Cliquez sur n&apos;importe quel box pour voir sa fiche. Les données sont fictives.
            </p>
          </div>
          <ParcInteractif />
        </div>
      </section>

      {/* ── POUR QUI ────────────────────────────────────────────────── */}
      <section id="pour-qui" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest" style={{ color: "#0097A7" }}>Pour qui ?</p>
            <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
              Fait pour les propriétaires indépendants
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {PROFILES.map((p) => (
              <div key={p.title} className="rounded-2xl border border-slate-200 bg-white p-8 hover:shadow-md transition-shadow">
                <div className="mb-5 text-4xl">{p.emoji}</div>
                <h3 className="font-display mb-3 text-lg font-bold text-slate-900">{p.title}</h3>
                <p className="text-sm leading-relaxed text-slate-500">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ─────────────────────────────────────────────────── */}
      <section id="tarifs" className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest" style={{ color: "#0097A7" }}>Tarifs</p>
          <h2 className="font-display mb-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Simple et transparent
          </h2>
          <p className="mb-10 text-slate-500">Un seul plan qui inclut tout. Pas de surprise, pas de frais cachés.</p>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
            <div className="px-8 py-10 text-white" style={{ background: "linear-gradient(135deg, #0F2C59 0%, #0047AB 100%)" }}>
              <p className="mb-2 text-sm font-medium text-white/60">Accès complet</p>
              <div className="flex items-baseline justify-center gap-2">
                <span className="font-display text-5xl font-bold">99 €</span>
                <span className="text-white/60">/an</span>
              </div>
              <p className="mt-2 text-sm text-white/60">ou 9,90 € /mois · Essai gratuit 30 jours</p>
            </div>
            <div className="p-8">
              <ul className="mb-8 grid gap-3 sm:grid-cols-2">
                {PLAN_INCLUDES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "#0097A7" }} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/auth/register"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-base font-semibold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#0097A7" }}
              >
                Commencer l&apos;essai gratuit
                <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="mt-3 text-center text-xs text-slate-400">Aucune carte bancaire requise</p>

            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────────────── */}
      <section className="py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display mb-10 text-center text-3xl font-bold text-slate-900">
            Questions fréquentes
          </h2>
          <div className="space-y-5">
            {FAQ.map((item) => (
              <div key={item.q} className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="font-display mb-2 font-semibold text-slate-900">{item.q}</h3>
                <p className="text-sm leading-relaxed text-slate-500">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ───────────────────────────────────────────────── */}
      <section className="py-24 text-center" style={{ background: "linear-gradient(135deg,#0F2C59 0%,#0047AB 100%)" }}>
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display mb-4 text-3xl font-bold text-white sm:text-4xl">
            Prêt à simplifier votre gestion ?
          </h2>
          <p className="mb-10 text-lg text-white/70">
            Rejoignez les propriétaires qui gèrent leurs boxs, parkings et garages sans effort.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/auth/register"
              className="inline-flex h-12 items-center gap-2 rounded-xl px-8 text-base font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#0097A7" }}
            >
              Commencer gratuitement
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/tutoriel"
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-8 text-base font-semibold text-white/90 transition-all hover:bg-white/18"
            >
              Voir le tutoriel
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-6">
            {["Aucune carte bancaire", "Configuré en 5 minutes", "Données hébergées en France"].map((t) => (
              <span key={t} className="flex items-center gap-1.5 text-sm text-white/60">
                <Check className="h-3.5 w-3.5" style={{ color: "#0097A7" }} />
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────── */}
      <footer className="border-t border-slate-200 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md" style={{ backgroundColor: "#0047AB" }}>
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="5" height="5" rx="1.5" fill="white" /><rect x="9" y="2" width="5" height="5" rx="1.5" fill="white" opacity=".7" /><rect x="2" y="9" width="5" height="5" rx="1.5" fill="white" opacity=".7" /><rect x="9" y="9" width="5" height="5" rx="1.5" fill="white" opacity=".45" /></svg>
              </div>
              <span className="font-display text-sm font-bold text-slate-900">GestionPark</span>
            </div>
            <p className="text-sm text-slate-400">© 2026 GestionPark. Tous droits réservés.</p>
            <div className="flex gap-6">
              {["Confidentialité", "CGU", "Contact"].map((link) => (
                <Link key={link} href="#" className="text-sm text-slate-400 hover:text-slate-600 transition-colors">
                  {link}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
