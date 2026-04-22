import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2).max(60),
  email: z.string().email(),
  password: z.string().min(8).max(100)
});

export const contactSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  phone: z.string().max(30).optional().or(z.literal("")),
  company: z.string().max(80).optional().or(z.literal("")),
  interest: z.string().max(80).optional().or(z.literal("")),
  goal: z.string().max(120).optional().or(z.literal("")),
  message: z.string().min(10).max(3000)
});

export const aiInsightSchema = z.object({
  fileName: z.string().min(1),
  fileType: z.string().min(1),
  rowCount: z.number().nonnegative(),
  columnCount: z.number().nonnegative(),
  summary: z.string().min(1),
  schema: z.array(
    z.object({
      name: z.string(),
      type: z.enum(["number", "date", "boolean", "text", "empty"]),
      completeness: z.number(),
      uniqueCount: z.number(),
      sampleValues: z.array(z.union([z.string(), z.number(), z.boolean(), z.null()]))
    })
  ),
  kpis: z.array(
    z.object({
      label: z.string(),
      value: z.string(),
      helper: z.string()
    })
  ),
  charts: z
    .array(
      z.object({
        id: z.string(),
        type: z.enum(["bar", "line", "pie"]),
        title: z.string(),
        dataKey: z.string(),
        categoryKey: z.string(),
        data: z.array(z.record(z.union([z.string(), z.number()])))
      })
    )
    .optional()
});

export const demoSessionSchema = z.object({
  trackSlug: z.string().optional(),
  fileName: z.string().min(1),
  fileType: z.string().min(1),
  rowCount: z.number().nonnegative(),
  columnCount: z.number().nonnegative(),
  schema: z.unknown(),
  kpis: z.unknown(),
  chartData: z.unknown(),
  aiInsight: z.string().optional()
});

const allowedExtensions = [".csv", ".xlsx", ".xls", ".json", ".yaml", ".yml"];
const allowedTypes = new Set([
  "text/csv",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
  "application/json",
  "text/yaml",
  "application/x-yaml",
  "text/plain"
]);

export function validateUploadFile(file: File) {
  const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
  if (!allowedExtensions.includes(extension)) {
    return { valid: false, error: "Use CSV, XLSX, JSON, or YAML files only." };
  }

  if (file.size > 10 * 1024 * 1024) {
    return { valid: false, error: "File size must be below 10MB." };
  }

  if (file.type && !allowedTypes.has(file.type)) {
    return { valid: false, error: `Unsupported file type: ${file.type}` };
  }

  return { valid: true };
}
