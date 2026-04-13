import type { ChartConfig, ColumnProfile, DatasetAnalysis, DatasetRow, KPI, PrimitiveValue } from "@/types/dataset";

function coerceValue(value: PrimitiveValue): PrimitiveValue {
  if (value === null || value === undefined) return null;
  if (typeof value === "number" || typeof value === "boolean") return value;

  const trimmed = String(value).trim();
  if (!trimmed) return null;

  const numeric = Number(trimmed.replace(/,/g, ""));
  if (!Number.isNaN(numeric) && trimmed.match(/^[-+]?\d[\d,]*(\.\d+)?$/)) {
    return numeric;
  }

  if (/^(true|false|yes|no)$/i.test(trimmed)) {
    return /^(true|yes)$/i.test(trimmed);
  }

  const parsedDate = Date.parse(trimmed);
  if (!Number.isNaN(parsedDate) && /[-/]/.test(trimmed)) {
    return new Date(parsedDate).toISOString().slice(0, 10);
  }

  return trimmed;
}

function inferColumnType(values: PrimitiveValue[]) {
  const nonNull = values.filter((value) => value !== null);
  if (nonNull.length === 0) return "empty" as const;

  const score = {
    number: 0,
    date: 0,
    boolean: 0,
    text: 0
  };

  for (const value of nonNull) {
    if (typeof value === "number") score.number += 1;
    else if (typeof value === "boolean") score.boolean += 1;
    else if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) score.date += 1;
    else score.text += 1;
  }

  const winner = Object.entries(score).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "text";
  return winner as ColumnProfile["type"];
}

function buildSchema(rows: DatasetRow[]) {
  const columns = Array.from(
    rows.reduce((set, row) => {
      Object.keys(row).forEach((key) => set.add(key));
      return set;
    }, new Set<string>())
  );

  return columns.map<ColumnProfile>((column) => {
    const values = rows.map((row) => coerceValue(row[column] ?? null));
    const nonNull = values.filter((value) => value !== null);

    return {
      name: column,
      type: inferColumnType(values),
      completeness: rows.length === 0 ? 0 : Number(((nonNull.length / rows.length) * 100).toFixed(1)),
      uniqueCount: new Set(nonNull.map((value) => String(value))).size,
      sampleValues: nonNull.slice(0, 3)
    };
  });
}

function scoreColumnName(name: string, patterns: RegExp[]) {
  const lowered = name.toLowerCase();
  return patterns.reduce((score, pattern) => (pattern.test(lowered) ? score + 1 : score), 0);
}

function getColumnValues(rows: DatasetRow[], columnName: string) {
  return rows.map((row) => coerceValue(row[columnName] ?? null)).filter((value) => value !== null);
}

function getNumericStats(rows: DatasetRow[], columnName: string) {
  const values = getColumnValues(rows, columnName)
    .map((value) => Number(value))
    .filter((value) => !Number.isNaN(value));

  const total = values.reduce((sum, value) => sum + value, 0);
  const average = values.length ? total / values.length : 0;
  const min = values.length ? Math.min(...values) : 0;
  const max = values.length ? Math.max(...values) : 0;

  return { values, total, average, min, max };
}

function choosePrimaryNumericColumn(rows: DatasetRow[], schema: ColumnProfile[]) {
  const numericColumns = schema.filter((column) => column.type === "number");
  if (numericColumns.length === 0) return null;

  return [...numericColumns]
    .map((column) => {
      const stats = getNumericStats(rows, column.name);
      const semanticScore = scoreColumnName(column.name, [
        /revenue/,
        /sales?/,
        /amount/,
        /total/,
        /cost/,
        /profit/,
        /margin/,
        /price/,
        /value/,
        /qty|quantity/,
        /count/
      ]);

      return {
        column,
        stats,
        score:
          semanticScore * 10 +
          Math.min(column.completeness, 100) +
          Math.log10(Math.abs(stats.total) + 10) * 8 +
          Math.log10(stats.max - stats.min + 10) * 5
      };
    })
    .sort((a, b) => b.score - a.score)[0];
}

