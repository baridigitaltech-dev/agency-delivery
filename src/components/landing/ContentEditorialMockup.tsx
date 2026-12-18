const days = ["Mon", "Wed", "Fri"];

export function ContentEditorialMockup() {
  return (
    <figure className="relative mx-auto w-full max-w-xl">
      <div className="absolute -left-6 top-10 h-28 w-28 rounded-full bg-[#DB2777]/35 blur-3xl" aria-hidden="true" />
      <div className="relative grid grid-cols-[7.2rem_1fr] gap-3 rounded-[20px] border border-white/15 bg-white/[0.05] p-4 shadow-[0_28px_70px_rgba(0,0,0,0.28)]">
        <div className="overflow-hidden rounded-[22px] border border-white/20 bg-[#2A1020] text-white">
          <div className="flex aspect-[9/14] flex-col justify-between bg-gradient-to-b from-[#BE185D] to-[#391529] p-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/80">Short video</span>
            <div>
              <span className="block h-1.5 w-10 rounded-full bg-white/80" />
              <span className="mt-2 block h-1.5 w-16 rounded-full bg-white/40" />
              <span className="mt-3 inline-flex rounded-full bg-white px-2 py-1 text-[10px] font-semibold text-[#391529]">Play</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <div className="rounded-[16px] border border-[#FBCFE8] bg-white p-3 text-[#391529]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#BE185D]">Carousel</p>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {["01", "02", "03"].map((slide) => (
                <span key={slide} className="rounded-lg bg-[#FFF1F2] px-1 py-3 text-center text-[10px] font-semibold">
                  {slide}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-[16px] border border-white/15 bg-white/10 p-3 text-white">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F9A8D4]">Calendar</p>
            <ul className="mt-2 space-y-1.5">
              {days.map((day) => (
                <li key={day} className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold">{day}</span>
                  <span className="text-white/70">One post</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-xs leading-5 text-[#c5cde0]">
        Illustrative content layout. Not a client post and not an engagement result.
      </figcaption>
    </figure>
  );
}
