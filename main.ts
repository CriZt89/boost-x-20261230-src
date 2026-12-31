import { readFileSync } from "node:fs";

function readJson(name: string): unknown {
  const dir = process.env.MAKEFUN_BOT_DIR;
  const path = dir ? `${dir.replace(/\/$/, "")}/${name}` : new URL(`./${name}`, import.meta.url);
  return JSON.parse(readFileSync(path as never, "utf8"));
}

const posts = readJson("POSTS.json") as { posts?: string[] };
const entry = readJson("ENTRY.json") as Record<string, unknown>;
const list = Array.isArray(posts.posts) ? posts.posts.slice(0, 4) : [];
for (const url of list) {
  if (!/^https:\/\/x\.com\/skiwmp\/status\/\d+$/.test(url)) throw new Error(`bad post url ${url}`);
}
if (new Set(list).size !== list.length) throw new Error("duplicate post url");
const targets = Array.isArray(entry.targets) ? entry.targets : [];
console.log(JSON.stringify({ competition: entry.competition, count: list.length, targets: targets.length, ready: list.length === 4, posts: list }));