function choosePrimaryDimensionColumn(schema: ColumnProfile[]) {
  const textColumns = schema.filter((column) => column.type === "text");
  if (textColumns.length === 0) return null;

  return [...textColumns]
    .map((column) => {
      const semanticScore = scoreColumnName(column.name, [
        /region/,
        /department/,
        /category/,
        /segment/,
        /customer/,
        /product/,
        /channel/,
        /team/,
        /manager/,
        /status/,
        /type/
      ]);

      const cardinalityPenalty = column.uniqueCount > 40 ? 25 : 0;
      const usabilityBonus = column.uniqueCount >= 2 && column.uniqueCount <= 20 ? 20 : 0;

      return {
        column,
        score: semanticScore * 10 + column.completeness + usabilityBonus - cardinalityPenalty
      };
    })
    .sort((a, b) => b.score - a.score)[0];
}

function chooseDateColumn(schema: ColumnProfile[]) {
  const dateColumns = schema.filter((column) => column.type === "date");
  if (dateColumns.length === 0) return null;

  return [...dateColumns]
    .map((column) => ({
      column,
      score: scoreColumnName(column.name, [/date/, /month/, /day/, /period/, /created/, /updated/]) * 10 + column.completeness
    }))
    .sort((a, b) => b.score - a.score)[0];
}

function aggregateByCategory(rows: DatasetRow[], categoryKey: string, valueKey?: string) {
  const totals = new Map<string, number>();

  for (const row of rows) {
    const category = String(coerceValue(row[categoryKey] ?? "Unknown") ?? "Unknown");
    const amount = valueKey ? Number(coerceValue(row[valueKey] ?? 0) ?? 0) : 1;
    totals.set(category, (totals.get(category) ?? 0) + amount);
  }

  return Array.from(totals.entries())
    .map(([category, total]) => ({ [categoryKey]: category, value: Number(total.toFixed(2)) }))
    .sort((a, b) => Number(b.value) - Number(a.value))
    .slice(0, 8);
}

function aggregateByDate(rows: DatasetRow[], dateKey: string, valueKey: string) {
  const totals = new Map<string, number>();

  for (const row of rows) {
    const date = String(coerceValue(row[dateKey] ?? "Unknown") ?? "Unknown");
    const amount = Number(coerceValue(row[valueKey] ?? 0) ?? 0);
    totals.set(date, (totals.get(date) ?? 0) + amount);
  }

  return Array.from(totals.entries())
    .map(([date, total]) => ({ [dateKey]: date, [valueKey]: Number(total.toFixed(2)) }))
    .sort((a, b) => String(a[dateKey]).localeCompare(String(b[dateKey])))
    .slice(0, 18);
}

function buildCharts(rows: DatasetRow[], schema: ColumnProfile[]) {
  const charts: ChartConfig[] = [];
  const primaryMetric = choosePrimaryNumericColumn(rows, schema);
  const primaryDimension = choosePrimaryDimensionColumn(schema);
  const primaryDate = chooseDateColumn(schema);

  if (primaryDate && primaryMetric) {
    charts.push({
      id: "date-trend",
      type: "line",
      title: `${primaryMetric.column.name} over ${primaryDate.column.name}`,
      categoryKey: primaryDate.column.name,
      dataKey: primaryMetric.column.name,
      data: aggregateByDate(rows, primaryDate.column.name, primaryMetric.column.name)
    });
  } else if (primaryMetric) {
    charts.push({
      id: "row-trend",
      type: "line",
      title: `Trend of ${primaryMetric.column.name}`,
      categoryKey: "index",
      dataKey: primaryMetric.column.name,
      data: rows.slice(0, 20).map((row, index) => ({
        index: `Row ${index + 1}`,
        [primaryMetric.column.name]: Number(coerceValue(row[primaryMetric.column.name] ?? 0) ?? 0)
      }))
    });
  }

  if (primaryMetric && primaryDimension) {
    charts.push({
      id: "dimension-comparison",
      type: "bar",
      title: `${primaryMetric.column.name} by ${primaryDimension.column.name}`,
      categoryKey: primaryDimension.column.name,
      dataKey: primaryMetric.column.name,
      data: aggregateByCategory(rows, primaryDimension.column.name, primaryMetric.column.name).map((entry) => ({
        [primaryDimension.column.name]: entry[primaryDimension.column.name] as string,
        [primaryMetric.column.name]: Number(entry.value)
      }))
    });
  }

  if (primaryDimension) {
    charts.push({
      id: "distribution",
      type: "pie",
      title: `${primaryDimension.column.name} distribution`,
      categoryKey: primaryDimension.column.name,
      dataKey: "count",
      data: aggregateByCategory(rows, primaryDimension.column.name).map((entry) => ({
        [primaryDimension.column.name]: entry[primaryDimension.column.name] as string,
        count: Number(entry.value)
      }))
    });
  }

  return charts;
}

