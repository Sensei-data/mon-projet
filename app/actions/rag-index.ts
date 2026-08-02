"use server";

import { VoyageAIClient } from "voyageai";
import { Pool } from "pg";

const voyage = new VoyageAIClient({ apiKey: process.env.VOYAGE_API_KEY });
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function indexerDocument(contenu: string) {
  const resultat = await voyage.embed({
    input: [contenu],
    model: "voyage-3",
  });

  if (!resultat.data || resultat.data.length === 0) {
  throw new Error("Aucun embedding retourné par Voyage AI");
  }
  const embedding = resultat.data[0].embedding;

  await pool.query(
    "insert into documents (contenu, embedding) values ($1, $2)",
    [contenu, JSON.stringify(embedding)]
  );

  return { ok: true };
}