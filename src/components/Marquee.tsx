const ITEMS = [
  "Creative Developer",
  "Frontend Engineer",
  "Java Developer",
  "AI Enthusiast",
  "UI Craftsman",
  "Problem Solver",
];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-line bg-panel/60 py-5"
    >
      <div className="flex w-max animate-marquee items-center gap-10 pr-10 hover:[animation-play-state:paused]">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10">
            <span
              className={`whitespace-nowrap font-display text-xl font-bold uppercase tracking-wide sm:text-2xl ${
                i % 2 === 0 ? "text-ink" : "text-stroke"
              }`}
            >
              {item}
            </span>
            <span className="h-2 w-2 rotate-45 bg-gradient-to-br from-violet to-cyan" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-void to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-void to-transparent" />
    </div>
  );
}
