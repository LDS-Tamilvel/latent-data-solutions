import type { DatasetRow } from "@/types/dataset";
import { Card } from "@/components/ui/Card";

interface DataPreviewTableProps {
  rows: DatasetRow[];
}

export function DataPreviewTable({ rows }: DataPreviewTableProps) {
  if (rows.length === 0) return null;

  const columns = Object.keys(rows[0] ?? {});

  return (
    <Card className="overflow-hidden p-0">
      <div className="border-b border-slate-200 px-6 py-4">
        <h3 className="text-lg font-semibold text-slate-950">Preview</h3>
        <p className="text-sm text-slate-500">First {rows.length} rows detected from the uploaded file.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50">
            <tr>
              {columns.map((column) => (
                <th key={column} className="px-4 py-3 text-left font-medium text-slate-600">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className="border-t border-slate-100">
                {columns.map((column) => (
                  <td key={`${index}-${column}`} className="px-4 py-3 text-slate-700">
                    {row[column] === null ? "—" : String(row[column])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
