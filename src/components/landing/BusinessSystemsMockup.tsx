const links = [
  { label: "Customers", value: "Records and follow-ups" },
  { label: "Sales", value: "Pipeline stages" },
  { label: "Inventory", value: "Stock and orders" },
  { label: "Tasks", value: "Owners and status" },
  { label: "Reporting", value: "Views for management" },
];

export function BusinessSystemsMockup() {
  return (
    <figure className="relative mx-auto w-full max-w-xl">
      <div className="absolute -right-4 top-8 h-28 w-28 rounded-full bg-[#059669]/35 blur-3xl" aria-hidden="true" />
      <div className="relative rounded-[20px] border border-white/15 bg-white p-4 text-[#092D24] shadow-[0_28px_70px_rgba(0,0,0,0.28)]">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#047857]">Operations</p>
          <span className="rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[10px] font-semibold text-[#24584C]">Illustrative</span>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-2xl bg-[#092D24] px-4 py-3 text-white">
          <span className="text-sm font-semibold">Connected work</span>
          <span className="text-[10px] font-medium text-[#A7F3D0]">One record</span>
        </div>
        <ul className="mt-3 space-y-2" aria-label="Connected business areas">
          {links.map((link) => (
            <li key={link.label} className="grid grid-cols-[auto_1fr] items-center gap-3 rounded-xl border border-[#B7E4D4] bg-[#ECFDF5] px-3 py-2.5">
              <span className="ops-link h-2 w-2 rounded-full bg-[#059669]" aria-hidden="true" />
              <span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#047857]">{link.label}</span>
                <span className="mt-0.5 block text-sm font-medium text-[#092D24]">{link.value}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-3 text-xs leading-5 text-[#c5cde0]">
        Illustrative dashboard. Not a client system and not an operational result.
      </figcaption>
    </figure>
  );
}
