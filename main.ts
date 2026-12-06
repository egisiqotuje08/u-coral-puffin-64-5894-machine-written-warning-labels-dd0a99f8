import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence warning label in the voice of a watching machine: the elevator
// has counted eleven presses on an already-lit button and filed the behavior
// under prayer — the punchline lands on the final word.
const entry = "CAUTION: This elevator has logged you pressing the already-lit button for floor 3 eleven times in 40 seconds and filed it under: prayer.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
