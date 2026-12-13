import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { KnowledgeModel, LEARNING_PATHS, MODELS_CATALOG } from '../data/modelsData';

interface ConnectedKnowledgeSectionProps {
  onSelectModel: (model: KnowledgeModel, openVideo?: boolean) => void;
}

export function ConnectedKnowledgeSection({
  onSelectModel,
}: ConnectedKnowledgeSectionProps) {
  return (
    <section
      id="connected-knowledge"
      className="bg-white py-16 lg:py-[84px] border-b border-[#E7EBE8]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 xl:px-0">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <p className="font-technical text-[12px] tracking-[0.02em] text-[#315F49] font-medium">
              Connected Knowledge · Proposed Paths
            </p>
            <h2 className="mt-2 text-[30px] md:text-[42px] font-bold tracking-[-0.025em] leading-[1.15] text-[#202722]">
              One idea leads to{' '}
              <span className="font-editorial italic font-normal text-[#315F49]">another.</span>
            </h2>
          </div>
          <p className="text-[15px] text-[#303B36] max-w-[410px] leading-[1.55]">
            Explore how concepts from different fields connect and help create a broader
            understanding.
          </p>
        </div>

        {/* 3 equal columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LEARNING_PATHS.map((path, pathIdx) => {
            const pathModels = path.modelIds
              .map((id) => MODELS_CATALOG.find((m) => m.id === id))
              .filter((m): m is KnowledgeModel => Boolean(m));

            const shortNodeLabels: Record<string, string> = {
              'product-life-cycle': 'PLC',
              'aida-model': 'AIDA',
              'market-segmentation': 'Segments',
              'swot-analysis': 'SWOT',
              'business-model-canvas': 'Canvas',
              'innovation-s-curve': 'S-Curve',
              'change-curve': 'Change Curve',
              'lewins-change-model': "Lewin's",
              'organizational-development': 'Org Dev',
            };

            const curveConfigs = [
              {
                main: 'M30 82 C 74 80, 96 42, 130 48 C 166 54, 186 24, 230 22',
                sec: 'M30 70 C 84 68, 108 58, 130 48 C 154 38, 188 38, 230 22',
                pts: [
                  { x: 30, y: 82, labelY: 64 },
                  { x: 130, y: 48, labelY: 68 },
                  { x: 230, y: 22, labelY: 42 },
                ],
              },
              {
                main: 'M30 78 C 68 78, 92 64, 130 56 C 168 48, 192 22, 230 20',
                sec: 'M30 62 C 78 60, 102 62, 130 56 C 160 50, 192 38, 230 34',
                pts: [
                  { x: 30, y: 78, labelY: 96 },
                  { x: 130, y: 56, labelY: 38 },
                  { x: 230, y: 20, labelY: 48 },
                ],
              },
              {
                main: 'M30 42 C 72 42, 92 80, 130 72 C 168 64, 190 26, 230 22',
                sec: 'M30 54 C 76 58, 98 68, 130 72 C 164 74, 194 42, 230 34',
                pts: [
                  { x: 30, y: 42, labelY: 26 },
                  { x: 130, y: 72, labelY: 94 },
                  { x: 230, y: 22, labelY: 46 },
                ],
              },
            ];
            const cfg = curveConfigs[pathIdx % curveConfigs.length];

            return (
              <article
                key={path.id}
                className="bg-white border border-[#E7EBE8] rounded-sm p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="font-technical text-[11px] tracking-[0.08em] uppercase text-[#747D77]">
                    Path {path.number}
                  </p>

                  {/* Connected-line SVG diagram */}
                  <div className="mt-3 h-[136px] bg-[#F7F9F7] border border-[#E7EBE8] rounded-sm p-3">
                    <svg
                      viewBox="0 0 260 110"
                      fill="none"
                      className="w-full h-full"
                      aria-hidden="true"
                    >
                      <line x1="16" y1="88" x2="244" y2="88" stroke="#E7EBE8" strokeWidth="1" />
                      <line x1="16" y1="54" x2="244" y2="54" stroke="#E7EBE8" strokeWidth="1" />
                      <path
                        d={cfg.main}
                        stroke="#315F49"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d={cfg.sec}
                        stroke="#527B9A"
                        strokeWidth="1.4"
                        strokeDasharray="3 3"
                      />
                      {cfg.pts.map((pt, idx) => {
                        const model = pathModels[idx];
                        const label = model ? shortNodeLabels[model.id] ?? model.title : '';
                        const anchor = idx === 0 ? 'start' : idx === 1 ? 'middle' : 'end';
                        return (
                          <g key={model?.id ?? idx}>
                            <circle
                              cx={pt.x}
                              cy={pt.y}
                              r="4.5"
                              fill={idx === 1 ? '#315F49' : '#EA7949'}
                              stroke={idx === 1 ? '#FFFFFF' : 'none'}
                              strokeWidth="1.5"
                            />
                            <text
                              x={pt.x}
                              y={pt.labelY}
                              textAnchor={anchor}
                              fontSize="8.5"
                              fontWeight="500"
                              fill="#303B36"
                            >
                              {label}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>

                  <h3 className="mt-4 text-[21px] font-bold text-[#202722]">{path.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-[1.55] text-[#303B36]">
                    {path.description}
                  </p>

                  {/* Related concept links */}
                  <div className="mt-4 pt-3 border-t border-[#E7EBE8] divide-y divide-[#E7EBE8]">
                    {pathModels.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => onSelectModel(m, false)}
                        className="w-full py-2 flex items-center justify-between text-left text-[13px] font-medium text-[#202722] hover:text-[#315F49] transition-colors cursor-pointer"
                      >
                        <span>{m.title}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#747D77]" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>

                {pathModels[0] && (
                  <button
                    type="button"
                    onClick={() => onSelectModel(pathModels[0], true)}
                    className="mt-4 min-h-[40px] px-4 rounded-sm border border-[#315F49] text-[#315F49] hover:bg-[#315F49] hover:text-white text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Explore Path</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
