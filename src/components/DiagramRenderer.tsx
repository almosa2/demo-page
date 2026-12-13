import React from 'react';
import { DiagramId } from '../data/modelsData';

interface DiagramRendererProps {
  diagramId: DiagramId;
  activePhaseIndex?: number;
  variant?: 'card' | 'compact' | 'hero' | 'video';
  compoundRate?: number;
  className?: string;
}

/**
 * Scientific, line-based SVG model renderer.
 * Consistent palette:
 * - Forest Green (#315F49): primary trajectory
 * - Scientific Blue (#527B9A): secondary curve / axes
 * - Burnt Orange (#EA7949): signal markers & active phase focal points
 * - Surface: #F7F9F7 or #FFFFFF with 18% gridlines
 */
export function DiagramRenderer({
  diagramId,
  activePhaseIndex = 1,
  variant = 'card',
  compoundRate = 8,
  className = '',
}: DiagramRendererProps) {
  const showDetailLabels = variant === 'hero' || variant === 'video' || variant === 'card';
  const gridOpacity = variant === 'compact' ? 0.14 : 0.2;

  const GridBackdrop = () => (
    <g stroke="#747D77" strokeOpacity={gridOpacity} strokeWidth="0.75">
      <line x1="28" y1="32" x2="296" y2="32" />
      <line x1="28" y1="68" x2="296" y2="68" />
      <line x1="28" y1="104" x2="296" y2="104" />
      <line x1="28" y1="140" x2="296" y2="140" />
      <line x1="95" y1="24" x2="95" y2="156" />
      <line x1="162" y1="24" x2="162" y2="156" />
      <line x1="229" y1="24" x2="229" y2="156" />
      {/* Main axes */}
      <line x1="28" y1="22" x2="28" y2="156" stroke="#202722" strokeOpacity="0.24" strokeWidth="1" />
      <line x1="28" y1="156" x2="298" y2="156" stroke="#202722" strokeOpacity="0.24" strokeWidth="1" />
    </g>
  );

  const renderGraphic = () => {
    switch (diagramId) {
      case 'product-life-cycle': {
        const pts = [
          { x: 60, y: 140, label: 'Intro' },
          { x: 128, y: 82, label: 'Growth' },
          { x: 204, y: 42, label: 'Maturity' },
          { x: 274, y: 92, label: 'Decline' },
        ];
        const active = pts[Math.min(Math.max(activePhaseIndex, 0), 3)];
        return (
          <>
            <GridBackdrop />
            {/* Phase dividers */}
            <g stroke="#527B9A" strokeOpacity="0.25" strokeDasharray="3 3" strokeWidth="1">
              <line x1="95" y1="26" x2="95" y2="156" />
              <line x1="162" y1="26" x2="162" y2="156" />
              <line x1="234" y1="26" x2="234" y2="156" />
            </g>
            {/* Profit / Adoption curve (Scientific Blue) */}
            <path
              d="M34 152 C 74 154, 102 126, 134 108 C 166 90, 200 78, 224 88 C 250 98, 272 126, 290 144"
              stroke="#527B9A"
              strokeWidth="1.6"
              strokeDasharray="4 3"
              fill="none"
            />
            {/* Sales / Market trajectory (Forest Green) */}
            <path
              d="M34 148 C 66 146, 94 128, 128 82 C 156 44, 198 34, 232 48 C 254 58, 272 86, 290 110"
              stroke="#315F49"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
            />
            {pts.map((p, idx) => (
              <g key={p.label}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={idx === activePhaseIndex ? 5 : 3.2}
                  fill={idx === activePhaseIndex ? '#EA7949' : '#FFFFFF'}
                  stroke={idx === activePhaseIndex ? '#FFFFFF' : '#315F49'}
                  strokeWidth="1.75"
                />
                {showDetailLabels && (
                  <text
                    x={p.x}
                    y="170"
                    textAnchor="middle"
                    fontSize="9"
                    fill={idx === activePhaseIndex ? '#202722' : '#747D77'}
                    fontWeight={idx === activePhaseIndex ? '600' : '400'}
                  >
                    {p.label}
                  </text>
                )}
              </g>
            ))}
            {showDetailLabels && (
              <>
                <line
                  x1={active.x}
                  y1={active.y + 6}
                  x2={active.x}
                  y2="156"
                  stroke="#EA7949"
                  strokeOpacity="0.45"
                  strokeDasharray="2 2"
                />
                <text x="34" y="22" fontSize="9" fill="#315F49" fontWeight="600">
                  MARKET VOLUME
                </text>
                <text x="294" y="22" textAnchor="end" fontSize="9" fill="#527B9A">
                  PROFIT CURVE
                </text>
              </>
            )}
          </>
        );
      }

      case 'aida-model': {
        const stages = [
          { label: 'A', full: 'Attention', x: 52, w: 224, y: 34 },
          { label: 'I', full: 'Interest', x: 76, w: 176, y: 66 },
          { label: 'D', full: 'Desire', x: 102, w: 124, y: 98 },
          { label: 'A', full: 'Action', x: 128, w: 72, y: 130 },
        ];
        return (
          <>
            <GridBackdrop />
            {/* Funnel guide lines */}
            <path d="M52 34 L128 138 M276 34 L200 138" stroke="#527B9A" strokeWidth="1.4" strokeDasharray="3 3" fill="none" />
            {stages.map((s, idx) => {
              const isActive = idx === activePhaseIndex;
              return (
                <g key={s.full}>
                  <rect
                    x={s.x}
                    y={s.y}
                    width={s.w}
                    height="22"
                    rx="2"
                    fill={isActive ? '#315F49' : '#FFFFFF'}
                    stroke={isActive ? '#315F49' : '#527B9A'}
                    strokeWidth="1.4"
                  />
                  <circle cx={s.x + 12} cy={s.y + 11} r="3" fill={isActive ? '#EA7949' : '#315F49'} />
                  {showDetailLabels && (
                    <text
                      x={s.x + s.w / 2}
                      y={s.y + 14.5}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="500"
                      fill={isActive ? '#FFFFFF' : '#202722'}
                    >
                      {s.full}
                    </text>
                  )}
                </g>
              );
            })}
          </>
        );
      }

      case 'ansoff-matrix':
        return (
          <>
            <GridBackdrop />
            <rect x="64" y="28" width="196" height="120" fill="#FFFFFF" stroke="#E7EBE8" strokeWidth="1.2" />
            <line x1="162" y1="28" x2="162" y2="148" stroke="#315F49" strokeWidth="1.5" />
            <line x1="64" y1="88" x2="260" y2="88" stroke="#315F49" strokeWidth="1.5" />
            <path d="M98 118 L224 58" stroke="#527B9A" strokeWidth="1.5" strokeDasharray="4 3" fill="none" />
            <circle cx="113" cy="118" r="4" fill="#315F49" />
            <circle cx="211" cy="118" r="4" fill="#527B9A" />
            <circle cx="113" cy="58" r="4" fill="#527B9A" />
            <circle cx="211" cy="58" r="5" fill="#EA7949" />
            {showDetailLabels && (
              <>
                <text x="113" y="47" textAnchor="middle" fontSize="8.5" fill="#202722">Market Dev.</text>
                <text x="211" y="47" textAnchor="middle" fontSize="8.5" fill="#EA7949" fontWeight="600">Diversification</text>
                <text x="113" y="136" textAnchor="middle" fontSize="8.5" fill="#315F49" fontWeight="600">Penetration</text>
                <text x="211" y="136" textAnchor="middle" fontSize="8.5" fill="#202722">Product Dev.</text>
              </>
            )}
          </>
        );

      case 'market-segmentation':
        return (
          <>
            <GridBackdrop />
            <circle cx="104" cy="76" r="34" fill="#315F49" fillOpacity="0.06" stroke="#315F49" strokeWidth="1.6" />
            <circle cx="176" cy="96" r="40" fill="#527B9A" fillOpacity="0.06" stroke="#527B9A" strokeWidth="1.6" />
            <circle cx="232" cy="58" r="24" fill="#FFFFFF" stroke="#315F49" strokeWidth="1.6" strokeDasharray="3 2" />
            <path d="M104 76 L176 96 L232 58" stroke="#315F49" strokeWidth="1.5" fill="none" />
            <circle cx="104" cy="76" r="4" fill="#315F49" />
            <circle cx="176" cy="96" r="4.5" fill="#EA7949" />
            <circle cx="232" cy="58" r="3.5" fill="#527B9A" />
            {showDetailLabels && (
              <>
                <text x="104" y="122" textAnchor="middle" fontSize="8.5" fill="#202722">Cohort A</text>
                <text x="176" y="148" textAnchor="middle" fontSize="8.5" fill="#202722">Target Segment</text>
                <text x="232" y="92" textAnchor="middle" fontSize="8.5" fill="#527B9A">Niche</text>
              </>
            )}
          </>
        );

      case 'change-curve':
        return (
          <>
            <GridBackdrop />
            <line x1="28" y1="86" x2="294" y2="86" stroke="#527B9A" strokeOpacity="0.4" strokeDasharray="4 4" />
            <path
              d="M36 68 C 66 64, 86 84, 114 126 C 138 156, 174 146, 208 102 C 234 68, 256 44, 288 38"
              stroke="#315F49"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="54" cy="68" r="3.5" fill="#315F49" />
            <circle cx="144" cy="142" r="5" fill="#EA7949" />
            <circle cx="210" cy="100" r="3.5" fill="#527B9A" />
            <circle cx="284" cy="39" r="4" fill="#EA7949" />
            {showDetailLabels && (
              <>
                <text x="54" y="54" textAnchor="middle" fontSize="8.5" fill="#747D77">Shock</text>
                <text x="144" y="168" textAnchor="middle" fontSize="8.5" fill="#EA7949" fontWeight="600">Valley</text>
                <text x="210" y="168" textAnchor="middle" fontSize="8.5" fill="#527B9A">Explore</text>
                <text x="278" y="28" textAnchor="end" fontSize="8.5" fill="#315F49" fontWeight="600">Commitment</text>
              </>
            )}
          </>
        );

      case 'lewins-change-model':
        return (
          <>
            <GridBackdrop />
            {/* Step trajectory */}
            <path
              d="M40 124 L98 124 C 122 124, 128 84, 152 84 L178 84 C 202 84, 212 46, 236 46 L286 46"
              stroke="#315F49"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
            />
            <path d="M70 124 L152 84 L260 46" stroke="#527B9A" strokeWidth="1.3" strokeDasharray="3 3" fill="none" />
            <circle cx="70" cy="124" r="4" fill="#527B9A" />
            <circle cx="164" cy="84" r="5" fill="#EA7949" />
            <circle cx="264" cy="46" r="4" fill="#315F49" />
            {showDetailLabels && (
              <>
                <text x="70" y="142" textAnchor="middle" fontSize="9" fill="#202722">1. Unfreeze</text>
                <text x="164" y="102" textAnchor="middle" fontSize="9" fill="#EA7949" fontWeight="600">2. Move</text>
                <text x="260" y="64" textAnchor="middle" fontSize="9" fill="#315F49" fontWeight="600">3. Refreeze</text>
              </>
            )}
          </>
        );

      case 'change-management-process':
        return (
          <>
            <GridBackdrop />
            <path d="M44 96 C 98 44, 138 136, 192 84 C 228 50, 256 62, 286 44" stroke="#315F49" strokeWidth="2.2" fill="none" />
            {[
              { x: 52, y: 88, label: 'Diagnose' },
              { x: 122, y: 94, label: 'Align' },
              { x: 192, y: 84, label: 'Act' },
              { x: 274, y: 50, label: 'Sustain' },
            ].map((node, i) => (
              <g key={node.label}>
                <circle cx={node.x} cy={node.y} r={i === 2 ? 5 : 4} fill={i === 2 ? '#EA7949' : '#FFFFFF'} stroke="#315F49" strokeWidth="1.8" />
                {showDetailLabels && (
                  <text x={node.x} y={node.y + 20} textAnchor="middle" fontSize="8.5" fill="#202722">
                    {node.label}
                  </text>
                )}
              </g>
            ))}
          </>
        );

      case 'organizational-development':
        return (
          <>
            <GridBackdrop />
            <path
              d="M44 132 C 74 132, 82 96, 114 102 C 142 108, 154 68, 188 74 C 216 80, 234 40, 284 36"
              stroke="#315F49"
              strokeWidth="2.2"
              fill="none"
            />
            <path d="M44 132 L284 48" stroke="#527B9A" strokeWidth="1.3" strokeDasharray="3 3" fill="none" />
            <circle cx="114" cy="102" r="3.5" fill="#527B9A" />
            <circle cx="188" cy="74" r="4.5" fill="#EA7949" />
            <circle cx="284" cy="36" r="4" fill="#315F49" />
            {showDetailLabels && (
              <text x="164" y="170" textAnchor="middle" fontSize="8.5" fill="#747D77">
                Iterative Learning Cycles
              </text>
            )}
          </>
        );

      case 'swot-analysis':
        return (
          <>
            <GridBackdrop />
            <line x1="162" y1="26" x2="162" y2="152" stroke="#315F49" strokeWidth="1.6" />
            <line x1="56" y1="88" x2="268" y2="88" stroke="#315F49" strokeWidth="1.6" />
            <rect x="64" y="34" width="90" height="46" fill="#FFFFFF" stroke="#E7EBE8" />
            <rect x="170" y="34" width="90" height="46" fill="#FFFFFF" stroke="#E7EBE8" />
            <rect x="64" y="96" width="90" height="46" fill="#FFFFFF" stroke="#E7EBE8" />
            <rect x="170" y="96" width="90" height="46" fill="#FFFFFF" stroke="#E7EBE8" />
            <circle cx="109" cy="57" r="4" fill="#315F49" />
            <circle cx="215" cy="57" r="4" fill="#527B9A" />
            <circle cx="109" cy="119" r="4" fill="#315F49" />
            <circle cx="215" cy="119" r="4.5" fill="#EA7949" />
            {showDetailLabels && (
              <>
                <text x="109" y="47" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#315F49">STRENGTHS</text>
                <text x="215" y="47" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#527B9A">WEAKNESSES</text>
                <text x="109" y="109" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#315F49">OPPORTUNITIES</text>
                <text x="215" y="109" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#EA7949">THREATS</text>
              </>
            )}
          </>
        );

      case 'business-model-canvas':
        return (
          <>
            <GridBackdrop />
            <g fill="#FFFFFF" stroke="#527B9A" strokeWidth="1.1">
              <rect x="44" y="32" width="44" height="82" />
              <rect x="88" y="32" width="46" height="41" />
              <rect x="88" y="73" width="46" height="41" />
              <rect x="134" y="32" width="52" height="82" stroke="#315F49" strokeWidth="1.6" />
              <rect x="186" y="32" width="46" height="41" />
              <rect x="186" y="73" width="46" height="41" />
              <rect x="232" y="32" width="48" height="82" />
              <rect x="44" y="114" width="118" height="32" />
              <rect x="162" y="114" width="118" height="32" />
            </g>
            <path d="M66 72 L160 72 L256 72" stroke="#315F49" strokeWidth="1.4" strokeDasharray="3 3" fill="none" />
            <circle cx="160" cy="72" r="5" fill="#EA7949" />
            {showDetailLabels && (
              <>
                <text x="160" y="54" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#315F49">VALUE</text>
                <text x="103" y="133" textAnchor="middle" fontSize="8" fill="#747D77">Cost Structure</text>
                <text x="221" y="133" textAnchor="middle" fontSize="8" fill="#315F49">Revenue Streams</text>
              </>
            )}
          </>
        );

      case 'business-growth':
        return (
          <>
            <GridBackdrop />
            <path
              d="M36 142 C 66 138, 88 124, 108 106 L 114 114 C 138 96, 158 76, 182 64 L 188 74 C 216 56, 248 42, 286 34"
              stroke="#315F49"
              strokeWidth="2.2"
              fill="none"
            />
            <circle cx="111" cy="110" r="4.5" fill="#EA7949" />
            <circle cx="185" cy="69" r="4.5" fill="#EA7949" />
            <circle cx="284" cy="34" r="4" fill="#315F49" />
            {showDetailLabels && (
              <>
                <text x="111" y="134" textAnchor="middle" fontSize="8" fill="#747D77">Crisis I</text>
                <text x="185" y="92" textAnchor="middle" fontSize="8" fill="#747D77">Crisis II</text>
                <text x="278" y="25" textAnchor="end" fontSize="8.5" fill="#315F49" fontWeight="600">Scale</text>
              </>
            )}
          </>
        );

      case 'organizational-structures':
        return (
          <>
            <GridBackdrop />
            <g stroke="#315F49" strokeWidth="1.5">
              <line x1="162" y1="44" x2="162" y2="74" />
              <line x1="88" y1="74" x2="236" y2="74" />
              <line x1="88" y1="74" x2="88" y2="112" />
              <line x1="162" y1="74" x2="162" y2="112" />
              <line x1="236" y1="74" x2="236" y2="112" />
            </g>
            <path d="M88 112 C 130 132, 194 132, 236 112" stroke="#527B9A" strokeWidth="1.4" strokeDasharray="3 3" fill="none" />
            <circle cx="162" cy="40" r="5" fill="#EA7949" />
            <circle cx="88" cy="116" r="4" fill="#315F49" />
            <circle cx="162" cy="116" r="4" fill="#315F49" />
            <circle cx="236" cy="116" r="4" fill="#527B9A" />
            {showDetailLabels && (
              <text x="162" y="148" textAnchor="middle" fontSize="8.5" fill="#747D77">
                Decision & Coordination Lines
              </text>
            )}
          </>
        );

      case 'innovation-s-curve':
        return (
          <>
            <GridBackdrop />
            {/* Old S-Curve */}
            <path
              d="M36 144 C 84 142, 108 62, 168 58 C 194 56, 214 56, 228 56"
              stroke="#527B9A"
              strokeWidth="2"
              fill="none"
            />
            {/* Next S-Curve Leap */}
            <path
              d="M148 134 C 192 130, 214 46, 286 30"
              stroke="#315F49"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            <line x1="148" y1="58" x2="148" y2="134" stroke="#EA7949" strokeDasharray="3 2" strokeWidth="1.2" />
            <circle cx="148" cy="63" r="4" fill="#527B9A" />
            <circle cx="148" cy="134" r="4.5" fill="#EA7949" />
            <circle cx="286" cy="30" r="4.5" fill="#EA7949" />
            {showDetailLabels && (
              <>
                <text x="86" y="88" fontSize="8.5" fill="#527B9A">Current S-Curve</text>
                <text x="276" y="22" textAnchor="end" fontSize="8.5" fill="#315F49" fontWeight="600">Next Curve</text>
              </>
            )}
          </>
        );

      case 'diffusion-of-innovations':
        return (
          <>
            <GridBackdrop />
            {/* Bell curve */}
            <path
              d="M36 146 C 78 146, 108 52, 162 52 C 216 52, 246 146, 288 146"
              stroke="#315F49"
              strokeWidth="2.2"
              fill="#315F49"
              fillOpacity="0.06"
            />
            {/* Cumulative S-curve */}
            <path
              d="M36 146 C 110 144, 152 96, 288 34"
              stroke="#527B9A"
              strokeWidth="1.8"
              strokeDasharray="4 3"
              fill="none"
            />
            <circle cx="98" cy="112" r="4.5" fill="#EA7949" />
            <circle cx="162" cy="52" r="4" fill="#315F49" />
            {showDetailLabels && (
              <>
                <text x="98" y="168" textAnchor="middle" fontSize="8" fill="#EA7949" fontWeight="600">Early Adopters</text>
                <text x="168" y="168" textAnchor="middle" fontSize="8" fill="#315F49">Majority</text>
                <text x="262" y="28" textAnchor="end" fontSize="8" fill="#527B9A">Cumulative %</text>
              </>
            )}
          </>
        );

      case 'innovation-process':
        return (
          <>
            <GridBackdrop />
            {/* Double diamond */}
            <path
              d="M38 90 L100 42 L162 90 L224 42 L286 90 L224 138 L162 90 L100 138 Z"
              stroke="#315F49"
              strokeWidth="1.8"
              fill="none"
            />
            <path d="M38 90 L286 90" stroke="#527B9A" strokeWidth="1.3" strokeDasharray="3 3" fill="none" />
            <circle cx="38" cy="90" r="4" fill="#EA7949" />
            <circle cx="162" cy="90" r="4" fill="#315F49" />
            <circle cx="286" cy="90" r="4.5" fill="#EA7949" />
            {showDetailLabels && (
              <>
                <text x="100" y="34" textAnchor="middle" fontSize="8.5" fill="#527B9A">Discover</text>
                <text x="224" y="34" textAnchor="middle" fontSize="8.5" fill="#315F49" fontWeight="600">Develop</text>
              </>
            )}
          </>
        );

      case 'technology-adoption':
        return (
          <>
            <GridBackdrop />
            <path d="M38 144 C 68 140, 86 94, 114 90 L 114 146" stroke="#527B9A" strokeWidth="2" fill="none" />
            <path d="M146 146 L 146 72 C 176 46, 224 58, 286 144" stroke="#315F49" strokeWidth="2.2" fill="none" />
            <rect x="116" y="76" width="28" height="72" fill="#EA7949" fillOpacity="0.12" />
            <circle cx="130" cy="112" r="4.5" fill="#EA7949" />
            {showDetailLabels && (
              <>
                <text x="130" y="68" textAnchor="middle" fontSize="8.5" fill="#EA7949" fontWeight="600">CHASM</text>
                <text x="218" y="48" textAnchor="middle" fontSize="8.5" fill="#315F49">Mainstream</text>
              </>
            )}
          </>
        );

      case 'compound-interest': {
        const lift = Math.min(28, Math.max(0, (compoundRate - 4) * 2.5));
        const endY = Math.max(24, 54 - lift);
        return (
          <>
            <GridBackdrop />
            {/* Linear baseline */}
            <path d="M36 144 L286 104" stroke="#527B9A" strokeWidth="1.7" strokeDasharray="4 3" fill="none" />
            {/* Exponential curve */}
            <path
              d={`M36 144 C 120 138, 200 108, 286 ${endY}`}
              stroke="#315F49"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="164" cy="118" r="4" fill="#315F49" />
            <circle cx="286" cy={endY} r="5" fill="#EA7949" />
            {showDetailLabels && (
              <>
                <text x="282" y="96" textAnchor="end" fontSize="8.5" fill="#527B9A">Linear</text>
                <text x="276" y={endY - 8} textAnchor="end" fontSize="8.5" fill="#315F49" fontWeight="600">
                  Compound ({compoundRate}%)
                </text>
              </>
            )}
          </>
        );
      }

      case 'cash-flow-development':
        return (
          <>
            <GridBackdrop />
            {/* Zero baseline */}
            <line x1="28" y1="96" x2="294" y2="96" stroke="#202722" strokeOpacity="0.4" strokeWidth="1" />
            <path
              d="M36 96 C 64 134, 98 144, 134 126 C 166 110, 186 96, 210 72 C 236 48, 262 36, 288 32"
              stroke="#315F49"
              strokeWidth="2.4"
              fill="none"
            />
            <circle cx="94" cy="136" r="4" fill="#527B9A" />
            <circle cx="188" cy="96" r="5" fill="#EA7949" />
            <circle cx="286" cy="33" r="4" fill="#315F49" />
            {showDetailLabels && (
              <>
                <text x="94" y="152" textAnchor="middle" fontSize="8" fill="#527B9A">Trough</text>
                <text x="188" y="84" textAnchor="middle" fontSize="8.5" fill="#EA7949" fontWeight="600">Break-Even</text>
              </>
            )}
          </>
        );

      case 'investment-growth':
        return (
          <>
            <GridBackdrop />
            {/* Confidence corridor */}
            <path
              d="M36 138 C 120 118, 200 72, 286 30 L 286 88 C 200 106, 120 130, 36 138 Z"
              fill="#527B9A"
              fillOpacity="0.1"
            />
            <path
              d="M36 138 C 120 122, 200 90, 286 56"
              stroke="#315F49"
              strokeWidth="2.4"
              fill="none"
            />
            <path
              d="M36 138 L 76 124 L 114 132 L 154 102 L 198 108 L 244 68 L 286 56"
              stroke="#527B9A"
              strokeWidth="1.4"
              fill="none"
            />
            <circle cx="286" cy="56" r="4.5" fill="#EA7949" />
            {showDetailLabels && (
              <text x="282" y="24" textAnchor="end" fontSize="8.5" fill="#527B9A">Volatility Band</text>
            )}
          </>
        );

      case 'financial-planning-models':
        return (
          <>
            <GridBackdrop />
            <path d="M36 126 C 120 112, 200 78, 286 36" stroke="#315F49" strokeWidth="2.2" fill="none" />
            <path d="M36 126 C 120 118, 200 96, 286 76" stroke="#527B9A" strokeWidth="1.8" fill="none" />
            <path d="M36 126 C 120 124, 200 120, 286 116" stroke="#747D77" strokeWidth="1.4" strokeDasharray="3 3" fill="none" />
            <circle cx="36" cy="126" r="4" fill="#EA7949" />
            <circle cx="286" cy="36" r="4" fill="#315F49" />
            <circle cx="286" cy="76" r="4" fill="#527B9A" />
            {showDetailLabels && (
              <>
                <text x="280" y="28" textAnchor="end" fontSize="8" fill="#315F49">Optimistic</text>
                <text x="280" y="68" textAnchor="end" fontSize="8" fill="#527B9A">Base Plan</text>
                <text x="280" y="132" textAnchor="end" fontSize="8" fill="#747D77">Buffer Floor</text>
              </>
            )}
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 320 180"
      className={`w-full h-full block ${className}`}
      role="img"
      aria-label={`${diagramId.replace(/-/g, ' ')} scientific line diagram`}
    >
      {renderGraphic()}
    </svg>
  );
}
