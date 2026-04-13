import Papa from "papaparse";
import type { DatasetRow } from "@/types/dataset";

export function parseCsv(text: string) {
  const result = Papa.parse<DatasetRow>(text, {
    header: true,
    skipEmptyLines: true,
    dynamicTyping: false
  });

  if (result.errors.length > 0) {
    throw new Error(result.errors[0]?.message || "Unable to parse CSV file.");
  }

  return result.data;
}