function buildKpis(rows: DatasetRow[], schema: ColumnProfile[]) {
  const completeness =
    schema.length === 0
      ? 0
      : Number((schema.reduce((sum, column) => sum + column.completeness, 0) / schema.length).toFixed(1));
  const primaryMetric = choosePrimaryNumericColumn(rows, schema);
  const primaryDimension = choosePrimaryDimensionColumn(schema);
  const primaryDate = chooseDateColumn(schema);

  const kpis: KPI[] = [
    {
      label: "Rows processed",
      value: rows.length.toLocaleString("en-IN"),
      helper: "Total records parsed from the uploaded file"
    },
    {
      label: "Columns profiled",
      value: schema.length.toString(),
      helper: "Distinct fields detected in the dataset"
    },
    {
      label: "Data completeness",
      value: `${completeness}%`,
      helper: "Average non-empty coverage across all columns"
    }
  ];

  if (primaryMetric) {
    const stats = primaryMetric.stats;
    kpis.push({
      label: `Primary metric: ${primaryMetric.column.name}`,
      value: stats.total.toLocaleString("en-IN", { maximumFractionDigits: 2 }),
      helper: `Total across ${stats.values.length} populated records`
    });

    kpis.push({
      label: `Average ${primaryMetric.column.name}`,
      value: stats.average.toLocaleString("en-IN", { maximumFractionDigits: 2 }),
      helper: `Range ${stats.min.toLocaleString("en-IN", { maximumFractionDigits: 2 })} to ${stats.max.toLocaleString("en-IN", {
        maximumFractionDigits: 2
      })}`
    });
  }

  if (primaryDimension) {
    kpis.push({
      label: "Primary grouping",
      value: primaryDimension.column.name,
      helper: `${primaryDimension.column.uniqueCount} distinct categories detected`
    });
  }

  if (primaryDate) {
    const dateValues = getColumnValues(rows, primaryDate.column.name).map(String).sort();
    kpis.push({
      label: "Time coverage",
      value: `${dateValues[0] ?? "N/A"} → ${dateValues.at(-1) ?? "N/A"}`,
      helper: `Best candidate time column is ${primaryDate.column.name}`
    });
  }

  return kpis.slice(0, 6);
}

function buildSummary(rows: DatasetRow[], schema: ColumnProfile[], charts: ChartConfig[]) {
  const primaryMetric = choosePrimaryNumericColumn(rows, schema);
  const primaryDimension = choosePrimaryDimensionColumn(schema);
  const primaryDate = chooseDateColumn(schema);
  const sparseColumns = schema.filter((column) => column.completeness < 80).map((column) => column.name);
  const identifierColumns = schema
    .filter((column) => column.type === "text" && column.uniqueCount >= Math.max(4, Math.floor(rows.length * 0.8)))
    .map((column) => column.name)
    .slice(0, 2);

  let summary = `Dataset contains ${rows.length} rows and ${schema.length} columns. `;

  if (primaryMetric) {
    summary += `Most decision-ready numeric field is ${primaryMetric.column.name}. `;
  }

  if (primaryDimension) {
    summary += `Best grouping column is ${primaryDimension.column.name}. `;
  }

  if (primaryDate) {
    summary += `Time analysis can be anchored on ${primaryDate.column.name}. `;
  }

  if (identifierColumns.length > 0) {
    summary += `Potential identifier columns: ${identifierColumns.join(", ")}. `;
  }

  if (sparseColumns.length > 0) {
    summary += `Columns needing data-quality review: ${sparseColumns.slice(0, 3).join(", ")}. `;
  }

  summary += `Recommended visuals: ${charts.map((chart) => chart.title).join(", ") || "descriptive exploration"}.`;

  return summary.trim();
}

