import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late — I woke up as the office printer, printed my resignation at 8:31, then jammed on page two until IT unplugged me.";

if (excuse.length < 1 || excuse.length > 199) throw new Error("entry.txt must be 1-199 characters");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
