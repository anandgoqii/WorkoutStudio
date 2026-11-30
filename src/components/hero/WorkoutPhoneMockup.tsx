import React from 'react';
import { AutoScrollingAppScreen } from './AutoScrollingAppScreen';

interface WorkoutPhoneMockupProps {
  onSelectProgram: (id: string) => void;
  onOpenAssessment: () => void;
}

export const WorkoutPhoneMockup: React.FC<WorkoutPhoneMockupProps> = ({
  onSelectProgram,
  onOpenAssessment,
}) => {
  return (
    <div className="relative select-none z-30 transition-transform duration-500 hover:scale-[1.01]">
      {/* 3D Perspective Container with realistic tilt */}
      <div
        className="relative mx-auto w-[275px] sm:w-[305px] h-[550px] sm:h-[610px] rounded-[48px] p-[10px] bg-gradient-to-b from-[#2B2D2F] via-[#151718] to-[#0A0B0C] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.45),0_15px_30px_-10px_rgba(0,0,0,0.3),0_0_0_1px_rgba(255,255,255,0.15)] ring-1 ring-black/40"
        style={{
          transform: 'perspective(1200px) rotateY(-6deg) rotateX(2deg) rotateZ(0.5deg)',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Metal Edge Highlight Rim */}
        <div className="absolute inset-0 rounded-[48px] pointer-events-none ring-1 ring-inset ring-white/20" />

        {/* Side Hardware Buttons */}
        {/* Volume buttons (left) */}
        <div className="absolute -left-[12px] top-[105px] w-[3px] h-[32px] bg-[#3A3C3E] rounded-l-md shadow-sm" />
        <div className="absolute -left-[12px] top-[148px] w-[3px] h-[32px] bg-[#3A3C3E] rounded-l-md shadow-sm" />
        {/* Power button (right) */}
        <div className="absolute -right-[12px] top-[125px] w-[3px] h-[48px] bg-[#3A3C3E] rounded-r-md shadow-sm" />

        {/* Screen Bezel Container */}
        <div className="relative w-full h-full rounded-[38px] overflow-hidden bg-white border border-black shadow-inner flex flex-col">
          {/* Speaker / Dynamic Island pill */}
          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-30 w-24 h-5 bg-black rounded-full flex items-center justify-between px-2.5 pointer-events-none shadow-sm">
            <div className="w-2 h-2 rounded-full bg-[#1A1A1A] ring-1 ring-white/10" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#111] ring-1 ring-[#333]" />
          </div>

          {/* Screen Content: Live React Component with Auto-scrolling */}
          <div className="w-full h-full pt-4 overflow-hidden">
            <AutoScrollingAppScreen
              onSelectProgram={onSelectProgram}
              onOpenAssessment={onOpenAssessment}
            />
          </div>

          {/* Glass Glare Sheen Overlay */}
          <div
            className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.12] rounded-[38px]"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
};
