import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <h3 className="font-display text-2xl font-bold text-slate-950">Latent Data Solutions</h3>
          <p className="mt-3 max-w-md text-sm leading-7 text-slate-600">
            A corporate academy experience for SQL, Excel, Python, and AI with guided labs, elegant delivery, and
            certification pathways.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-900">Explore</h4>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <Link href="/programs" className="block hover:text-slate-950">
              Programs
            </Link>
            <Link href="/certification" className="block hover:text-slate-950">
              Certification
            </Link>
            <Link href="/labs" className="block hover:text-slate-950">
              Practice Lab
            </Link>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-900">Contact</h4>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <p>academy@latentdata.com</p>
            <p>India-based academy, open globally</p>
            <p>SQL, Excel, Python, AI, practical labs, certification</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
