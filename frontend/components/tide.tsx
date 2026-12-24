import { LogoMark } from "./logo-mark";

export function Tide({ name }: { name: string }) {
  const offset = Array.from(name).reduce((sum, char) => sum + char.charCodeAt(0), 0) % 50;
  const bend = 8 + offset;
  return (
    <div aria-hidden="true" className="relative w-60 shrink-0 text-faint max-md:absolute max-md:top-0 max-md:right-0 max-md:origin-top-right max-md:scale-[.28]">
      <svg viewBox="0 0 240 120" fill="none" stroke="currentColor" strokeOpacity=".32">
        {[0, 1, 2, 3].map(i => (
          <circle key={i} cx={194 + (i * 11 + offset) % 35} cy={14 + i * 12} r={2 + i % 3} />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M0 ${62 + i * 5} C90 ${bend - i * 3} 145 ${119 - i * 7} 240 ${56 - i * 5}`} />
        ))}
      </svg>
      <div className="absolute top-0 flex items-center gap-5" style={{ left: 24 + offset, transform: `rotate(${offset - 24}deg)` }}>
        <LogoMark className="fish-drift size-10 -rotate-12 text-accent" />
        <LogoMark className="fish-drift-slow size-6" />
        <LogoMark className="fish-drift mt-6 size-5 rotate-12" />
      </div>
    </div>
  );
}
