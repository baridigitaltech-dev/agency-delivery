const agency = ["Strategy", "Client relationship"];
const delivery = ["Scoped build", "Design or creative"];

export function AgencyPartnershipMockup() {
  return (
    <figure className="relative mx-auto w-full max-w-xl">
      <div className="absolute -right-4 top-8 h-28 w-28 rounded-full bg-[#0891B2]/35 blur-3xl" aria-hidden="true" />
      <div className="relative rounded-[20px] border border-white/15 bg-white p-4 text-[#0F2338] shadow-[0_28px_70px_rgba(0,0,0,0.28)]">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0E7490]">Proposed split</p>
          <span className="rounded-full bg-[#ECFEFF] px-2.5 py-1 text-[10px] font-semibold text-[#245868]">Not a current agreement</span>
        </div>
        <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-stretch gap-2">
          <Panel title="Your agency" items={agency} />
          <div className="flex w-8 items-center justify-center" aria-hidden="true">
            <span className="partner-link h-px w-full bg-[#0891B2]" />
          </div>
          <Panel title="Agreed delivery" items={delivery} />
        </div>
        <p className="mt-3 rounded-xl bg-[#ECFEFF] px-3 py-2 text-[11px] font-medium leading-5 text-[#245868]">
          Only the work named in a proposal. Not an open capacity promise.
        </p>
      </div>
      <figcaption className="mt-3 text-xs leading-5 text-[#c5cde0]">
        Illustrative split of responsibilities. Not an active partnership and not a capacity commitment.
      </figcaption>
    </figure>
  );
}

function Panel({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-[#C5EEF2] bg-[#ECFEFF] p-3">
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0E7490]">{title}</p>
      <ul className="mt-2 space-y-1.5">
        {items.map((item) => (
          <li key={item} className="rounded-lg bg-white px-2 py-1.5 text-[11px] font-semibold text-[#0F2338]">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
