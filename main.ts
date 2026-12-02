import * as fs from "node:fs";

// One-line excuse for being late to work: the neighbour's parrot learned
// the alarm sound and has been cancelling it. The joke is the thief is
// not a person but a bird with a perfect ear — the alarm still rings, it
// just rings from the wrong beak, and the owner sleeps through their own
// wake-up call because the parrot "answered" it. The second beat, "for a
// week", turns a one-off accident into an ongoing conspiracy the boss
// can picture: a parrot running a quiet, feathered campaign against
// punctuality, one cancelled alarm at a time.
const text =
  "My neighbour's parrot learned my alarm sound and has been cancelling it for a week.";

// Gate: one line, 1-140 characters, UTF-8, not only whitespace.
// The line is 83 characters, all ASCII, so the file is 83 bytes.
// The gate counts characters, not bytes.
if (text.length !== 83) {
  throw new Error(`Expected the 83-character excuse, got ${text.length}`);
}
if (text.length < 1 || text.length > 140) {
  throw new Error(`Expected 1-140 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
