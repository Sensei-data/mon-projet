import "dotenv/config";
import { indexerDocument } from "../app/actions/rag-index";

async function main() {
  await indexerDocument("Notre politique de remboursement est valable 30 jours après achat.");
  await indexerDocument("Le support client répond sous 24h ouvrées via email.");
  console.log("Documents indexés");
}

main();