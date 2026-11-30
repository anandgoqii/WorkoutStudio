import React from 'react';
import { ArrowLeft, ArrowRight, Check, Dumbbell } from 'lucide-react';

interface ProgramPreviewPhoneProps {
  onStartPlan: () => void;
  isVisible: boolean;
}

const PLAN_HIGHLIGHTS = [
  'Personalised Workouts',
  'Progress Tracking',
  'Equipment-Compatible Exercises',
];

export const ProgramPreviewPhone: React.FC<ProgramPreviewPhoneProps> = ({
  onStartPlan,
  isVisible,
}) => {
  return (
    <div className="flex-1 flex flex-col justify-between bg-white px-3.5 pt-1 pb-2.5 text-left select-none">
      <div>
        {/* App Header */}
        <div className="flex items-center justify-between pb-1.5">
          <span className="text-[#191D1B]/70" aria-hidden="true">
            <ArrowLeft className="w-3.5 h-3.5" />
          </span>
          <span className="text-[11px] font-extrabold tracking-tight text-[#191D1B]">
            Workout<span className="text-[#43B52B]">Studio</span>
          </span>
          <span className="w-3.5" aria-hidden="true" />
        </div>

        {/* Step Progress */}
        <div className="text-center mt-0.5">
          <div className="text-[9px] font-bold text-[#737373] tracking-wider uppercase tabular-nums">
            Step <span className="text-[#43B52B]">3</span> of 3
          </div>
          <div className="w-full h-1 bg-[#F5F6F7] rounded-full overflow-hidden mt-1">
            <div
              className={`h-full bg-[#43B52B] rounded-full transition-all duration-700 delay-300 ease-out motion-reduce:transition-none ${
                isVisible ? 'w-full' : 'w-0'
              }`}
            />
          </div>
        </div>

        {/* Main Heading */}
        <h4 className="mt-3 mb-2.5 text-[11px] font-extrabold text-[#191D1B] uppercase tracking-tight text-center leading-tight">
          YOUR PLAN IS READY!
        </h4>

        {/* Strength Builder Program Card */}
        <div className="rounded-2xl border border-[#E8EAE7] bg-white overflow-hidden shadow-sm">
          {/* Cover Photo */}
          <div className="relative h-[128px] bg-[#191D1B] overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center bg-[#191D1B] text-[#43B52B]">
              <Dumbbell className="w-6 h-6" />
            </div>
            <img
              src="/src/assets/images/program_strength_builder_1794812339232.jpg"
              alt="Strength Builder program"
              referrerPolicy="no-referrer"
              className="relative z-10 w-full h-full object-cover object-top"
            />
          </div>

          {/* Program Details */}
          <div className="p-3 space-y-2.5">
            <div>
              <div className="text-[12px] font-extrabold text-[#191D1B] uppercase tracking-tight leading-tight">
                STRENGTH BUILDER
              </div>
              <div className="flex items-center gap-1.5 text-[9px] font-semibold text-[#737373] tracking-wide uppercase mt-0.5 tabular-nums">
                <span>6 WEEKS</span>
                <span aria-hidden="true">·</span>
                <span>INTERMEDIATE</span>
              </div>
              <p className="text-[9px] text-[#737373] leading-snug mt-1.5">
                Structured progressive resistance training tailored to your goals and Dumbbell setup.
              </p>
            </div>

            <div className="pt-2 border-t border-[#F5F6F7] space-y-1.5">
              {PLAN_HIGHLIGHTS.map((item) => (
                <div key={item} className="flex items-center gap-1.5">
                  <Check className="w-3 h-3 text-[#43B52B] stroke-[2.8] shrink-0" />
                  <span className="text-[9.5px] font-semibold text-[#191D1B] leading-tight">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Primary CTA */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onStartPlan();
        }}
        className="w-full mt-2 py-2 rounded-full bg-[#43B52B] hover:bg-[#2F951E] text-white text-[10px] font-bold uppercase tracking-wide flex items-center justify-center gap-1 shadow-sm transition-colors cursor-pointer"
      >
        <span>START MY PLAN</span>
        <ArrowRight className="w-3 h-3 stroke-[2.5]" />
      </button>
    </div>
  );
};
