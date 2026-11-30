import React from 'react';
import { Calendar, ChartNoAxesColumnIncreasing } from 'lucide-react';

interface ProgramMetadataProps {
  duration: string;
  difficulty: string;
}

export const ProgramMetadata: React.FC<ProgramMetadataProps> = ({
  duration,
  difficulty,
}) => {
  return (
    <div className="flex items-center gap-4 pt-3 border-t border-white/15 text-xs font-medium text-white/90 tabular-nums">
      <div className="inline-flex items-center gap-1.5">
        <Calendar className="w-3.5 h-3.5 text-white/80 shrink-0" aria-hidden="true" />
        <span>{duration}</span>
      </div>

      <div className="inline-flex items-center gap-1.5">
        <ChartNoAxesColumnIncreasing
          className="w-3.5 h-3.5 text-white/80 shrink-0"
          aria-hidden="true"
        />
        <span>{difficulty}</span>
      </div>
    </div>
  );
};
