"use client";

import { useState } from "react";
import { buildDatasetAnalysis } from "@/lib/analytics";
import { parseCsv } from "@/lib/parsers/csvParser";
import { parseJson } from "@/lib/parsers/jsonParser";
import { parseYaml } from "@/lib/parsers/yamlParser";
import { parseXlsx } from "@/lib/parsers/xlsxParser";
import { validateUploadFile } from "@/lib/validators";
import type { DatasetAnalysis, DatasetRow } from "@/types/dataset";

function getFileType(fileName: string) {
  return fileName.split(".").pop()?.toLowerCase() ?? "";
}

async function parseFileData(file: File): Promise<DatasetRow[]> {
  const fileType = getFileType(file.name);

  if (fileType === "csv") {
    return parseCsv(await file.text());
  }

  if (fileType === "json") {
    return parseJson(await file.text());
  }

  if (fileType === "yaml" || fileType === "yml") {
    return parseYaml(await file.text());
  }

  if (fileType === "xlsx" || fileType === "xls") {
    return parseXlsx(file);
  }

  throw new Error("Unsupported file type.");
}

export function useFileParser() {
  const [analysis, setAnalysis] = useState<DatasetAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isParsing, setIsParsing] = useState(false);

  const parseFile = async (file: File) => {
    const validation = validateUploadFile(file);
    if (!validation.valid) {
      setError(validation.error ?? "Invalid upload.");
      return null;
    }

    setError(null);
    setIsParsing(true);

    try {
      const rows = await parseFileData(file);
      const result = buildDatasetAnalysis(rows, file.name, getFileType(file.name));
      setAnalysis(result);
      setIsParsing(false);
      return result;
    } catch (caughtError) {
      const message = caughtError instanceof Error ? caughtError.message : "Unable to parse file.";
      setError(message);
      setIsParsing(false);
      return null;
    }
  };

  return {
    analysis,
    error,
    isParsing,
    parseFile,
    reset: () => {
      setAnalysis(null);
      setError(null);
    }
  };
}
