import { Card } from "@/components/ui/Card";

interface PowerBIEmbedProps {
  title: string;
  description: string;
  href: string;
}

export function PowerBIEmbed({ title, description, href }: PowerBIEmbedProps) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="border-b border-slate-200 px-6 py-5">
        <h3 className="text-2xl font-semibold text-slate-950">{title}</h3>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">{description}</p>
      </div>
      <div className="bg-slate-100 p-4">
        <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white">
          <iframe title={title} src={href} className="h-[560px] w-full" allowFullScreen />
        </div>
      </div>
    </Card>
  );
}
