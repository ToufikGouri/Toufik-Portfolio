import type { Work } from "@/lib/site";

/**
 * Abstract artwork for client work under NDA: it hints at the kind of UI
 * without showing anything real. Pure SVG, so it costs no image requests.
 */
export function WorkArt({
  kind,
  className,
  uid = "a",
}: {
  kind: Work["art"];
  className?: string;
  /** Unique per instance on a page, so gradient ids never collide. */
  uid?: string;
}) {
  const id = `${kind}-${uid}`;
  return (
    <svg viewBox="0 0 480 300" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id={`g-${id}`} cx="70%" cy="20%" r="80%">
          <stop offset="0" stopColor="#7f22fe" stopOpacity="0.55" />
          <stop offset="1" stopColor="#7f22fe" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`l-${id}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#b48cff" />
          <stop offset="1" stopColor="#7f22fe" />
        </linearGradient>
      </defs>
      <rect width="480" height="300" rx="14" fill="#141119" />
      <rect width="480" height="300" rx="14" fill={`url(#g-${id})`} />
      {kind === "shield" && <Shield id={id} />}
      {kind === "library" && <Library id={id} />}
      {kind === "extension" && <Extension id={id} />}
      <rect x="0.5" y="0.5" width="479" height="299" rx="13.5" fill="none" stroke="#ffffff" strokeOpacity="0.08" />
    </svg>
  );
}

const line = { fill: "#ffffff", fillOpacity: 0.08 } as const;

function Shield({ id }: { id: string }) {
  return (
    <g>
      {/* app frame */}
      <rect x="36" y="34" width="408" height="232" rx="10" fill="#1b1722" stroke="#ffffff" strokeOpacity="0.07" />
      <rect x="36" y="34" width="92" height="232" rx="10" fill="#17131d" />
      {[64, 84, 104, 124, 144].map((y, i) => (
        <rect key={y} x="52" y={y} width={i === 1 ? 56 : 44} height="7" rx="3.5" fill={i === 1 ? "#b48cff" : "#ffffff"} fillOpacity={i === 1 ? 0.9 : 0.12} />
      ))}
      {/* stat cards */}
      {[148, 246, 344].map((x) => (
        <g key={x}>
          <rect x={x} y="56" width="84" height="46" rx="7" fill="#221d2b" />
          <rect x={x + 12} y="68" width="30" height="6" rx="3" {...line} />
          <rect x={x + 12} y="82" width="46" height="9" rx="4" fill="#ffffff" fillOpacity="0.5" />
        </g>
      ))}
      {/* activity chart */}
      <rect x="148" y="116" width="280" height="132" rx="8" fill="#221d2b" />
      <path d="M164 220 L204 196 L236 208 L272 168 L308 182 L344 142 L380 156 L412 132" fill="none" stroke={`url(#l-${id})`} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M164 220 L204 196 L236 208 L272 168 L308 182 L344 142 L380 156 L412 132 L412 236 L164 236 Z" fill="#7f22fe" fillOpacity="0.12" />
      {/* shield mark */}
      <g transform="translate(372 186)">
        <circle r="34" fill="#7f22fe" fillOpacity="0.18" />
        <path d="M0 -20 L16 -13 V0 C16 11 8 18 0 22 C-8 18 -16 11 -16 0 V-13 Z" fill={`url(#l-${id})`} />
        <path d="M-6 1 L-1 6 L7 -4" fill="none" stroke="#141119" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  );
}

function Library({ id }: { id: string }) {
  return (
    <g>
      {/* button */}
      <rect x="44" y="48" width="120" height="40" rx="9" fill={`url(#l-${id})`} />
      <rect x="72" y="64" width="64" height="8" rx="4" fill="#ffffff" fillOpacity="0.9" />
      {/* secondary button */}
      <rect x="176" y="48" width="104" height="40" rx="9" fill="none" stroke="#ffffff" strokeOpacity="0.2" />
      <rect x="204" y="64" width="48" height="8" rx="4" {...line} fillOpacity={0.35} />
      {/* toggle */}
      <rect x="296" y="54" width="52" height="28" rx="14" fill="#7f22fe" />
      <circle cx="334" cy="68" r="10" fill="#ffffff" />
      <rect x="362" y="54" width="52" height="28" rx="14" fill="#2a2433" />
      <circle cx="376" cy="68" r="10" fill="#ffffff" fillOpacity="0.5" />
      {/* input */}
      <rect x="44" y="108" width="236" height="42" rx="9" fill="#1d1924" stroke="#b48cff" strokeOpacity="0.6" />
      <rect x="60" y="125" width="96" height="8" rx="4" {...line} fillOpacity={0.3} />
      <rect x="162" y="121" width="2" height="16" fill="#b48cff" />
      {/* checkbox + radio */}
      <rect x="296" y="114" width="28" height="28" rx="7" fill="#7f22fe" />
      <path d="M303 128 L308 133 L317 122" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="350" cy="128" r="14" fill="none" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="2" />
      <circle cx="392" cy="128" r="14" fill="none" stroke="#b48cff" strokeWidth="2" />
      <circle cx="392" cy="128" r="6" fill="#b48cff" />
      {/* card + badges */}
      <rect x="44" y="170" width="236" height="88" rx="10" fill="#1d1924" stroke="#ffffff" strokeOpacity="0.08" />
      <circle cx="72" cy="198" r="12" fill="#7f22fe" fillOpacity="0.5" />
      <rect x="94" y="190" width="100" height="8" rx="4" fill="#ffffff" fillOpacity="0.6" />
      <rect x="94" y="204" width="70" height="6" rx="3" {...line} fillOpacity={0.25} />
      <rect x="60" y="230" width="58" height="16" rx="8" fill="#7f22fe" fillOpacity="0.3" />
      <rect x="126" y="230" width="58" height="16" rx="8" fill="#ffffff" fillOpacity="0.1" />
      {/* tokens grid */}
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={300 + c * 40}
            y={170 + r * 22}
            width="32"
            height="16"
            rx="4"
            fill="#7f22fe"
            fillOpacity={0.15 + ((r * 3 + c) % 6) * 0.13}
          />
        )),
      )}
    </g>
  );
}

