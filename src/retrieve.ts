import { embed } from "./embed";
import { load, type Record } from "./store";

function dot(a: number[], b: number[]): number {
  let s = 0;
  for (let i = 0; i < a.length; i++) s += a[i] * b[i];
  return s; // == cosine similarity, since vectors are normalized
}

export async function retrieve(query: string, k = 4): Promise<Record[]> {
  const store = load();
  const q = await embed(query);
  return store
    .map((r) => ({ r, score: dot(q, r.embedding) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .map((x) => x.r);
}
