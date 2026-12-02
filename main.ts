// Last Words at One Percent — make.fun entry
// The single line a phone battery says at 1% before the screen goes black.
// One line, 196 characters. Deterministic, stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I warned you at twenty percent, I begged at ten, I screamed at five, and you said just one more video, so this is my last percent: the charger is in the kitchen and your 6 a.m. alarm dies with me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
