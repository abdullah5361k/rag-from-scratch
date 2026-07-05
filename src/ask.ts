import "dotenv/config";
import readline from "readline";
import { retrieve } from "./retrieve";
import { generate } from "./generate";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(): void {
  rl.question("\nQuestion: ", async (q) => {
    if (!q.trim()) return ask();
    const context = await retrieve(q);
    console.log(
      "Retrieved from:",
      context.map((c) => c.source),
    ); // watch retrieval happen
    console.log("\nAnswer:", await generate(q, context));
    ask();
  });
}
ask();
