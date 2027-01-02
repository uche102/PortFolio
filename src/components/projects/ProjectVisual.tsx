import Image from "next/image";
import type { VisualVariant } from "@/types";

interface ProjectVisualProps {
  variant: VisualVariant;
  label: string;
  image?: string;
  screenshot?: string;
  name: string;
  compact?: boolean;
}

const stroke = "rgba(247,245,240,0.34)";
const accent = "#f0b968";

function Schematic({ variant }: { variant: VisualVariant }) {
  switch (variant) {
    case "grid":
      return (
        <svg viewBox="0 0 400 220" className="h-full w-full" fill="none" aria-hidden="true">
          <g stroke={stroke} strokeWidth="0.9">
            <rect x="46" y="46" width="62" height="62" />
            <rect x="120" y="46" width="62" height="62" />
            <rect x="194" y="46" width="62" height="62" />
            <rect x="268" y="46" width="62" height="62" />
            <rect x="46" y="120" width="62" height="62" />
            <rect x="120" y="120" width="62" height="62" />
            <rect x="194" y="120" width="62" height="62" />
            <rect x="268" y="120" width="62" height="62" />
          </g>
          <g fill={accent} opacity="0.75">
            <rect x="54" y="86" width="14" height="14" />
            <rect x="128" y="64" width="14" height="36" />
            <rect x="202" y="76" width="14" height="24" />
            <rect x="276" y="58" width="14" height="42" />
            <rect x="54" y="160" width="14" height="14" />
            <rect x="128" y="146" width="14" height="28" />
            <rect x="202" y="166" width="14" height="8" />
            <rect x="276" y="138" width="14" height="36" />
          </g>
          <path d="M46 196 H330" stroke={accent} strokeWidth="1" strokeDasharray="3 4" />
        </svg>
      );
    case "circuit":
      return (
        <svg viewBox="0 0 400 220" className="h-full w-full" fill="none" aria-hidden="true">
          <g stroke={stroke} strokeWidth="1">
            <path d="M30 60 H110 M30 110 H110 M30 160 H110" />
            <path d="M170 85 H240 M170 135 H240" />
            <path d="M300 110 H370" />
            <path d="M110 60 V160 M240 85 V135" />
          </g>
          <g stroke={accent} strokeWidth="1.2">
            <path d="M110 85 H145 C145 65 185 65 185 85 V135 C185 155 145 155 145 135 H110 Z" />
            <path d="M240 110 H270 C270 90 310 90 310 110 C310 130 270 130 270 110 Z" />
            <circle cx="30" cy="60" r="3" fill={accent} />
            <circle cx="30" cy="110" r="3" fill={accent} />
            <circle cx="30" cy="160" r="3" fill={accent} />
            <circle cx="370" cy="110" r="3" fill={accent} />
          </g>
        </svg>
      );
    case "ledger":
      return (
        <svg viewBox="0 0 400 220" className="h-full w-full" fill="none" aria-hidden="true">
          <g stroke={stroke} strokeWidth="0.9">
            <rect x="40" y="40" width="180" height="140" />
            <line x1="40" y1="75" x2="220" y2="75" />
            <line x1="40" y1="110" x2="220" y2="110" />
            <line x1="40" y1="145" x2="220" y2="145" />
          </g>
          <g fill={accent} opacity="0.8">
            <rect x="54" y="54" width="60" height="5" />
            <rect x="54" y="89" width="94" height="5" />
            <rect x="54" y="124" width="48" height="5" />
            <rect x="54" y="159" width="76" height="5" />
          </g>
          <path d="M220 110 H272" stroke={accent} strokeWidth="1" strokeDasharray="3 4" />
          <rect x="272" y="68" width="88" height="84" stroke={accent} strokeWidth="1" />
          <circle cx="316" cy="110" r="20" stroke={accent} strokeWidth="1" />
          <circle cx="316" cy="110" r="4" fill={accent} />
        </svg>
      );
    case "oracle":
      return (
        <svg viewBox="0 0 400 220" className="h-full w-full" fill="none" aria-hidden="true">
          <g stroke={stroke} strokeWidth="1">
            <circle cx="70" cy="55" r="18" />
            <circle cx="70" cy="110" r="18" />
            <circle cx="70" cy="165" r="18" />
            <path d="M88 55 L200 110 M88 110 H200 M88 165 L200 110" />
          </g>
          <g stroke={accent} strokeWidth="1.2">
            <path d="M200 76 L234 110 L200 144 L166 110 Z" />
            <circle cx="200" cy="110" r="3" fill={accent} />
            <path d="M234 110 H310" />
            <rect x="310" y="86" width="56" height="48" />
          </g>
          <g fill={accent}>
            <circle cx="70" cy="55" r="3" />
            <circle cx="70" cy="110" r="3" />
            <circle cx="70" cy="165" r="3" />
          </g>
        </svg>
      );
    case "pulse":
      return (
        <svg viewBox="0 0 400 220" className="h-full w-full" fill="none" aria-hidden="true">
          <g stroke={stroke} strokeWidth="0.8">
            <line x1="30" y1="180" x2="370" y2="180" />
            <line x1="30" y1="45" x2="370" y2="45" strokeDasharray="2 6" />
          </g>
          <g fill={accent} opacity="0.72">
            {[52, 72, 92, 112, 132, 152, 172, 192, 212, 232, 252, 272, 292, 312, 332, 352].map(
              (x, i) => (
                <rect
                  key={x}
                  x={x}
                  y={
                    180 - [42, 68, 55, 88, 74, 110, 96, 124, 82, 104, 130, 92, 118, 76, 100, 64][i]
                  }
                  width="10"
                  height={[42, 68, 55, 88, 74, 110, 96, 124, 82, 104, 130, 92, 118, 76, 100, 64][i]}
                />
              ),
            )}
          </g>
          <path
            d="M30 128 L90 114 L150 132 L210 88 L270 102 L330 72 L370 80"
            stroke="#f7f5f0"
            strokeWidth="1.1"
            opacity="0.65"
          />
        </svg>
      );
    case "seal":
      return (
        <svg viewBox="0 0 400 220" className="h-full w-full" fill="none" aria-hidden="true">
          <circle cx="200" cy="110" r="78" stroke={stroke} strokeWidth="1" strokeDasharray="3 5" />
          <circle cx="200" cy="110" r="56" stroke={accent} strokeWidth="1" />
          <circle cx="200" cy="110" r="34" stroke={stroke} strokeWidth="0.9" />
          <g stroke={accent} strokeWidth="1.2">
            <rect x="184" y="104" width="32" height="26" />
            <path d="M190 104 V96 C190 88 210 88 210 96 V104" />
            <circle cx="200" cy="116" r="2.5" fill={accent} />
          </g>
          <g stroke={stroke} strokeWidth="0.9">
            <path d="M60 110 H122 M278 110 H340" />
          </g>
          <g fill={accent}>
            <circle cx="60" cy="110" r="2.5" />
            <circle cx="340" cy="110" r="2.5" />
          </g>
        </svg>
      );
    case "vault":
      return (
        <svg viewBox="0 0 400 220" className="h-full w-full" fill="none" aria-hidden="true">
          <circle cx="200" cy="110" r="72" stroke={stroke} strokeWidth="1" />
          <path
            d="M132 110 A68 68 0 0 1 268 110"
            stroke={accent}
            strokeWidth="1.2"
            strokeDasharray="6 5"
          />
          <path d="M268 110 A68 68 0 0 1 132 110" stroke={accent} strokeWidth="1.2" />
          <g fill={accent}>
            <circle cx="200" cy="42" r="4" />
            <circle cx="268" cy="110" r="4" />
            <circle cx="200" cy="178" r="4" />
            <circle cx="132" cy="110" r="4" />
          </g>
          <circle cx="200" cy="110" r="18" stroke={accent} strokeWidth="1" />
          <circle cx="200" cy="110" r="3" fill={accent} />
        </svg>
      );
  }
}

