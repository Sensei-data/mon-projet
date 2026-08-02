"use server";

import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

async function obtenirMeteo(ville: string) {
  // Ici, plus tard : un vrai appel à une API météo
  return { ville, temperature: "22°C", condition: "ensoleillé" };
}

const outils = [
  {
    name: "obtenir_meteo",
    description: "Renvoie la météo actuelle pour une ville donnée",
    input_schema: {
      type: "object" as const,
      properties: {
        ville: { type: "string", description: "Nom de la ville" },
      },
      required: ["ville"],
    },
  },
];

export async function demanderAvecOutil(question: string) {
  const reponse = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1000,
    tools: outils,
    messages: [{ role: "user", content: question }],
  });

    const demandeOutil = reponse.content.find(
    (bloc) => bloc.type === "tool_use"
  );

  if (!demandeOutil || demandeOutil.type !== "tool_use") {
    // Pas besoin d'outil, réponse directe
    return reponse.content;
  }

    const input = demandeOutil.input as { ville: string };
    const resultat = await obtenirMeteo(input.ville);

  const reponseFinale = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1000,
    tools: outils,
    messages: [
      { role: "user", content: question },
      { role: "assistant", content: reponse.content },
      {
        role: "user",
        content: [
          {
            type: "tool_result",
            tool_use_id: demandeOutil.id,
            content: JSON.stringify(resultat),
          },
        ],
      },
    ],
  });

  return reponseFinale.content;
}

