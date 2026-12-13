import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Pause, Play, RotateCcw, X } from 'lucide-react';
import { KnowledgeModel, MODELS_CATALOG } from '../data/modelsData';
import { computeCompoundSeries } from '../utils/modelsLogic';
import { DiagramRenderer } from './DiagramRenderer';

interface VideoModelModalProps {
  model: KnowledgeModel | null;
  initialMode: 'video' | 'model';
  initialPhaseIndex: number;
  onClose: () => void;
  onSwitchModel: (model: KnowledgeModel) => void;
}

export function VideoModelModal({
  model,
  initialMode,
  initialPhaseIndex,
  onClose,
  onSwitchModel,
}: VideoModelModalProps) {
  const [mode, setMode] = useState<'video' | 'model'>(initialMode);
  const [activePhase, setActivePhase] = useState(initialPhaseIndex);
  const [isPlaying, setIsPlaying] = useState(false);
  const [compoundRate, setCompoundRate] = useState(8);

  useEffect(() => {
    setMode(initialMode);
    setActivePhase(initialPhaseIndex);
    setIsPlaying(false);
  }, [model, initialMode, initialPhaseIndex]);

  useEffect(() => {
    if (!model) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [model, onClose]);

  useEffect(() => {
    if (!isPlaying || !model) return;
    const timer = window.setInterval(() => {
      setActivePhase((prev) => {
        if (prev >= model.phases.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2600);
    return () => window.clearInterval(timer);
  }, [isPlaying, model]);

  if (!model) return null;

  const currentPhase = model.phases[activePhase] ?? model.phases[0];
  const relatedModels = model.relatedIds
    .map((id) => MODELS_CATALOG.find((m) => m.id === id))
    .filter((m): m is KnowledgeModel => Boolean(m));

  const compoundSeries =
    model.diagramId === 'compound-interest' ? computeCompoundSeries(1000, compoundRate, 20) : null;
  const finalCompound = compoundSeries ? compoundSeries[compoundSeries.length - 1] : null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#202722]/60 backdrop-blur-[2px] flex items-center justify-center p-4 md:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-model-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-[#E7EBE8] rounded-sm w-full max-w-[960px] overflow-hidden shadow-xl my-auto">
        {/* Modal Header */}
        <div className="px-5 md:px-7 py-4 border-b border-[#E7EBE8] flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="font-technical text-[11px] text-[#747D77]">
              {model.figureNumber} · {model.categoryLabel} · {model.videoDuration}
            </p>
            <h2
              id="modal-model-title"
              className="text-[20px] md:text-[24px] font-bold text-[#202722] truncate"
            >
              {mode === 'video' ? model.videoTitle : model.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex border border-[#E7EBE8] rounded-sm p-0.5 bg-[#F7F9F7]">
              <button
                type="button"
                onClick={() => setMode('video')}
                className={`h-8 px-3 rounded-sm text-[12px] font-semibold transition-colors cursor-pointer ${
                  mode === 'video'
                    ? 'bg-[#315F49] text-white'
                    : 'text-[#303B36] hover:text-[#202722]'
                }`}
              >
                Video Walkthrough
              </button>
              <button
                type="button"
                onClick={() => setMode('model')}
                className={`h-8 px-3 rounded-sm text-[12px] font-semibold transition-colors cursor-pointer ${
                  mode === 'model'
                    ? 'bg-[#315F49] text-white'
                    : 'text-[#303B36] hover:text-[#202722]'
                }`}
              >
                Model Guide
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="w-10 h-10 rounded-sm border border-[#E7EBE8] flex items-center justify-center text-[#202722] hover:bg-[#F7F9F7] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 md:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 7 cols: Interactive diagram / conceptual video stage */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-[#F7F9F7] border border-[#E7EBE8] rounded-sm p-4 md:p-6 aspect-video relative flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 text-[11px] font-technical text-[#747D77]">
                <span className="whitespace-nowrap">
                  {mode === 'video' ? 'Conceptual Video Preview' : 'Scientific Diagram'}
                </span>
                <span className="text-[#EA7949] font-semibold whitespace-nowrap truncate">
                  Phase {currentPhase.code} · {currentPhase.label}
                </span>
              </div>

              <div className="flex-1 min-h-0 my-2">
                <DiagramRenderer
                  diagramId={model.diagramId}
                  activePhaseIndex={activePhase}
                  compoundRate={compoundRate}
                  variant="video"
                />
              </div>

              {/* Playback / Phase Bar */}
              <div className="pt-3 border-t border-[#E7EBE8] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    className="h-9 px-3.5 rounded-sm bg-[#EA7949] hover:bg-[#d96839] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Pause Walkthrough</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        <span>Play Chapters</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setActivePhase(0);
                    }}
                    aria-label="Restart chapters"
                    className="w-9 h-9 rounded-sm bg-white border border-[#E7EBE8] flex items-center justify-center text-[#303B36] hover:text-[#202722] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>

                <span className="font-technical text-[11px] text-[#747D77]">
                  {currentPhase.timestamp} / {model.videoDuration}
                </span>
              </div>
            </div>

            {/* Interactive slider when inspecting Compound Interest */}
            {compoundSeries && finalCompound && (
              <div className="p-4 bg-[#F7F9F7] border border-[#E7EBE8] rounded-sm space-y-2">
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="compound-rate-slider" className="font-semibold text-[#202722]">
                    Annual Return Rate: {compoundRate}%
                  </label>
                  <span className="font-technical text-[12px] text-[#315F49]">
                    20-Year Value: {finalCompound.compound.toLocaleString()} vs Linear{' '}
                    {finalCompound.linear.toLocaleString()}
                  </span>
                </div>
                <input
                  id="compound-rate-slider"
                  type="range"
                  min={4}
                  max={14}
                  step={1}
                  value={compoundRate}
                  onChange={(e) => setCompoundRate(Number(e.target.value))}
                  className="w-full accent-[#315F49] cursor-pointer"
                />
              </div>
            )}
          </div>

          {/* Right 5 cols: Explanation + 4 Phase Chapters */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
            <div>
              <p className="text-[14px] leading-[1.6] text-[#303B36]">{model.overview}</p>

              <div className="mt-4">
                <p className="font-technical text-[11px] uppercase tracking-[0.08em] text-[#747D77] mb-2.5">
                  Model Stages &amp; Video Chapters
                </p>
                <div className="space-y-2">
                  {model.phases.map((phase, idx) => {
                    const isCurrent = idx === activePhase;
                    return (
                      <button
                        key={phase.code}
                        type="button"
                        onClick={() => {
                          setIsPlaying(false);
                          setActivePhase(idx);
                        }}
                        className={`w-full text-left p-3 rounded-sm border transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-[#F7F9F7] border-[#315F49]'
                            : 'bg-white border-[#E7EBE8] hover:border-[#315F49]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] font-technical">
                          <span className={isCurrent ? 'text-[#EA7949] font-semibold' : 'text-[#747D77]'}>
                            {phase.code} · {phase.label}
                          </span>
                          <span className="text-[#747D77]">{phase.timestamp}</span>
                        </div>
                        <p className="mt-1 text-[13px] text-[#303B36] leading-[1.45]">
                          {phase.summary}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Related models */}
            {relatedModels.length > 0 && (
              <div className="pt-4 border-t border-[#E7EBE8]">
                <p className="font-technical text-[11px] uppercase tracking-[0.08em] text-[#747D77] mb-2">
                  Connected Concepts
                </p>
                <div className="flex flex-wrap gap-2">
                  {relatedModels.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => onSwitchModel(rel)}
                      className="h-9 px-3 rounded-sm border border-[#E7EBE8] hover:border-[#315F49] bg-white hover:bg-[#F7F9F7] text-[12px] font-semibold text-[#202722] inline-flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>{rel.title}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#315F49]" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
