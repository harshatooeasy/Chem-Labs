import { useId, useState } from "react";
import { useLab } from "./lab-context";
export function Equipment() {
  const lab = useLab();
  const id = useId().replace(/:/g, "");
  const r = lab.result?.reaction;
  const [before, setBefore] = useState(false);
  const visual = before ? undefined : r?.visual;
  const blue = lab.selected.includes("cuso4");
  const fill =
    visual === "copper"
      ? r?.id === "iron"
        ? "var(--liquid-pale)"
        : "var(--glass-edge)"
      : blue
        ? "var(--liquid-blue)"
        : "var(--glass-edge)";
  const hasLiquid = lab.selected.length > 0 && (!lab.result || !!r);
  const bubbles = visual === "bubbles";
  return (
    <div
      className={`equipment-stage ${lab.animated ? "motion-enabled" : ""} ${lab.running ? "mixing" : ""}`}
    >
      {r && (
        <div className="comparison-tabs">
          <button className={before ? "selected" : ""} onClick={() => setBefore(true)}>
            Before
          </button>
          <button className={!before ? "selected" : ""} onClick={() => setBefore(false)}>
            After
          </button>
        </div>
      )}
      <svg
        viewBox="0 0 700 405"
        role="img"
        aria-label={`${lab.vessel} in a virtual laboratory. ${r ? r.observations.join(". ") : "Add chemicals to begin."}`}
      >
        <defs>
          <linearGradient id={`${id}glass`} x1="0" x2="1">
            <stop stopColor="var(--glass-edge)" stopOpacity=".4" />
            <stop offset=".15" stopColor="var(--glass-edge)" stopOpacity=".06" />
            <stop offset=".6" stopColor="var(--glass-edge)" stopOpacity=".025" />
            <stop offset="1" stopColor="var(--glass-edge)" stopOpacity=".23" />
          </linearGradient>
          <linearGradient id={`${id}liquid`} x1="0" x2="0" y1="0" y2="1">
            <stop stopColor={fill} stopOpacity=".65" />
            <stop offset="1" stopColor={fill} stopOpacity=".2" />
          </linearGradient>
          <radialGradient id={`${id}glow`}>
            <stop stopColor="var(--primary)" stopOpacity=".12" />
            <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${id}table`} x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="var(--bench-top)" />
            <stop offset="1" stopColor="var(--bench-bottom)" />
          </linearGradient>
          <filter id={`${id}blur`}>
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>
        <ellipse cx="365" cy="250" rx="230" ry="145" fill={`url(#${id}glow)`} />
        <path
          d="M45 340 L610 340 L671 381 L12 381Z"
          fill={`url(#${id}table)`}
          stroke="var(--bench-edge)"
        />
        <path d="M12 381H671V392H12Z" fill="var(--bench-bottom)" />
        <ellipse
          cx="368"
          cy="342"
          rx="135"
          ry="15"
          fill="var(--shadow-color)"
          filter={`url(#${id}blur)`}
        />
        <g opacity=".5">
          <path
            d="M100 183h26v38l44 76q10 31-25 33H84q-33-3-22-33l38-76Z"
            fill={`url(#${id}glass)`}
            stroke="var(--glass-edge)"
          />
          <path
            d="M82 276h66l17 27q9 22-22 24H87q-28-2-19-24Z"
            fill="var(--liquid-blue)"
            opacity=".22"
          />
          <ellipse cx="113" cy="183" rx="15" ry="4" fill="none" stroke="var(--glass-edge)" />
          <path d="M93 283h15m-21 12h16m-21 13h15" stroke="var(--glass-edge)" />
          <path d="M108 192v32l-31 66" fill="none" stroke="var(--glass-edge)" opacity=".5" />
        </g>
        <g opacity=".5">
          <path
            d="M549 187h68v122q0 28-34 28t-34-28Z"
            fill={`url(#${id}glass)`}
            stroke="var(--glass-edge)"
          />
          <ellipse cx="583" cy="187" rx="35" ry="7" fill="none" stroke="var(--glass-edge)" />
          <path d="M554 274h57v35q0 20-28 20t-29-20Z" fill="var(--liquid-violet)" opacity=".25" />
          <path
            d="M598 213h13m-13 17h13m-13 17h13m-13 17h13m-13 17h13"
            stroke="var(--glass-edge)"
          />
          <path d="M558 199v98" stroke="var(--glass-edge)" opacity=".5" />
        </g>
        <g className="main-vessel">
          {lab.vessel === "Flask" ? (
            <>
              <path
                d="M339 101h52v85l63 119q14 35-32 36H309q-42-1-27-36l57-119Z"
                fill={`url(#${id}glass)`}
                stroke="var(--glass-edge)"
                strokeWidth="1.5"
              />
              {hasLiquid && (
                <path
                  d="M315 254h101l33 57q11 24-29 27H312q-37-3-25-27Z"
                  fill={`url(#${id}liquid)`}
                />
              )}
              <ellipse cx="365" cy="101" rx="28" ry="6" fill="none" stroke="var(--glass-edge)" />
            </>
          ) : lab.vessel === "Test tube" ? (
            <>
              <path
                d="M328 112h74v186q0 44-37 44t-37-44Z"
                fill={`url(#${id}glass)`}
                stroke="var(--glass-edge)"
              />
              {hasLiquid && (
                <path d="M332 237h66v62q0 38-33 38t-33-38Z" fill={`url(#${id}liquid)`} />
              )}
              <ellipse cx="365" cy="112" rx="38" ry="7" fill="none" stroke="var(--glass-edge)" />
            </>
          ) : (
            <>
              <path
                d="M264 136L278 151V314Q278 342 366 342T454 314V143L469 132"
                fill={`url(#${id}glass)`}
                stroke="var(--glass-edge)"
                strokeWidth="1.6"
              />
              {hasLiquid && (
                <>
                  <path d="M281 236V313Q281 338 366 338T451 313V236Z" fill={`url(#${id}liquid)`} />
                  <ellipse
                    cx="366"
                    cy="236"
                    rx="85"
                    ry="13"
                    fill={fill}
                    fillOpacity=".28"
                    stroke={fill}
                    strokeOpacity=".6"
                  />
                </>
              )}
              <path
                d="M264 136Q252 113 361 112T469 132Q458 150 367 150T278 139"
                fill={`url(#${id}glass)`}
                stroke="var(--glass-edge)"
                strokeWidth="1.4"
              />
              <path
                d="M290 160V304q0 18 21 22"
                fill="none"
                stroke="var(--glass-edge)"
                strokeWidth="3"
                opacity=".3"
              />
              <path d="M438 161V305" stroke="var(--glass-edge)" opacity=".3" />
              {[179, 205, 231, 257, 283].map((y, i) => (
                <g key={y} opacity=".65">
                  <path d={`M395 ${y}h35`} stroke="var(--glass-edge)" />
                  <text
                    x="383"
                    y={y + 3}
                    textAnchor="end"
                    fill="var(--glass-edge)"
                    fontSize="9"
                    fontFamily="monospace"
                  >
                    {250 - i * 50}
                  </text>
                </g>
              ))}
              <text x="330" y="193" fill="var(--glass-edge)" fontSize="12" opacity=".7">
                250 ml
              </text>
            </>
          )}
          {visual === "precipitate" && (
            <ellipse
              cx="366"
              cy="323"
              rx="66"
              ry="11"
              fill={blue ? "var(--liquid-blue)" : "var(--glass-edge)"}
              opacity=".7"
            />
          )}
          {visual === "copper" &&
            [0, 1, 2, 3, 4, 5].map((i) => (
              <circle key={i} cx={332 + i * 12} cy={322 - (i % 2) * 4} r="6" fill="var(--copper)" />
            ))}
          {bubbles &&
            [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <circle
                className="gas-bubble"
                key={i}
                cx={320 + i * 12}
                cy={290 - (i % 3) * 23}
                r={3 + (i % 3)}
                fill="none"
                stroke="var(--liquid-cyan)"
                opacity=".8"
                style={{ animationDelay: `${i * 0.25}s` }}
              />
            ))}
        </g>
        <path d="M503 314l30 20" stroke="var(--glass-edge)" strokeWidth="3" opacity=".35" />
      </svg>
      <div className="vessel-label">
        <span className="live-dot" />
        {lab.result
          ? r
            ? before
              ? "Before reaction · schematic"
              : "Observation complete"
            : "Outcome not visualized"
          : lab.selected.length
            ? "Reactants added · schematic"
            : "Your next discovery starts here"}
      </div>
    </div>
  );
}