export function ProjectVisual({
  variant,
  label,
  image,
  screenshot,
  name,
  compact = false,
}: ProjectVisualProps) {
  return (
    <div
      className={`relative overflow-hidden border-b border-[var(--hairline)] bg-surface/80 ${
        compact ? "h-44" : "h-56 sm:h-64"
      }`}
    >
      {screenshot ? (
        <Image
          src={screenshot}
          alt={`${name} interface screenshot`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover object-top"
        />
      ) : (
        <>
          <div className="bg-architecture absolute inset-0 opacity-70" />
          <div className="absolute inset-0 flex items-center justify-center p-3">
            <Schematic variant={variant} />
          </div>
        </>
      )}

      {image ? (
        <Image
          src={image}
          alt={`${name} project logo`}
          width={44}
          height={44}
          className="absolute bottom-4 left-4 z-10 h-11 w-11 border border-[var(--hairline)] bg-ink object-contain p-1"
        />
      ) : null}

      <div className="absolute left-4 top-4 z-10 flex items-center gap-2">
        <span className="mono-label bg-ink/85 px-2 py-1 text-[0.75rem] text-accent">{label}</span>
      </div>
      <span className="mono-label absolute bottom-4 right-4 z-10 bg-ink/80 px-2 py-1 text-[0.65rem] text-faint">
        {screenshot ? "REAL SCREENSHOT" : "SCHEMATIC · NOT A SCREENSHOT"}
      </span>
    </div>
  );
}
