import { mkdirSync, writeFileSync } from "node:fs";

const program = `import { readFileSync } from "node:fs";

// JSON cleanup: keep the first record for each id, then sort the
// survivors by ascending numeric id, preserving every field.
const records = JSON.parse(readFileSync(0, "utf8"));

// One pass: index the first record seen for each id. Later records
// with the same id are duplicates and are dropped, whatever data
// they carry.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}

// Compare ids directly instead of subtracting: subtraction of two
// large safe integers can lose precision, while < stays exact for
// negatives and for ids near Number.MAX_SAFE_INTEGER alike. Ids are
// unique after de-duplication, so the comparison never ties.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : 1,
);

process.stdout.write(JSON.stringify(cleaned) + "\\n");
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program, "utf8");
