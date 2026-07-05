import fs from "fs";

export type Record = { text: string; embedding: number[]; source: string };

export const save = (records: Record[], path = "store.json") =>
  fs.writeFileSync(path, JSON.stringify(records));

export const load = (path = "store.json"): Record[] =>
  JSON.parse(fs.readFileSync(path, "utf-8"));
