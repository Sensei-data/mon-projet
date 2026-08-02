"use server";

import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function creerSessionAbonnement(prixId: string) {
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price: prixId, quantity: 1 }],
    success_url: "http://localhost:3000/succes",
    cancel_url: "http://localhost:3000/annule",
  });

  return session.url;
}