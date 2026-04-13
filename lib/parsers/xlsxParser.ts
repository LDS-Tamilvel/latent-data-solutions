import type { DatasetRow } from "@/types/dataset";

export async function parseXlsx(file: File) {
  const XLSX = await import("xlsx");
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: "array" });
  const firstSheetName = workbook.SheetNames[0];

  if (!firstSheetName) {
    throw new Error("Spreadsheet does not contain any sheets.");
  }

  const worksheet = workbook.Sheets[firstSheetName];
  const data = XLSX.utils.sheet_to_json<Record<string, string | number | boolean | null>>(worksheet, {
    defval: null
  });

  return data as DatasetRow[];
}
