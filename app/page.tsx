"use client";
import { useState } from "react";
import { demanderAvecRAG } from "./actions/rag-ask";

export default function TestRAG() {
  const [reponse, setReponse] = useState("");

  async function tester() {
    const r = await demanderAvecRAG("Combien de temps ai-je pour me faire rembourser ?");
    setReponse(JSON.stringify(r, null, 2));
  }

  return (
    <main className="p-8">
      <button onClick={tester} className="bg-blue-600 text-white px-4 py-2 rounded">
        Tester le RAG
      </button>
      <pre className="mt-4">{reponse}</pre>
    </main>
  );
}