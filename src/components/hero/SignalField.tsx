export function SignalField() {
  return (
    <div
      className="relative aspect-[4/5] w-full overflow-hidden border border-[var(--hairline)] bg-surface/60 sm:aspect-[5/5] lg:aspect-[4/5]"
      aria-hidden="true"
    >
      {/* Architectural grid */}
      <div className="bg-architecture absolute inset-0 opacity-80" />

      {/* Subtle sweeping scan line */}
      <div className="animate-signal-sweep pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-transparent via-accent/[0.07] to-transparent" />

      <svg
        viewBox="0 0 400 500"
        className="relative h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Concentric measurement arcs */}
        <g stroke="rgba(247,245,240,0.24)" strokeWidth="0.8">
          <circle cx="200" cy="248" r="168" strokeDasharray="2 7" />
          <circle cx="200" cy="248" r="122" />
          <circle cx="200" cy="248" r="76" strokeDasharray="4 6" />
          <circle cx="200" cy="248" r="30" stroke="rgba(240,185,104,0.65)" />
        </g>

        {/* Axes */}
        <line
          x1="200"
          y1="24"
          x2="200"
          y2="472"
          stroke="rgba(247,245,240,0.16)"
          strokeWidth="0.8"
        />
        <line
          x1="24"
          y1="248"
          x2="376"
          y2="248"
          stroke="rgba(247,245,240,0.16)"
          strokeWidth="0.8"
        />

        {/* Signal paths between verified-domain nodes */}
        <g className="animate-signal-drift" stroke="rgba(240,185,104,0.55)" strokeWidth="0.9">
          <path d="M96 140 L200 248 L304 172" />
          <path d="M200 248 L118 354 L286 330" />
          <path d="M96 140 L118 354" stroke="rgba(247,245,240,0.26)" strokeDasharray="3 5" />
          <path d="M304 172 L286 330" stroke="rgba(247,245,240,0.26)" strokeDasharray="3 5" />
        </g>

        {/* Nodes */}
        <g>
          <circle cx="200" cy="248" r="4" fill="#f0b968" />
          <circle
            cx="200"
            cy="248"
            r="11"
            stroke="rgba(240,185,104,0.48)"
            strokeWidth="0.8"
            className="animate-pulse-node"
          />
          <circle cx="96" cy="140" r="3" fill="#f7f5f0" />
          <circle cx="304" cy="172" r="3" fill="#f7f5f0" />
          <circle cx="118" cy="354" r="3" fill="#f7f5f0" />
          <circle cx="286" cy="330" r="3" fill="#f0b968" />
        </g>

        {/* Crosshair corners */}
        <g stroke="rgba(247,245,240,0.42)" strokeWidth="0.9">
          <path d="M24 40V24h16" />
          <path d="M360 24h16v16" />
          <path d="M24 460v16h16" />
          <path d="M360 476h16v-16" />
        </g>

        {/* Annotations */}
        <g fill="#b8b7b0" fontFamily="monospace" fontSize="8" letterSpacing="1.6">
          <text x="34" y="52">
            SYS // 00
          </text>
          <text x="34" y="64">
            FULL-STACK
          </text>
          <text x="268" y="52">
            EVM · SOL
          </text>
          <text x="34" y="448">
            GENLAYER
          </text>
          <text x="300" y="448">
            SOROBAN
          </text>
          <text x="212" y="242" fill="#f0b968">
            NU.01
          </text>
        </g>
      </svg>

      {/* Bottom glass telemetry strip */}
      <div className="glass absolute inset-x-4 bottom-4 flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-sage" />
          <span className="mono-label text-paper">BUILD IN PUBLIC</span>
        </div>
        <span className="mono-label text-faint">03 / ECOSYSTEMS</span>
      </div>
    </div>
  );
}
