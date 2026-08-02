"use client";

import { useChat } from "@ai-sdk/react";
import { useState } from "react";

export default function Chat() {
  const { messages, sendMessage } = useChat();
  const [input, setInput] = useState("");

  return (
    <main className="max-w-xl mx-auto p-8">
      <div className="space-y-4 mb-4">
        {messages.map((m) => (
          <div key={m.id} className="p-3 rounded bg-gray-100">
            <strong>{m.role === "user" ? "Toi" : "Claude"} :</strong>{" "}
            {m.parts.map((part, i) =>
              part.type === "text" ? <span key={i}>{part.text}</span> : null
            )}
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (input.trim()) {
            sendMessage({ text: input });
            setInput("");
          }
        }}
        className="flex gap-2"
      >
        <input
          className="border p-2 rounded flex-1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Écris ton message..."
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Envoyer</button>
      </form>
    </main>
  );
}