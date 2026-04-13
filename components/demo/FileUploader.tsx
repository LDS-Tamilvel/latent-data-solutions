"use client";

import { UploadCloud } from "lucide-react";
import { Card } from "@/components/ui/Card";

interface FileUploaderProps {
  onFileSelect: (file: File) => void;
  isBusy?: boolean;
}

export function FileUploader({ onFileSelect, isBusy }: FileUploaderProps) {
  return (
    <Card className="border-dashed border-primary/25 bg-white">
      <label className="flex cursor-pointer flex-col items-center justify-center gap-4 rounded-[22px] border border-dashed border-slate-200 bg-slate-50 px-6 py-14 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary-700">
          <UploadCloud className="h-7 w-7" />
        </span>
        <div>
          <h3 className="text-xl font-semibold text-slate-950">Upload a sample dataset</h3>
          <p className="mt-2 text-sm text-slate-600">CSV, XLSX, JSON, or YAML up to 10MB. Files stay in memory only.</p>
        </div>
        <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700">
          {isBusy ? "Processing..." : "Choose file"}
        </span>
        <input
          disabled={isBusy}
          type="file"
          className="hidden"
          accept=".csv,.xlsx,.xls,.json,.yaml,.yml"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) onFileSelect(file);
          }}
        />
      </label>
    </Card>
  );
}
