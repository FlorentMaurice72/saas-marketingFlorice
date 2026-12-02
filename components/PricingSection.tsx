"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://gestion-park.fr";

const PLANS = [
  {
    id: "essentiel",
    nom: "Essentiel",
    desc: "L'essentiel pour gérer vos boxs au quotidien.",
    prixMensuel: 9.9,
    prixAnnuel: 99,
    features: [
      "Jusqu'à 30 unités (boxs, places, garages)",
      "Suivi des loyers et paiements",
      "Quittances PDF automatiques",
      "Dossiers locataires",
      "Import CSV bancaire",
      "Révision loyer IRL / ICC",
      "Support par email",
    ],
    recommande: false,
    cta: "Commencer gratuitement",
  },
  {
    id: "pro",
    nom: "Pro",
    desc: "La gestion complète, sans limite d'unités.",
    prixMensuel: 24.9,
    prixAnnuel: 249,
    features: [
      "Unités illimitées",
      "Tout du plan Essentiel, plus :",
      "Relances impayés automatiques",
      "Avis d'échéance mensuel automatique",
      "Export comptable complet (bilan annuel)",
      "Signature électronique YouSign",
      "Support prioritaire",
    ],
    recommande: true,
    cta: "Choisir le plan Pro",
  },
];

export function PricingSection() {
  const [annuel, setAnnuel] = useState(true);

  return (
    <section id="tarifs" className="py-20 bg-neutral-50 border-y border-neutral-100">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gp-teal">Tarifs</p>
          <h2 className="font-display mb-3 text-3xl font-bold text-neutral-900 sm:text-4xl">
            Simple et transparent
          </h2>
          <p className="mb-8 text-neutral-500">30 jours gratuits pour tout tester. Aucune carte bancaire requise.</p>

          {/* Toggle mensuel / annuel */}
          <div className="inline-flex items-center gap-3 rounded-full border border-neutral-200 bg-white p-1 shadow-sm">
            <button
              onClick={() => setAnnuel(false)}
              className={`rounded-full px-5 py-1.5 text-sm font-medium transition-colors ${
                !annuel
                  ? "bg-gp-navy text-white shadow-sm"
                  : "text-neutral-500 hover:text-neutral-800"
              }`}
            >
              Mensuel
            </button>
            <button
              onClick={() => setAnnuel(true)}
              className={`rounded-full px-5 py-1.5 text-sm font-medium transition-colors ${
                annuel
                  ? "bg-gp-navy text-white shadow-sm"
                  : "text-neutral-500 hover:text-neutral-800"
              }`}
            >
              Annuel
              <span className="ml-2 rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-700">
                2 mois offerts
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {PLANS.map((plan) => {
            const prix = annuel ? plan.prixAnnuel : plan.prixMensuel;
            const prixMensuelEquiv = annuel ? (plan.prixAnnuel / 12).toFixed(2).replace(".", ",") : null;
            const economie = annuel ? Math.round(plan.prixMensuel * 12 - plan.prixAnnuel) : null;

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col overflow-hidden rounded-2xl border-2 bg-white shadow-sm transition-shadow hover:shadow-md ${
                  plan.recommande
                    ? "border-gp-blue"
                    : "border-neutral-200"
                }`}
              >
                {plan.recommande && (
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-gp-blue to-gp-teal" />
                )}
                {plan.recommande && (
                  <div className="absolute -top-px right-6 translate-y-0">
                    <span className="inline-block rounded-b-lg bg-gp-blue px-3 py-1 text-xs font-semibold text-white">
                      Le plus populaire
                    </span>
                  </div>
                )}

                <div className={`px-8 pt-8 pb-6 ${plan.recommande ? "pt-10" : ""}`}>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-neutral-400">
                    {plan.nom}
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-4xl font-bold text-neutral-900">
                      {annuel
                        ? `${prix} €`
                        : `${prix.toFixed(2).replace(".", ",")} €`}
                    </span>
                    <span className="text-neutral-400">{annuel ? "/an" : "/mois"}</span>
                  </div>
                  {prixMensuelEquiv && (
                    <p className="mt-0.5 text-sm text-neutral-400">
                      soit {prixMensuelEquiv} €/mois
                    </p>
                  )}
                  {economie && (
                    <p className="mt-1 text-sm font-medium text-green-600">
                      Économisez {economie} € par an
                    </p>
                  )}
                  <p className="mt-3 text-sm text-neutral-500">{plan.desc}</p>
                </div>

                <div className="flex flex-1 flex-col px-8 pb-8">
                  <ul className="mb-8 flex-1 space-y-2.5">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-neutral-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-gp-teal" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`${APP_URL}/signup?plan=${plan.id}&periode=${annuel ? "annuel" : "mensuel"}`}
                    className={`flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold transition-colors ${
                      plan.recommande
                        ? "bg-gp-blue text-white hover:bg-gp-blue/90"
                        : "border border-neutral-300 text-neutral-800 hover:bg-neutral-50"
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <p className="mt-2 text-center text-xs text-neutral-400">
                    30 jours gratuits · Sans engagement
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-neutral-400">
          Vous pourrez changer de formule à tout moment pendant l&apos;essai.
        </p>
      </div>
    </section>
  );
}
