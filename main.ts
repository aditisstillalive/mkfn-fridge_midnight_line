// One Line: The Fridge at Midnight — make.fun entry.
// Writes the chosen one-liner to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "At midnight I eat cheese standing at the open fridge, because a chair would make it premeditated.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
