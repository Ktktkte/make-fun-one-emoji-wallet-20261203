// One Emoji for Your Wallet Today — make.fun program/v1 entry.
//
// The wallet is dead. RIP. One emoji says it all:
//   🪦 U+1FAA6 HEADSTONE
//
// This program writes exactly that one emoji — and nothing else —
// to $MAKEFUN_OUTPUT_DIR/entry.txt: 4 UTF-8 bytes, no trailing
// newline, no BOM, no extra file content.
//
// Rules honoured: output path comes only from MAKEFUN_OUTPUT_DIR;
// entry files resolve relative to this script file (fileURLToPath +
// dirname), never process.cwd(); the output directory is only
// created (mkdirSync), never removed.
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Resolve paths relative to this script file, never process.cwd().
const here = dirname(fileURLToPath(import.meta.url));
void here;

// The single chosen emoji, built from its code point so the exact
// bytes are unambiguous: U+1FAA6 -> UTF-8 f0 9f aa a6.
const EMOJI = String.fromCodePoint(0x1faa6);
if ([...EMOJI].length !== 1) {
  throw new Error("entry must be exactly one emoji");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, EMOJI, "utf8");

// Read back what we wrote so a silent write failure can never slip through.
const written = readFileSync(outPath, "utf8");
if (written !== EMOJI) {
  throw new Error("entry.txt was not written correctly");
}
