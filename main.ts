import { mkdirSync, writeFileSync } from "node:fs";

// The joke is built from three beats: the setup names the meeting, the
// middle stretches it past its promise, and the final beat lands the turn.
const SETUP = "Our weekly 'quick sync' has run ";
const STRETCH = "ninety minutes every week since 2023";
const TURN = ", and the only thing we've ever synced is our disappointment.";

const BEATS: string[] = [SETUP, STRETCH, TURN];

function assemble(beats: readonly string[]): string {
  let line = "";
  for (const beat of beats) {
    line += beat;
  }
  return line;
}

const entry = assemble(BEATS);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
