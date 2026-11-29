import type { Specialty } from "@/content/site";

/**
 * Hand-drawn style line illustrations for each specialty.
 * Stroke uses currentColor; the accent (implant / highlight) uses --color-brass.
 */
const common = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Trauma() {
  return (
    <g transform="rotate(-38 60 60)">
      <g {...common}>
        <path d="M30 53 C24 53 22 47 17 47 C11 47 9 53 12 56 C10 58 10 62 12 64 C9 67 11 73 17 73 C22 73 24 67 30 67" />
        <path d="M90 53 C96 53 98 47 103 47 C109 47 111 53 108 56 C110 58 110 62 108 64 C111 67 109 73 103 73 C98 73 96 67 90 67" />
        <path d="M30 53 H56 M61 53 H90 M30 67 H59 M64 67 H90" />
        <path d="M56 53 L59.5 57.5 L56.5 62 L59 67" />
        <path d="M61 53 L64.5 57.5 L61.5 62 L64 67" />
      </g>
      <rect x="38" y="72" width="44" height="6" rx="3" fill="none" stroke="var(--color-brass)" strokeWidth={1.6} />
      {[44, 53, 67, 76].map((x) => (
        <circle key={x} cx={x} cy="75" r="1.3" fill="var(--color-brass)" />
      ))}
    </g>
  );
}

function Arthroscopy() {
  return (
    <g>
      <g {...common}>
        <path d="M48 8 V38 C48 48 40 50 40 58 C40 64 46 66 52 64 C56 62 58 60 60 60 C62 60 64 62 68 64 C74 66 80 64 80 58 C80 50 72 48 72 38 V8" />
        <path d="M40 74 C48 71 72 71 80 74 V78 C76 82 72 85 72 93 V114 M40 74 V78 C44 82 48 85 48 93 V114" />
      </g>
      <path d="M43 68.5 Q50 66 56 68.5 M64 68.5 Q70 66 77 68.5" {...common} stroke="var(--color-brass)" />
      <path d="M71 63 L104 38" {...common} strokeWidth={2.6} />
      <path d="M104 38 L113 31" {...common} strokeWidth={5} />
      <circle cx="69" cy="64.5" r="2.4" fill="var(--color-brass)" />
      <path d="M62 66 l-4 2 M63 70 l-3 4 M66 72 l-1 4" {...common} stroke="var(--color-brass)" strokeWidth={1.2} />
    </g>
  );
}

function Arthroplasty() {
  return (
    <g>
      <g {...common}>
        {/* pelvis / iliac wing */}
        <path d="M18 60 C16 40 28 20 48 15 C62 12 76 16 86 26 C96 36 102 48 100 60" />
        <path d="M30 60 C34 58 36 54 36 50" />
        <path d="M88 60 C84 58 84 54 84 50" />
        {/* femoral stem */}
        <path d="M54 64 C57 72 59 82 59 92 L60 114 H66 L67 92 C68 81 69 72 66 64" />
      </g>
      {/* acetabular cup + femoral head (implant) */}
      <path d="M40 52 A20 20 0 0 1 80 52" {...common} stroke="var(--color-brass)" strokeWidth={3} />
      <circle cx="60" cy="53" r="13" {...common} stroke="var(--color-brass)" />
      <circle cx="60" cy="53" r="3" fill="var(--color-brass)" />
    </g>
  );
}

function Spine() {
  const ys = [8, 34, 60, 86];
  return (
    <g>
      {ys.map((y) => (
        <g key={y} {...common}>
          <rect x="36" y={y} width="40" height="18" rx="6" />
          <path d={`M76 ${y + 6} H90 C93 ${y + 6} 95 ${y + 8} 95 ${y + 11} C95 ${y + 14} 93 ${y + 15} 90 ${y + 15} H76`} />
        </g>
      ))}
      {[30, 56, 82].map((y, i) => (
        <ellipse
          key={y}
          cx="56"
          cy={y}
          rx="17"
          ry="2.6"
          {...common}
          stroke={i === 1 ? "var(--color-brass)" : "currentColor"}
          fill={i === 1 ? "var(--color-brass)" : "none"}
          fillOpacity={i === 1 ? 0.25 : 0}
        />
      ))}
      <path d="M26 56 h-6 M24 52 l-4 -2 M24 60 l-4 2" {...common} stroke="var(--color-brass)" strokeWidth={1.2} />
    </g>
  );
}

const art: Record<Specialty["id"], () => React.JSX.Element> = {
  trauma: Trauma,
  arthroscopy: Arthroscopy,
  arthroplasty: Arthroplasty,
  spine: Spine,
};

export function SpecialtyArt({ id, className }: { id: Specialty["id"]; className?: string }) {
  const Art = art[id];
  return (
    <svg viewBox="0 0 120 122" className={className} aria-hidden="true" focusable="false">
      <Art />
    </svg>
  );
}
