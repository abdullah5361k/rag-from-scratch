import fs from "fs";
import path from "path";
import { chunk } from "./chunk";
import { embed } from "./embed";
import { save, type Record } from "./store";

async function main() {
  const records: Record[] = [];
  for (const file of fs.readdirSync("data")) {
    const text = fs.readFileSync(path.join("data", file), "utf-8");
    for (const piece of chunk(text)) {
      records.push({
        text: piece,
        embedding: await embed(piece),
        source: file,
      });
    }
  }
  save(records);
  console.log(`Embedded ${records.length} chunks`);
}
main();
