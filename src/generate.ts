import Groq from "groq-sdk";
import type { Record } from "./store";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function generate(
  query: string,
  context: Record[],
): Promise<string> {
  const contextText = context
    .map((c, i) => `[${i + 1}] ${c.text}`)
    .join("\n\n");
  const completion = await groq.chat.completions.create({
    model: "openai/gpt-oss-20b",
    messages: [
      {
        role: "system",
        content:
          "Answer using ONLY the context below. If the answer is not in the context, say you don't know.\n\n" +
          contextText,
      },
      { role: "user", content: query },
    ],
  });
  return completion.choices[0].message.content ?? "";
}