function Extension({ id }: { id: string }) {
  return (
    <g>
      {/* browser */}
      <rect x="32" y="30" width="416" height="240" rx="10" fill="#1b1722" stroke="#ffffff" strokeOpacity="0.07" />
      <rect x="32" y="30" width="416" height="34" rx="10" fill="#17131d" />
      {[52, 66, 80].map((x) => (
        <circle key={x} cx={x} cy="47" r="4" fill="#ffffff" fillOpacity="0.15" />
      ))}
      <rect x="110" y="38" width="250" height="18" rx="9" fill="#221d2b" />
      {/* extension icon in toolbar */}
      <rect x="402" y="37" width="22" height="20" rx="5" fill={`url(#l-${id})`} />
      {/* page content */}
      <rect x="56" y="86" width="180" height="10" rx="5" fill="#ffffff" fillOpacity="0.14" />
      <rect x="56" y="106" width="300" height="8" rx="4" {...line} />
      <rect x="56" y="122" width="260" height="8" rx="4" {...line} />
      <rect x="56" y="148" width="368" height="64" rx="8" fill="#221d2b" />
      <rect x="70" y="164" width="140" height="8" rx="4" fill="#ffffff" fillOpacity="0.3" />
      <rect x="216" y="160" width="86" height="16" rx="4" fill="#ff5c7a" fillOpacity="0.3" />
      {/* warning modal (shadow DOM) */}
      <g transform="translate(228 132)">
        <rect x="0" y="0" width="196" height="116" rx="12" fill="#211b2b" stroke="#b48cff" strokeOpacity="0.55" />
        <circle cx="26" cy="28" r="12" fill="#7f22fe" fillOpacity="0.35" />
        <path d="M26 21 V30 M26 35 V35.5" stroke="#d9c6ff" strokeWidth="3" strokeLinecap="round" />
        <rect x="46" y="20" width="92" height="8" rx="4" fill="#ffffff" fillOpacity="0.75" />
        <rect x="46" y="34" width="120" height="6" rx="3" {...line} fillOpacity={0.25} />
        <rect x="16" y="56" width="164" height="6" rx="3" {...line} fillOpacity={0.15} />
        <rect x="16" y="68" width="130" height="6" rx="3" {...line} fillOpacity={0.15} />
        <rect x="84" y="86" width="44" height="18" rx="6" fill="none" stroke="#ffffff" strokeOpacity="0.2" />
        <rect x="134" y="86" width="48" height="18" rx="6" fill={`url(#l-${id})`} />
      </g>
    </g>
  );
}
