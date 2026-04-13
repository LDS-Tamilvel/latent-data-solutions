import type { DatasetRow } from "@/types/dataset";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function normalizeObject(record: Record<string, unknown>) {
  return Object.fromEntries(
    Object.entries(record).map(([key, value]) => [key, typeof value === "object" ? JSON.stringify(value) : (value as string | number | boolean | null)])
  ) as DatasetRow;
}

export function parseJson(text: string) {
  const parsed = JSON.parse(text) as unknown;

  if (Array.isArray(parsed)) {
    return parsed.filter(isRecord).map(normalizeObject);
  }

  if (isRecord(parsed)) {
    const arrayEntry = Object.values(parsed).find((value) => Array.isArray(value));
    if (Array.isArray(arrayEntry)) {
      return arrayEntry.filter(isRecord).map(normalizeObject);
    }

    return [normalizeObject(parsed)];
  }

  throw new Error("JSON file must contain an object or array of objects.");
}
