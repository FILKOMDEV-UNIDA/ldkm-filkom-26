const stats = [
  { value: "10", label: "KELOMPOK" },
  { value: "68", label: "PESERTA" },
  { value: "10", label: "MENTOR" },
  { value: "2", label: "HARI" },
  { value: "1", label: "PANGRANGO" },
];

const repeatedStats = Array.from({ length: 3 }).flatMap((_, repeat) =>
  stats.map((stat, index) => ({ ...stat, key: `${stat.label}-${repeat}-${index}` })),
);

function StatsSet({ hidden = false }: { hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {repeatedStats.map((stat) => (
        <div key={stat.key} className="flex items-center">
          <div className="flex items-center gap-2 px-4 sm:gap-[10px] sm:px-7">
            <span className="font-display text-[26px] font-semibold text-forest sm:text-[32px]">
              {stat.value}
            </span>
            <span className="font-label text-[8px] text-muted sm:text-[9px]">
              {stat.label}
            </span>
          </div>
          <span aria-hidden className="h-[6px] w-[6px] shrink-0 bg-leaf" />
        </div>
      ))}
    </div>
  );
}

export function StatsStrip() {
  return (
    <section className="w-full overflow-hidden bg-bg py-[26px] [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
        <StatsSet />
        <StatsSet hidden />
      </div>
    </section>
  );
}
