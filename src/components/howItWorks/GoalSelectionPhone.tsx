import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Flame,
  Dumbbell,
  Zap,
  Activity,
  ShieldAlert,
  Target,
  Heart,
  Clock,
  UserCheck,
} from 'lucide-react';

interface GoalSelectionPhoneProps {
  selectedGoal: string;
  onSelectGoal: (goal: string) => void;
  onContinue: () => void;
  isVisible: boolean;
}

const GOAL_ITEMS = [
  { label: 'Weight Loss', icon: Flame },
  { label: 'Strength', icon: Dumbbell },
  { label: 'Tone', icon: Zap },
  { label: 'Mobility & Flexibility', icon: Activity },
  { label: 'Back/Knee Pain Relief', icon: ShieldAlert },
  { label: 'Gain Muscles', icon: Target },
  { label: 'Cardio', icon: Heart },
  { label: 'Endurance', icon: Clock },
  { label: 'General Fitness', icon: UserCheck },
  { label: 'Senior-Friendly Workouts', icon: ShieldAlert },
];

export const GoalSelectionPhone: React.FC<GoalSelectionPhoneProps> = ({
  selectedGoal,
  onSelectGoal,
  onContinue,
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
            Step <span className="text-[#43B52B]">1</span> of 3
          </div>
          <div className="w-full h-1 bg-[#F5F6F7] rounded-full overflow-hidden mt-1">
            <div
              className={`h-full bg-[#43B52B] rounded-full transition-all duration-700 ease-out motion-reduce:transition-none ${
                isVisible ? 'w-1/3' : 'w-0'
              }`}
            />
          </div>
        </div>

        {/* Main Heading */}
        <h4 className="mt-2.5 mb-2 text-[11px] font-extrabold text-[#191D1B] uppercase tracking-tight text-center leading-tight">
          WHAT&apos;S YOUR MAIN FITNESS GOAL?
        </h4>

        {/* Compact Option Rows (All 10 Goals) */}
        <div className="space-y-1">
          {GOAL_ITEMS.map((item) => {
            const Icon = item.icon;
            const isSelected = selectedGoal === item.label;
            return (
              <button
                key={item.label}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectGoal(item.label);
                }}
                className={`w-full px-2 py-[4.5px] rounded-lg border flex items-center justify-between gap-2 transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-[#43B52B] bg-[#43B52B]/12 text-[#191D1B] font-bold'
                    : 'border-[#E8EAE7] bg-white text-[#191D1B] hover:border-[#43B52B]/40'
                }`}
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <Icon
                    className={`w-3 h-3 shrink-0 ${
                      isSelected ? 'text-[#2F951E]' : 'text-[#737373]'
                    }`}
                  />
                  <span className="text-[9px] font-semibold leading-none truncate">
                    {item.label}
                  </span>
                </div>

                <span
                  className={`w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-[#43B52B] text-white'
                      : 'border border-[#D5D7D4] bg-white'
                  }`}
                >
                  {isSelected && <Check className="w-2 h-2 stroke-[3]" />}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Continue Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onContinue();
        }}
        className="w-full mt-2 py-2 rounded-full bg-[#43B52B] hover:bg-[#2F951E] text-white text-[10px] font-bold flex items-center justify-center gap-1 shadow-sm transition-colors cursor-pointer"
      >
        <span>Continue</span>
        <ArrowRight className="w-3 h-3 stroke-[2.5]" />
      </button>
    </div>
  );
};
