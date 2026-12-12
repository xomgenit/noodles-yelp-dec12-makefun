import { mkdirSync, writeFileSync } from "node:fs";

// One line, spoken by the packet itself. Stars first, verdict after.
const review =
  "★☆☆☆☆ I was the emergency flavor he swore was for earthquakes, yet here I am at 2:04 a.m., fork rinsed not washed, watching him Google 'how to fix sleep schedule' with me still in his mouth.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review);
