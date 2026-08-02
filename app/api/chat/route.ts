import { anthropic } from "@ai-sdk/anthropic";
import { streamText, convertToModelMessages, tool, stepCountIs, type UIMessage } from "ai";
import { z } from "zod";

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const resultat = streamText({
    model: anthropic("claude-sonnet-4-6"),
    messages: await convertToModelMessages(messages),
    stopWhen: stepCountIs(5),
    tools: {
      obtenir_meteo: tool({
        description: "Renvoie la météo actuelle pour une ville donnée",
        inputSchema: z.object({
          ville: z.string().describe("Nom de la ville"),
        }),
        execute: async ({ ville }) => {
          return { ville, temperature: "22°C", condition: "ensoleillé" };
        },
      }),
    },
  });

  return resultat.toUIMessageStreamResponse();
}