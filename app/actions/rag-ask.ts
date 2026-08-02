"use server";

import Anthropic from "@anthropic-ai/sdk";
import { rechercherPassagesPertinents } from "./rag-search";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function demanderAvecRAG(question: string) {
  const passages = await rechercherPassagesPertinents(question);

  const contexte = passages.join("\n---\n");

  const reponse = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1000,
    messages: [
      {
        role: "user",
        content: `Voici des informations internes pertinentes :\n${contexte}\n\nQuestion : ${question}\n\nRéponds uniquement à partir de ces informations. Si elles ne suffisent pas, dis-le clairement.`,
      },
    ],
  });

  return reponse.content;
}