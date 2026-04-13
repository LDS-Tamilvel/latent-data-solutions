export type PrimitiveValue = string | number | boolean | null;

export type DatasetRow = Record<string, PrimitiveValue>;

export type ColumnType = "number" | "date" | "boolean" | "text" | "empty";

export interface ColumnProfile {
  name: string;
  type: ColumnType;
  completeness: number;
  uniqueCount: number;
  sampleValues: PrimitiveValue[];
}

export interface KPI {
  label: string;
  value: string;
  helper: string;
}

export interface ChartConfig {
  id: string;
  type: "bar" | "line" | "pie";
  title: string;
  dataKey: string;
  categoryKey: string;
  data: Array<Record<string, string | number>>;
}

export interface DatasetAnalysis {
  fileName: string;
  fileType: string;
  rowCount: number;
  columnCount: number;
  previewRows: DatasetRow[];
  schema: ColumnProfile[];
  kpis: KPI[];
  charts: ChartConfig[];
  summary: string;
}