function computeDimensionHighlights(rows: DatasetRow[], schema: ColumnProfile[]) {
  const primaryMetric = choosePrimaryNumericColumn(rows, schema);
  const primaryDimension = choosePrimaryDimensionColumn(schema);

  if (!primaryMetric || !primaryDimension) return null;

  const breakdown = aggregateByCategory(rows, primaryDimension.column.name, primaryMetric.column.name);
  const total = breakdown.reduce((sum, entry) => sum + Number(entry.value), 0);
  const top = breakdown[0];
  if (!top || total === 0) return null;

  return {
    metric: primaryMetric.column.name,
    dimension: primaryDimension.column.name,
    topLabel: String(top[primaryDimension.column.name]),
    topValue: Number(top.value),
    share: Number(((Number(top.value) / total) * 100).toFixed(1))
  };
}

export function buildDatasetAnalysis(rows: DatasetRow[], fileName: string, fileType: string): DatasetAnalysis {
  const normalizedRows = rows.map((row) =>
    Object.fromEntries(Object.entries(row).map(([key, value]) => [key, coerceValue(value)]))
  );

  const schema = buildSchema(normalizedRows);
  const charts = buildCharts(normalizedRows, schema);
  const kpis = buildKpis(normalizedRows, schema);
  const summary = buildSummary(normalizedRows, schema, charts);

  return {
    fileName,
    fileType,
    rowCount: normalizedRows.length,
    columnCount: schema.length,
    previewRows: normalizedRows.slice(0, 8),
    schema,
    kpis,
    charts,
    summary
  };
}

export function buildFallbackInsight(analysis: DatasetAnalysis) {
  const numericColumns = analysis.schema.filter((column) => column.type === "number").map((column) => column.name);
  const sparseColumns = analysis.schema.filter((column) => column.completeness < 80).map((column) => column.name);
  const dimensionHighlights = computeDimensionHighlights(analysis.previewRows, analysis.schema);

  return [
    "## Executive summary",
    analysis.summary,
    "",
    "## Business signals",
    `- Most actionable numeric columns detected: ${numericColumns.length > 0 ? numericColumns.join(", ") : "none detected"}.`,
    `- Best immediate visualization path: ${analysis.charts.length > 0 ? analysis.charts.map((chart) => chart.title).join(", ") : "descriptive profiling"}.`,
    dimensionHighlights
      ? `- In the current preview, ${dimensionHighlights.topLabel} leads ${dimensionHighlights.dimension} and accounts for about ${dimensionHighlights.share}% of ${dimensionHighlights.metric}.`
      : "- Category concentration can be measured once a clear dimension and metric pair is available.",
    "",
    "## Risks and data quality",
    `- Columns below 80% completeness: ${sparseColumns.length > 0 ? sparseColumns.join(", ") : "no major completeness gaps detected"}.`,
    "- Confirm whether high-cardinality text columns are identifiers or fragmented naming patterns before building dashboards.",
    "",
    "## Recommended next actions",
    "- Promote the primary metric, primary grouping column, and time column into the first dashboard page.",
    "- Validate business definitions for totals, counts, and status fields before stakeholder rollout.",
    "- Add exception filters around low-completeness or high-variance columns for management review."
  ].join("\n");
}
