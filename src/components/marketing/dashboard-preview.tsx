import { chartBars, dashboardMetrics } from "@/constants/marketing";

export function DashboardPreview() {
  return (
    <div
      id="demo"
      className="reveal overflow-hidden rounded-2xl border border-black/10 bg-dark text-white shadow-glow lg:[animation:float_5s_ease-in-out_infinite] lg:[transform:perspective(1100px)_rotateY(-8deg)_rotateX(4deg)]"
      aria-label="Aperçu du dashboard Shoppa"
    >
      <div className="flex min-h-12 items-center gap-2 border-b border-white/10 bg-white/10 px-5">
        <span className="h-2.5 w-2.5 rounded-full bg-primary" />
        <span className="h-2.5 w-2.5 rounded-full bg-success" />
        <span className="h-2.5 w-2.5 rounded-full bg-danger" />
        <strong className="ml-2 font-mono text-xs text-white/60">shoppa.tn/dashboard</strong>
      </div>

      <div className="grid min-h-[420px] md:grid-cols-[132px_1fr]">
        <aside className="hidden border-r border-white/10 bg-black/30 p-5 md:block">
          <b className="mb-8 block font-display">Shoppa</b>
          {["bg-primary", "bg-white/15", "bg-white/15", "bg-white/15"].map((color, index) => (
            <span key={index} className={`my-4 block h-3 rounded-full ${color}`} />
          ))}
        </aside>

        <div className="p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <small className="font-bold text-white/60">Revenus ce mois</small>
              <h2 className="mt-1 text-3xl font-extrabold">18 420 TND</h2>
            </div>
            <button className="rounded-lg bg-primary px-4 py-2 text-sm font-black text-dark" type="button">
              Exporter
            </button>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {dashboardMetrics.map(([label, value]) => (
              <article key={label} className="rounded-xl border border-white/10 bg-white/10 p-4">
                <span className="font-bold text-white/60">{label}</span>
                <strong className="mt-2 block text-xl">{value}</strong>
              </article>
            ))}
          </div>

          <div className="mt-6 flex h-36 items-end gap-3 rounded-xl border border-white/10 bg-black/20 p-5">
            {chartBars.map((height) => (
              <span
                key={height}
                className="min-w-4 flex-1 rounded-t-full bg-gradient-to-b from-primary to-primary/30"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>

          <div className="mt-5 grid gap-3">
            <span className="h-4 rounded-full bg-white/15" />
            <span className="h-4 w-10/12 rounded-full bg-white/15" />
            <span className="h-4 w-8/12 rounded-full bg-white/15" />
          </div>
        </div>
      </div>
    </div>
  );
}
