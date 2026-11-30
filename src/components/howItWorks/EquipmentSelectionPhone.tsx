import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  UserCheck,
  Dumbbell,
  Layers,
  Zap,
  Target,
} from 'lucide-react';

interface EquipmentSelectionPhoneProps {
  selectedEquipment: string;
  onSelectEquipment: (equipment: string) => void;
  onContinue: () => void;
  isVisible: boolean;
}

const EQUIPMENT_ITEMS = [
  {
    label: 'Bodyweight Only',
    desc: 'Calisthenics & zero gear',
    icon: UserCheck,
  },
  {
    label: 'Dumbbells',
    desc: 'Progressive free weights',
    icon: Dumbbell,
  },
  {
    label: 'Basic Equipment',
    desc: 'Bands, kettlebells & mat',
    icon: Layers,
  },
  {
    label: 'Cable Machine Only',
    desc: 'Pulley & tension stations',
    icon: Zap,
  },
  {
    label: 'Full Gym',
    desc: 'Barbells, racks & machines',
    icon: Target,
  },
];

export const EquipmentSelectionPhone: React.FC<EquipmentSelectionPhoneProps> = ({
  selectedEquipment,
  onSelectEquipment,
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
            Step <span className="text-[#43B52B]">2</span> of 3
          </div>
          <div className="w-full h-1 bg-[#F5F6F7] rounded-full overflow-hidden mt-1">
            <div
              className={`h-full bg-[#43B52B] rounded-full transition-all duration-700 delay-150 ease-out motion-reduce:transition-none ${
                isVisible ? 'w-2/3' : 'w-0'
              }`}
            />
          </div>
        </div>

        {/* Main Heading */}
        <h4 className="mt-3 mb-3 text-[11px] font-extrabold text-[#191D1B] uppercase tracking-tight text-center leading-tight">
          HOW WOULD YOU PRIMARILY TRAIN?
        </h4>

        {/* Equipment Option Rows */}
        <div className="space-y-2">
          {EQUIPMENT_ITEMS.map((item) => {
            const Icon = item.icon;
            const isSelected = selectedEquipment === item.label;
            return (
              <button
                key={item.label}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectEquipment(item.label);
                }}
                className={`w-full px-2.5 py-2.5 rounded-xl border flex items-center justify-between gap-2 transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-[#43B52B] bg-[#43B52B]/12 text-[#191D1B] shadow-[0_0_0_1px_rgba(67,181,43,0.18)]'
                    : 'border-[#E8EAE7] bg-white text-[#191D1B] hover:border-[#43B52B]/40'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-[#43B52B] text-white'
                        : 'bg-[#F5F6F7] text-[#737373]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <div className="min-w-0 text-left">
                    <div className="text-[10px] font-bold leading-tight truncate">
                      {item.label}
                    </div>
                    <div className="text-[8px] text-[#737373] leading-tight truncate mt-0.5">
                      {item.desc}
                    </div>
                  </div>
                </div>

                <span
                  className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-[#43B52B] text-white'
                      : 'border border-[#D5D7D4] bg-white'
                  }`}
                >
                  {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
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
