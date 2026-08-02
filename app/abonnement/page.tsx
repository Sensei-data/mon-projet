"use client";

import { creerSessionAbonnement } from "../actions/stripe-checkout";

export default function Abonnement() {
  async function souscrire() {
    const url = await creerSessionAbonnement("price_1TzfaWHeezsDhHf11vIRY5BR");
    if (url) window.location.href = url;
  }

  return (
    <main className="p-8">
      <button onClick={souscrire} className="bg-blue-600 text-white px-4 py-2 rounded">
        S'abonner
      </button>
    </main>
  );
}