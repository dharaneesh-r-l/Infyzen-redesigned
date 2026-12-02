'use client'

import React from 'react'

export function ServiceSchematic({
  slug,
  className = '',
}: {
  slug: string
  className?: string
}) {
  return (
    <div className={`service-schematic ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 420 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="service-schematic-svg"
      >
        <defs>
          <pattern
            id={`grid-${slug}`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              stroke="rgba(255,255,255,0.045)"
              strokeWidth="0.75"
            />
          </pattern>
          <radialGradient id={`glow-${slug}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(155, 212, 0, 0.16)" />
            <stop offset="100%" stopColor="rgba(155, 212, 0, 0)" />
          </radialGradient>
        </defs>

        <rect width="420" height="260" fill={`url(#grid-${slug})`} />
        <circle cx="210" cy="130" r="115" fill={`url(#glow-${slug})`} />

        {renderDiagram(slug)}
      </svg>
    </div>
  )
}

function renderDiagram(slug: string) {
  switch (slug) {
    case 'networking-solutions':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M74 130 L150 72 L270 72 L346 130 L270 188 L150 188 Z"
            stroke="rgba(216,226,230,0.28)"
            strokeWidth="1.25"
          />
          <path
            d="M74 130 L346 130 M150 72 L270 188 M150 188 L270 72"
            stroke="#9bd400"
            strokeWidth="1.4"
            strokeOpacity="0.75"
          />
          {[
            [74, 130],
            [150, 72],
            [270, 72],
            [346, 130],
            [270, 188],
            [150, 188],
            [210, 130],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle
                cx={cx}
                cy={cy}
                r={i === 6 ? 12 : 7}
                fill="#151a1f"
                stroke={i === 6 || i === 0 || i === 3 ? '#9bd400' : '#9aa6b0'}
                strokeWidth="1.75"
              />
              {i === 6 && <circle cx={cx} cy={cy} r="4" fill="#9bd400" />}
            </g>
          ))}
        </g>
      )

    case 'cloud-solutions':
      return (
        <g>
          {[0, 1, 2].map((tier) => {
            const y = 64 + tier * 52
            const w = 170 + tier * 36
            const x = 210 - w / 2
            return (
              <g key={tier}>
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height="30"
                  rx="4"
                  fill="rgba(21,26,31,0.86)"
                  stroke={tier === 0 ? '#9bd400' : 'rgba(216,226,230,0.3)'}
                  strokeWidth="1.35"
                />
                <line
                  x1={x + 16}
                  y1={y + 15}
                  x2={x + w - 48}
                  y2={y + 15}
                  stroke="rgba(216,226,230,0.22)"
                  strokeWidth="1.5"
                />
                <circle
                  cx={x + w - 20}
                  cy={y + 15}
                  r="3.5"
                  fill={tier === 0 ? '#9bd400' : '#6c7a86'}
                />
              </g>
            )
          })}
          <path
            d="M210 42 L210 218 M156 94 L156 168 M264 94 L264 168"
            stroke="#9bd400"
            strokeOpacity="0.55"
            strokeDasharray="3 4"
            strokeWidth="1.25"
          />
        </g>
      )

    case 'it-strategy-solutions':
      return (
        <g>
          <circle
            cx="210"
            cy="130"
            r="74"
            stroke="rgba(216,226,230,0.22)"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />
          <circle
            cx="210"
            cy="130"
            r="46"
            stroke="rgba(216,226,230,0.34)"
            strokeWidth="1.25"
          />
          <path
            d="M112 178 L174 146 L224 114 L306 72"
            stroke="#9bd400"
            strokeWidth="2"
          />
          <path d="M294 70 L308 71 L303 85" stroke="#9bd400" strokeWidth="2" />
          {[
            [112, 178],
            [174, 146],
            [224, 114],
            [306, 72],
          ].map(([x, y], i) => (
            <rect
              key={i}
              x={x - 5}
              y={y - 5}
              width="10"
              height="10"
              rx="2"
              fill="#151a1f"
              stroke="#9bd400"
              strokeWidth="1.5"
            />
          ))}
        </g>
      )

    case 'biometric-solutions':
      return (
        <g>
          {[22, 40, 58, 76].map((r, i) => (
            <circle
              key={r}
              cx="210"
              cy="130"
              r={r}
              stroke={i === 1 ? '#9bd400' : 'rgba(216,226,230,0.26)'}
              strokeWidth={i === 1 ? '1.8' : '1.2'}
              strokeDasharray={i === 2 ? '10 6' : undefined}
            />
          ))}
          <path
            d="M148 76 H124 V100 M272 76 H296 V100 M148 184 H124 V160 M272 184 H296 V160"
            stroke="#9bd400"
            strokeWidth="1.8"
          />
          <line
            x1="138"
            y1="130"
            x2="282"
            y2="130"
            stroke="#9bd400"
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />
        </g>
      )

    case 'firewall-security':
      return (
        <g>
          <path
            d="M210 46 L284 74 V134 C284 176 250 202 210 216 C170 202 136 176 136 134 V74 Z"
            fill="rgba(21,26,31,0.82)"
            stroke="rgba(216,226,230,0.34)"
            strokeWidth="1.5"
          />
          <path
            d="M210 64 L264 85 V132 C264 164 238 184 210 195 C182 184 156 164 156 132 V85 Z"
            stroke="#9bd400"
            strokeWidth="1.6"
            strokeOpacity="0.85"
          />
          <line x1="80" y1="130" x2="156" y2="130" stroke="rgba(216,226,230,0.28)" strokeWidth="1.4" />
          <line x1="264" y1="130" x2="340" y2="130" stroke="#9bd400" strokeWidth="1.4" strokeDasharray="4 4" />
          <circle cx="210" cy="128" r="10" fill="#151a1f" stroke="#9bd400" strokeWidth="1.8" />
        </g>
      )

    case 'surveillance-system':
      return (
        <g>
          <path
            d="M110 184 L210 66 L310 184 Z"
            fill="rgba(155,212,0,0.06)"
            stroke="rgba(155,212,0,0.35)"
            strokeWidth="1.2"
          />
          <circle cx="210" cy="66" r="14" fill="#151a1f" stroke="#9bd400" strokeWidth="1.8" />
          <circle cx="210" cy="66" r="5" fill="#9bd400" />
          <path d="M144 148 Q210 170 276 148" stroke="rgba(216,226,230,0.3)" strokeWidth="1.25" />
          <path d="M124 172 Q210 198 296 172" stroke="rgba(216,226,230,0.2)" strokeWidth="1.25" />
        </g>
      )

    case 'video-conferencing':
      return (
        <g>
          <rect x="66" y="74" width="106" height="112" rx="6" fill="rgba(21,26,31,0.85)" stroke="rgba(216,226,230,0.32)" strokeWidth="1.4" />
          <rect x="248" y="74" width="106" height="112" rx="6" fill="rgba(21,26,31,0.85)" stroke="#9bd400" strokeWidth="1.4" />
          <path
            d="M172 130 H190 L198 110 L208 150 L218 116 L226 138 L234 130 H248"
            stroke="#9bd400"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="119" cy="118" r="14" stroke="rgba(216,226,230,0.4)" strokeWidth="1.4" />
          <circle cx="301" cy="118" r="14" stroke="#9bd400" strokeWidth="1.4" />
        </g>
      )

    case 'security-management':
      return (
        <g>
          <rect x="132" y="54" width="156" height="152" rx="8" fill="rgba(21,26,31,0.85)" stroke="rgba(216,226,230,0.28)" strokeWidth="1.4" />
          <rect x="156" y="78" width="108" height="104" rx="4" stroke="#9bd400" strokeWidth="1.4" strokeDasharray="6 4" />
          <polygon points="210,96 240,113 240,147 210,164 180,147 180,113" fill="#151a1f" stroke="#9bd400" strokeWidth="1.8" />
          <circle cx="210" cy="130" r="6" fill="#9bd400" />
        </g>
      )

    case 'infrastructure-solutions':
      return (
        <g>
          {[0, 1, 2].map((col) => {
            const x = 104 + col * 76
            return (
              <g key={col}>
                <rect
                  x={x}
                  y="56"
                  width="60"
                  height="148"
                  rx="4"
                  fill="rgba(21,26,31,0.88)"
                  stroke={col === 1 ? '#9bd400' : 'rgba(216,226,230,0.28)'}
                  strokeWidth="1.4"
                />
                {[0, 1, 2, 3, 4].map((row) => (
                  <line
                    key={row}
                    x1={x + 10}
                    y1={76 + row * 26}
                    x2={x + 50}
                    y2={76 + row * 26}
                    stroke={col === 1 && row < 3 ? '#9bd400' : 'rgba(216,226,230,0.28)'}
                    strokeWidth="2.4"
                  />
                ))}
              </g>
            )
          })}
        </g>
      )

    case 'industrial-iot':
    default:
      return (
        <g>
          <line x1="76" y1="130" x2="344" y2="130" stroke="#9bd400" strokeWidth="1.8" />
          {[110, 176, 244, 310].map((x, i) => (
            <g key={x}>
              <line
                x1={x}
                y1="130"
                x2={x}
                y2={i % 2 === 0 ? 74 : 186}
                stroke="rgba(216,226,230,0.34)"
                strokeWidth="1.4"
              />
              <rect
                x={x - 16}
                y={i % 2 === 0 ? 54 : 186}
                width="32"
                height="20"
                rx="3"
                fill="#151a1f"
                stroke={i % 2 === 0 ? '#9bd400' : 'rgba(216,226,230,0.38)'}
                strokeWidth="1.5"
              />
              <circle cx={x} cy="130" r="4.5" fill="#9bd400" />
            </g>
          ))}
        </g>
      )
  }
}
