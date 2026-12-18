import { Blocks, Clapperboard, Globe, LayoutTemplate, Magnet, Megaphone, Smartphone, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { BookLink } from "@/components/analytics/TrackedActions";
import { Reveal } from "@/components/landing/Reveal";
import type { FunnelConfig } from "@/lib/types";

const icons: Record<string, LucideIcon> = {
  "web-development": Globe,
  "ui-ux-design": LayoutTemplate,
  "app-development": Smartphone,
  "software-development": Blocks,
  "video-editing": Clapperboard,
  "social-media-growth": Megaphone,
  "crm-erp": Workflow,
  "lead-generation": Magnet,
};

const spans = [
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-1",
  "lg:col-span-1",
  "lg:col-span-1",
  "lg:col-span-1",
  "lg:col-span-2",
  "lg:col-span-2",
];

export function CapabilityGrid({ funnel }: { funnel: FunnelConfig }) {
  if (!funnel.capabilities) return null;
  const { title, lede, note, items } = funnel.capabilities;

  return (
    <section id="solutions" className="bg-paper py-20 md:py-28" aria-labelledby="capabilities-title">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue">Capabilities</p>
          <h2 id="capabilities-title" className="mt-3 font-display text-4xl font-semibold tracking-tight text-navy">
            {title}
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">{lede}</p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => {
            const Icon = icons[item.id] ?? Blocks;
            return (
              <Reveal key={item.id} className={`h-full ${spans[index] ?? "lg:col-span-1"}`}>
                <article className="flex h-full flex-col rounded-[18px] border border-line bg-white p-6 shadow-[0_10px_30px_rgba(15,35,56,0.04)]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-soft text-blue">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-navy">{item.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-muted">{item.body}</p>
                  <BookLink
                    funnel={funnel.slug}
                    serviceId={item.id}
                    location="capability"
                    variant="outline"
                    className="mt-5"
                  >
                    <span>Discuss {item.title}</span>
                    <span aria-hidden="true">→</span>
                  </BookLink>
                </article>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-6 text-muted">{note}</p>
      </div>
    </section>
  );
}
