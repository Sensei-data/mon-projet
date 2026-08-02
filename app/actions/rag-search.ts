"use server";

import { VoyageAIClient } from "voyageai";
import { Pool } from "pg";

const voyage = new VoyageAIClient({ apiKey: process.env.VOYAGE_API_KEY });
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function rechercherPassagesPertinents(question: string) {
  const resultat = await voyage.embed({
    input: [question],
    model: "voyage-3",
  });

  if (!resultat.data || resultat.data.length === 0) {
    throw new Error("Aucun embedding retourné par Voyage AI");
  }
  const embeddingQuestion = resultat.data[0].embedding;

  const { rows } = await pool.query(
    `select contenu from documents
     order by embedding <-> $1
     limit 3`,
    [JSON.stringify(embeddingQuestion)]
  );

  return rows.map((r) => r.contenu);
}