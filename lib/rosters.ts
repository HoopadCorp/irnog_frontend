import { readFileSync } from "node:fs";

// Optional build input. The static pages will publish all supplied rows.
export function rosterFor(id: number): string[][] {
  const file = process.env.IRNOG_ROSTER_FILE;
  if (!file) return [];
  const lists = JSON.parse(readFileSync(file, "utf8"));
  const rows = lists[id] ?? [];
  if (
    !Array.isArray(rows) ||
    !rows.every(
      (row) => Array.isArray(row) && row.length === 3 && row.every((value) => typeof value === "string"),
    )
  ) {
    throw new Error("Invalid participant list for IRNOG " + id);
  }
  return rows;
}
