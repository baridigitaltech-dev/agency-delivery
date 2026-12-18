import { Reveal } from "@/components/landing/Reveal";
import type { FunnelConfig } from "@/lib/types";

export function PartnershipModel({ funnel }: { funnel: FunnelConfig }) {
  if (!funnel.partnership) return null;
  const { title, lede, note, columns } = funnel.partnership;

  return (
    <section id="partnership" className="bg-navy py-20 text-white md:py-28" aria-labelledby="partnership-title">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d7c08a]">Partnership model</p>
          <h2 id="partnership-title" className="mt-3 font-display text-4xl font-semibold tracking-tight">
            {title}
          </h2>
          <p className="mt-4 text-base leading-7 text-[#d5dced]">{lede}</p>
        </Reveal>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {columns.map((column, index) => (
            <Reveal key={column.title} className="h-full">
              <article
                className={`h-full rounded-[18px] p-6 ${
                  index === 1 ? "bg-white text-navy shadow-[0_18px_44px_rgba(0,0,0,0.18)]" : "border border-white/15 bg-white/5"
                }`}
              >
                <h3 className={`text-xs font-semibold uppercase tracking-[0.14em] ${index === 1 ? "text-blue" : "text-[#d7c08a]"}`}>
                  {column.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {column.points.map((point) => (
                    <li
                      key={point}
                      className={`border-t pt-3 text-sm leading-6 ${index === 1 ? "border-line text-muted" : "border-white/15 text-[#d5dced]"}`}
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-6 text-[#b7c0d4]">{note}</p>
      </div>
    </section>
  );
}
