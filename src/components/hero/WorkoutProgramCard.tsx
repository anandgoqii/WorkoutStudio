import React from 'react';

export interface HeroProgramCardProps {
  id: string;
  title: string;
  duration: string;
  difficulty: string;
  image: string;
  onStart: (id: string) => void;
  onViewDetails?: (id: string) => void;
  onChangeGoal?: () => void;
}

export const WorkoutProgramCard: React.FC<HeroProgramCardProps> = ({
  id,
  title,
  duration,
  difficulty,
  image,
  onStart,
  onViewDetails,
  onChangeGoal,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-[#E7E8E9] overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {/* Program Photo */}
      <div className="relative h-28 w-full bg-[#191D1B] overflow-hidden">
        <img
          src={image}
          alt={title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

        <div className="absolute bottom-2.5 left-3 right-3 text-white">
          <h4 className="text-[11px] font-black tracking-tight uppercase leading-tight line-clamp-1 drop-shadow-sm">
            {title}
          </h4>
          <div className="text-[9px] font-bold text-slate-300 mt-0.5 tracking-wider uppercase">
            {duration} · {difficulty}
          </div>
        </div>
      </div>

      {/* Program Card Body */}
      <div className="p-3 space-y-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onStart(id);
          }}
          className="w-full py-2 bg-[#43B52B] hover:bg-[#2F951E] active:scale-[0.98] text-white text-[10px] font-black uppercase tracking-wider rounded-xl shadow-sm transition-all flex items-center justify-center gap-1 cursor-pointer"
        >
          <span>START THE PROGRAM</span>
          <span>→</span>
        </button>

        <div className="flex items-center justify-between text-[8px] font-bold text-[#858585] pt-0.5 px-0.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails?.(id);
            }}
            className="hover:text-[#191D1B] tracking-wider uppercase transition-colors cursor-pointer"
          >
            VIEW DETAILS
          </button>
          <span>·</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onChangeGoal?.();
            }}
            className="hover:text-[#43B52B] tracking-wider uppercase transition-colors cursor-pointer"
          >
            CHANGE GOAL
          </button>
        </div>
      </div>
    </div>
  );
};
