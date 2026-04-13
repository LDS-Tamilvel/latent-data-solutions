import ReactMarkdown from "react-markdown";
import { Card } from "@/components/ui/Card";

interface AIInsightPanelProps {
  content: string;
}

export function AIInsightPanel({ content }: AIInsightPanelProps) {
  return (
    <Card>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-950">AI-powered insight</h3>
          <p className="text-sm text-slate-500">Narrative interpretation for the uploaded dataset.</p>
        </div>
      </div>
      <article className="prose prose-invert mt-6 max-w-none text-sm">
        <ReactMarkdown>{content}</ReactMarkdown>
      </article>
    </Card>
  );
}
