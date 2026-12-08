import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The GPS Has No Idea Where You Are.
// One spoken line from a navigation unit that is completely lost but
// refuses to let that spoil its mood: it opens with a perfectly normal
// instruction, then cheerfully admits it has no idea what the turn
// actually leads to. The joke is the confidence, not a reroute gag.
const LINE =
  "In 200 metres, turn left. I have no idea what's left, but I'm very excited to find out.";

// The bounty gate: exactly one text, 1-200 characters, not only white
// space. The freshness guard keeps the entry honest to the brief: the
// well-worn reroute gag is banned outright, and the line must stay a
// single spoken sentence-flow with no newline smuggling in a second one.
function verifyEntry(text: string): string {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${text.length}`);
  }
  if (text !== text.trim() || text.includes("\n")) {
    throw new Error("entry must be a single clean line");
  }
  if (/recalculat/i.test(text)) {
    throw new Error("entry leans on the banned reroute gag");
  }
  return text;
}

function main(): void {
  const entry = verifyEntry(LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
  // Read it back: a silent short write must never ship as the entry.
  const onDisk = readFileSync("/output/entry.txt", "utf8");
  if (onDisk !== entry) {
    throw new Error("entry.txt does not match the verified entry");
  }
  console.log(entry);
}

main();
