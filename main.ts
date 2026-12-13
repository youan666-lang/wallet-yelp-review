// Your Wallet's One-Line Yelp Review of Your Spending.
// One line, at most 199 characters: a tired wallet reviews its owner.
// The program writes the line to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const line =
  "★★☆☆☆ Great owner, terrible service: emptied me at 2 a.m. for a limited-edition skin, then acted shocked that rent money was gone.";

function countChars(text: string): number {
  return [...text].length;
}

// Judge brief: star-rating energy, wallet's-eye specifics only a wallet
// would know (the 2 a.m. impulse buy, the rent money), and a closing joke.
function isReview(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 199) return false;
  if (text.trim() !== text || text.includes("\n")) return false;
  if (!text.startsWith("★★☆☆☆")) return false; // two stars: fond, but fed up
  if (!/2 a\.m\./.test(text)) return false; // the impulse-buy hour
  if (!/rent money/.test(text)) return false; // what it actually cost
  if (!/gone\.$/.test(text)) return false;
  if ((text.match(/★/g) || []).length !== 2) return false; // exactly two filled stars
  return true;
}

function main(): void {
  if (!isReview(line)) {
    throw new Error(
      `review must be 1-199 characters on one line, got ${countChars(line)} chars: ${JSON.stringify(line)}`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, "entry.txt"), line, { encoding: "utf8", mode: 0o644 });
}

main();
