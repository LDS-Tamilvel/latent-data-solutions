import yaml from "js-yaml";
import type { DatasetRow } from "@/types/dataset";

function normalizeRecord(record: Record<string, unknown>) {
  return Object.fromEntries(
    Object.entries(record).map(([key, value]) => [key, typeof value === "object" ? JSON.stringify(value) : (value as string | number | boolean | null)])
  ) as DatasetRow;
}

export function parseYaml(text: string) {
  const parsed = yaml.load(text);

  if (Array.isArray(parsed)) {
    return parsed.filter((value): value is Record<string, unknown> => typeof value === "object" && value !== null).map(normalizeRecord);
  }

  if (typeof parsed === "object" && parsed !== null) {
    return [normalizeRecord(parsed as Record<string, unknown>)];
  }

  throw new Error("YAML file must contain an object or array of objects.");
}
