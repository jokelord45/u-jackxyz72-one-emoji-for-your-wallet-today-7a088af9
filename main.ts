import { mkdirSync, writeFileSync } from "node:fs";

// One emoji for my wallet today.
// Revised pick: not the red chart — every broke wallet picks that.
// This wallet is melting: a bag of free mints nobody buys, tokens with no
// price to claim, a listing sitting unsold. The money is not crashing,
// it is quietly dissolving while I watch. That is the melting face.
const emoji = "🫠";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", emoji, "utf8");
