import React from 'react';
import { SignatureTrajectory } from './BrandMark';

const THINKING_STAGES = [
  {
    number: '01',
    title: 'Observe',
    description: 'Recognize the structure behind an idea.',
    detail: 'Follow the curve before reacting to noise. Visual models reveal the underlying mechanics.',
    svg: (
      <svg viewBox="0 0 240 100" fill="none" className="w-full h-full" aria-hidden="true">
        <line x1="16" y1="82" x2="224" y2="82" stroke="#E7EBE8" strokeWidth="1" />
        <line x1="16" y1="50" x2="224" y2="50" stroke="#E7EBE8" strokeWidth="1" />
        <path d="M24 72 C 70 70, 98 30, 146 34 C 180 38, 198 22, 216 18" stroke="#315F49" strokeWidth="2" />
        <circle cx="24" cy="72" r="4" fill="#EA7949" />
        <circle cx="146" cy="34" r="3.5" fill="#527B9A" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Question',
    description: 'Explore relationships, assumptions, and different possibilities.',
    descriptionWidth: true,
    detail: 'Compare alternative trajectories and ask what happens when core variables shift.',
    svg: (
      <svg viewBox="0 0 240 100" fill="none" className="w-full h-full" aria-hidden="true">
        <line x1="16" y1="82" x2="224" y2="82" stroke="#E7EBE8" strokeWidth="1" />
        <line x1="16" y1="50" x2="224" y2="50" stroke="#E7EBE8" strokeWidth="1" />
        <path d="M24 58 C 80 58, 120 38, 216 20" stroke="#315F49" strokeWidth="2" />
        <path d="M24 58 C 88 60, 128 74, 216 78" stroke="#527B9A" strokeWidth="1.75" strokeDasharray="4 3" />
        <circle cx="114" cy="48" r="4.5" fill="#EA7949" />
        <circle cx="216" cy="20" r="3.5" fill="#315F49" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Think',
    description: 'Develop your own understanding and independent perspective.',
    detail: 'Use each model as a starting point for judgment—not a rigid formula.',
    svg: (
      <svg viewBox="0 0 240 100" fill="none" className="w-full h-full" aria-hidden="true">
        <line x1="16" y1="82" x2="224" y2="82" stroke="#E7EBE8" strokeWidth="1" />
        <line x1="16" y1="50" x2="224" y2="50" stroke="#E7EBE8" strokeWidth="1" />
        <path d="M24 76 C 72 74, 108 56, 146 38 C 174 24, 194 18, 216 14" stroke="#315F49" strokeWidth="2.2" />
        <circle cx="146" cy="38" r="3.5" fill="#527B9A" />
        <circle cx="216" cy="14" r="4.5" fill="#EA7949" />
      </svg>
    ),
  },
];

export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="bg-white py-16 lg:py-[92px] border-b border-[#E7EBE8]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 xl:px-0">
        {/* Heading + Copy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
          <div className="lg:col-span-7">
            <p className="font-technical text-[12px] tracking-[0.02em] text-[#315F49] font-medium">
              Educational Philosophy
            </p>
            <h2 className="mt-2 text-[30px] md:text-[42px] font-bold tracking-[-0.025em] leading-[1.15] text-[#202722] text-balance">
              Understand the model.{' '}
              <span className="font-editorial italic font-normal text-[#315F49]">
                Think for yourself.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] md:text-[16px] leading-[1.6] text-[#303B36]">
              Models help us recognize patterns and ask better questions. They provide a starting
              point for exploring ideas, evaluating possibilities, and developing our own
              perspectives.
            </p>
          </div>
        </div>

        {/* Continuous Signature Trajectory across the 3 stages */}
        <div className="hidden md:block mb-4">
          <SignatureTrajectory variant="connector" />
        </div>

        {/* 3 equal columns on crisp white cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {THINKING_STAGES.map((stage) => (
            <article
              key={stage.number}
              className="bg-white border border-[#E7EBE8] rounded-sm p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between border-b border-[#E7EBE8] pb-3">
                  <span className="font-technical text-[28px] font-medium text-[#315F49] tabular-nums">
                    {stage.number}
                  </span>
                  <span className="font-technical text-[11px] uppercase tracking-[0.1em] text-[#747D77]">
                    Stage {stage.number}
                  </span>
                </div>

                <div className="mt-4 h-[118px] bg-[#F7F9F7] border border-[#E7EBE8] rounded-sm p-3">
                  {stage.svg}
                </div>

                <h3 className="mt-5 text-[22px] font-bold text-[#202722]">{stage.title}</h3>
                <p className="mt-1.5 text-[15px] font-medium text-[#202722] leading-[1.5]">
                  {stage.description}
                </p>
                <p className="mt-2 text-[14px] text-[#747D77] leading-[1.55]">{stage.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
