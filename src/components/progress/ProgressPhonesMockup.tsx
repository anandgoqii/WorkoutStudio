import React, { useState } from 'react';
import {
  Check,
  Clock,
  Dumbbell,
  Flame,
  Home,
  Layers,
  Menu,
  Mountain,
  Target,
  TrendingUp,
  Trophy,
  User,
} from 'lucide-react';
import { AppView } from '../../types';

interface ProgressPhonesMockupProps {
  isVisible: boolean;
  onNavigateView: (view: AppView) => void;
  onOpenProfile: () => void;
}

type TimeframeKey = 'Week' | 'Month' | 'Year';
type TrendKey = 'Strength' | 'Endurance' | 'Consistency';

const TIMEFRAME_DATA: Record<
  TimeframeKey,
  {
    progressPct: number;
    workouts: string;
    totalTime: string;
    calories: string;
    bars: { label: string; heightPct: number }[];
    streak: string;
    streakNote: string;
    nextGoal: string;
    remainingNote: string;
    goalPct: number;
  }
> = {
  Week: {
    progressPct: 78,
    workouts: '12',
    totalTime: '420 min',
    calories: '2,860',
    bars: [
      { label: 'Mon', heightPct: 24 },
      { label: 'Tue', heightPct: 68 },
      { label: 'Wed', heightPct: 72 },
      { label: 'Thu', heightPct: 86 },
      { label: 'Fri', heightPct: 60 },
      { label: 'Sat', heightPct: 78 },
      { label: 'Sun', heightPct: 100 },
    ],
    streak: '6 Days',
    streakNote: 'Keep it going!',
    nextGoal: '20 Workouts',
    remainingNote: '4 to go',
    goalPct: 80,
  },
  Month: {
    progressPct: 84,
    workouts: '46',
    totalTime: '1,740 min',
    calories: '11,420',
    bars: [
      { label: 'W1', heightPct: 58 },
      { label: 'W2', heightPct: 74 },
      { label: 'W3', heightPct: 82 },
      { label: 'W4', heightPct: 96 },
      { label: 'W5', heightPct: 78 },
      { label: 'W6', heightPct: 88 },
      { label: 'Now', heightPct: 100 },
    ],
    streak: '14 Days',
    streakNote: 'Personal best!',
    nextGoal: '50 Workouts',
    remainingNote: '4 to go',
    goalPct: 92,
  },
  Year: {
    progressPct: 92,
    workouts: '184',
    totalTime: '7,120 min',
    calories: '46,800',
    bars: [
      { label: 'Q1', heightPct: 48 },
      { label: 'Q2', heightPct: 64 },
      { label: 'Q3', heightPct: 72 },
      { label: 'Q4', heightPct: 80 },
      { label: 'Oct', heightPct: 86 },
      { label: 'Nov', heightPct: 94 },
      { label: 'Dec', heightPct: 100 },
    ],
    streak: '28 Days',
    streakNote: 'Unstoppable!',
    nextGoal: '200 Workouts',
    remainingNote: '16 to go',
    goalPct: 92,
  },
};

const TREND_SERIES: Record<
  TrendKey,
  { points: { x: number; y: number }[] }
> = {
  Strength: {
    points: [
      { x: 12, y: 78 },
      { x: 46, y: 66 },
      { x: 80, y: 54 },
      { x: 114, y: 60 },
      { x: 148, y: 40 },
      { x: 182, y: 36 },
      { x: 212, y: 16 },
    ],
  },
  Endurance: {
    points: [
      { x: 12, y: 82 },
      { x: 46, y: 72 },
      { x: 80, y: 66 },
      { x: 114, y: 48 },
      { x: 148, y: 44 },
      { x: 182, y: 28 },
      { x: 212, y: 20 },
    ],
  },
  Consistency: {
    points: [
      { x: 12, y: 64 },
      { x: 46, y: 58 },
      { x: 80, y: 46 },
      { x: 114, y: 44 },
      { x: 148, y: 30 },
      { x: 182, y: 24 },
      { x: 212, y: 14 },
    ],
  },
};

const MILESTONES = [
  {
    id: 'm1',
    label: 'Completed 10 Workouts',
    icon: Trophy,
    color: 'text-amber-500 bg-amber-500/10',
  },
  {
    id: 'm2',
    label: '1-Week Streak',
    icon: Mountain,
    color: 'text-[#2F951E] bg-[#43B52B]/12',
  },
  {
    id: 'm3',
    label: 'Program Milestone',
    icon: Target,
    color: 'text-rose-500 bg-rose-500/10',
  },
];

export const ProgressPhonesMockup: React.FC<ProgressPhonesMockupProps> = ({
  isVisible,
  onNavigateView,
  onOpenProfile,
}) => {
  const [timeframe, setTimeframe] = useState<TimeframeKey>('Week');
  const [activeTrend, setActiveTrend] = useState<TrendKey>('Strength');

  const data = TIMEFRAME_DATA[timeframe];
  const trendPoints = TREND_SERIES[activeTrend].points;

  const polylinePath = trendPoints
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'}${p.x} ${p.y}`)
    .join(' ');
  const areaPath = `${polylinePath} L${trendPoints[trendPoints.length - 1].x} 96 L${trendPoints[0].x} 96 Z`;

  const ringRadius = 35;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = isVisible
    ? ringCircumference - (data.progressPct / 100) * ringCircumference
    : ringCircumference;

  return (
    <div
      className={`relative flex flex-col sm:flex-row items-center justify-center lg:justify-end transition-all duration-700 delay-150 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="relative flex flex-col sm:flex-row items-center justify-center max-w-full w-full sm:w-auto">
        {/* PRIMARY FRONT PHONE: Your Progress */}
        <div className="relative z-20 w-full max-w-[300px] sm:w-[292px] lg:w-[274px] xl:w-[312px] shrink-0 select-none">
          <div className="rounded-[2.6rem] bg-[#191D1B] p-[9px] shadow-[0_34px_68px_-16px_rgba(25,29,27,0.28),0_0_0_1px_rgba(25,29,27,0.08)]">
            <div className="rounded-[2.05rem] bg-white overflow-hidden flex flex-col h-[535px] sm:h-[560px] border border-black/5">
              {/* Dynamic Island */}
              <div className="shrink-0 pt-2.5 pb-1 flex justify-center bg-white">
                <div className="w-[74px] h-[16px] rounded-full bg-[#191D1B]" aria-hidden="true" />
              </div>

              {/* App Header */}
              <div className="shrink-0 px-4 py-1.5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onNavigateView('dashboard')}
                  aria-label="Open training dashboard"
                  className="text-[#191D1B] hover:text-[#43B52B] transition-colors cursor-pointer"
                >
                  <Menu className="w-4 h-4" />
                </button>
                <span className="text-[12px] font-extrabold tracking-tight text-[#191D1B]">
                  Workout<span className="text-[#43B52B]">Studio</span>
                </span>
                <button
                  type="button"
                  onClick={onOpenProfile}
                  aria-label="Open athlete profile"
                  className="text-[#191D1B] hover:text-[#43B52B] transition-colors cursor-pointer"
                >
                  <User className="w-4 h-4" />
                </button>
              </div>

              {/* Main Body */}
              <div className="flex-1 min-h-0 px-3.5 pt-1 pb-2 flex flex-col justify-between overflow-hidden">
                <div>
                  <h4 className="text-[14px] font-extrabold text-[#191D1B] tracking-tight">
                    Your Progress
                  </h4>

                  {/* Timeframe Segmented Selector */}
                  <div className="mt-2 grid grid-cols-3 p-0.5 rounded-full bg-[#F2F4F2] border border-[#E7E8E9]">
                    {(['Week', 'Month', 'Year'] as TimeframeKey[]).map((key) => {
                      const active = timeframe === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setTimeframe(key)}
                          className={`py-1 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
                            active
                              ? 'bg-[#43B52B] text-white shadow-sm'
                              : 'text-[#737373] hover:text-[#191D1B]'
                          }`}
                        >
                          {key}
                        </button>
                      );
                    })}
                  </div>

                  {/* Ring + 3 KPI Tiles */}
                  <div className="mt-2.5 grid grid-cols-[1fr_1.08fr] gap-2.5 items-center">
                    {/* Ring */}
                    <div className="flex items-center justify-center">
                      <div className="relative w-[96px] h-[96px] flex items-center justify-center">
                        <svg className="w-full h-full -rotate-90" viewBox="0 0 88 88" aria-hidden="true">
                          <circle
                            cx="44"
                            cy="44"
                            r={ringRadius}
                            fill="none"
                            stroke="#E8EAE7"
                            strokeWidth="7.5"
                          />
                          <circle
                            cx="44"
                            cy="44"
                            r={ringRadius}
                            fill="none"
                            stroke="#43B52B"
                            strokeWidth="7.5"
                            strokeLinecap="round"
                            strokeDasharray={ringCircumference}
                            strokeDashoffset={ringOffset}
                            className="transition-all duration-500 ease-out"
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                          <span className="text-[17px] font-extrabold text-[#191D1B] leading-none tabular-nums">
                            {data.progressPct}%
                          </span>
                          <span className="text-[8.5px] font-semibold text-[#43B52B] leading-tight mt-0.5">
                            Program
                            <br />
                            Progress
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* 3 Stacked Metrics */}
                    <div className="space-y-1.5">
                      <div className="px-2.5 py-1.5 rounded-xl bg-[#F7F8F6] border border-[#E7E8E9] flex items-center gap-2">
                        <Dumbbell className="w-3.5 h-3.5 text-[#43B52B] shrink-0" />
                        <div className="min-w-0 leading-tight">
                          <div className="text-[11px] font-extrabold text-[#191D1B] tabular-nums">
                            {data.workouts}
                          </div>
                          <div className="text-[9px] text-[#737373]">Workouts</div>
                        </div>
                      </div>

                      <div className="px-2.5 py-1.5 rounded-xl bg-[#F7F8F6] border border-[#E7E8E9] flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-[#43B52B] shrink-0" />
                        <div className="min-w-0 leading-tight">
                          <div className="text-[11px] font-extrabold text-[#191D1B] tabular-nums">
                            {data.totalTime}
                          </div>
                          <div className="text-[9px] text-[#737373]">Total Time</div>
                        </div>
                      </div>

                      <div className="px-2.5 py-1.5 rounded-xl bg-[#F7F8F6] border border-[#E7E8E9] flex items-center gap-2">
                        <Flame className="w-3.5 h-3.5 text-[#43B52B] shrink-0" />
                        <div className="min-w-0 leading-tight">
                          <div className="text-[11px] font-extrabold text-[#191D1B] tabular-nums">
                            {data.calories}
                          </div>
                          <div className="text-[9px] text-[#737373]">Calories</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Weekly Activity Bar Chart */}
                <div className="mt-2">
                  <div className="text-[11px] font-extrabold text-[#191D1B] mb-1.5">
                    Weekly Activity
                  </div>
                  <div className="rounded-xl bg-[#F7F8F6] border border-[#E7E8E9] px-2.5 pt-3 pb-2">
                    <div className="h-[58px] flex items-end justify-between gap-1.5 border-b border-[#E7E8E9] pb-1">
                      {data.bars.map((bar) => (
                        <div
                          key={bar.label}
                          className="flex-1 h-full flex items-end justify-center"
                        >
                          <div
                            style={{
                              height: isVisible ? `${bar.heightPct}%` : '8%',
                            }}
                            className="w-full max-w-[16px] rounded-t-[4px] bg-gradient-to-t from-[#2F951E] via-[#43B52B] to-[#9BE44D] transition-all duration-500 ease-out"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      {data.bars.map((bar) => (
                        <span
                          key={bar.label}
                          className="flex-1 text-center text-[8px] font-medium text-[#737373]"
                        >
                          {bar.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Streak & Next Goal Cards */}
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl bg-[#F7F8F6] border border-[#E7E8E9]">
                    <div className="flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5 text-[#43B52B] shrink-0" />
                      <span className="text-[9.5px] font-semibold text-[#737373]">Streak</span>
                    </div>
                    <div className="text-[12px] font-extrabold text-[#191D1B] mt-1 tabular-nums">
                      {data.streak}
                    </div>
                    <div className="text-[8.5px] text-[#737373] mt-0.5">{data.streakNote}</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-[#F7F8F6] border border-[#E7E8E9]">
                    <div className="flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5 text-[#43B52B] shrink-0" />
                      <span className="text-[9.5px] font-semibold text-[#737373]">Next Goal</span>
                    </div>
                    <div className="text-[11px] font-extrabold text-[#191D1B] mt-1 tabular-nums leading-tight">
                      {data.nextGoal}
                    </div>
                    <div className="text-[8.5px] text-[#737373] mt-0.5 tabular-nums">
                      {data.remainingNote}
                    </div>
                    <div className="mt-1.5 h-1.5 w-full rounded-full bg-[#E7E8E9] overflow-hidden">
                      <div
                        style={{ width: `${data.goalPct}%` }}
                        className="h-full rounded-full bg-[#43B52B] transition-all duration-500"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom App Nav Bar */}
              <div className="shrink-0 border-t border-[#E7E8E9] bg-white px-2.5 py-2 grid grid-cols-5 gap-1">
                {[
                  { label: 'Home', icon: Home, view: 'landing' as AppView, active: false },
                  { label: 'Programs', icon: Layers, view: 'plans' as AppView, active: false },
                  { label: 'Workouts', icon: Dumbbell, view: 'dashboard' as AppView, active: false },
                  { label: 'Progress', icon: TrendingUp, view: 'stats' as AppView, active: true },
                  { label: 'You', icon: User, view: 'stats' as AppView, active: false },
                ].map((tab) => {
                  const TabIcon = tab.icon;
                  return (
                    <button
                      key={tab.label}
                      type="button"
                      onClick={() =>
                        tab.label === 'You' ? onOpenProfile() : onNavigateView(tab.view)
                      }
                      className={`flex flex-col items-center justify-center gap-0.5 text-[8.5px] font-bold transition-colors cursor-pointer ${
                        tab.active ? 'text-[#43B52B]' : 'text-[#737373] hover:text-[#191D1B]'
                      }`}
                    >
                      <TabIcon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* SECONDARY BACK PHONE: Progress Trends & Milestones (sm+ Desktop/Tablet) */}
        <div className="hidden sm:block relative z-10 -ml-10 lg:-ml-12 w-[240px] lg:w-[228px] xl:w-[272px] shrink-0 select-none mt-10">
          <div className="rounded-[2.4rem] bg-[#191D1B] p-[8px] shadow-[0_28px_56px_-16px_rgba(25,29,27,0.22)]">
            <div className="rounded-[1.9rem] bg-white overflow-hidden flex flex-col h-[475px] sm:h-[495px] border border-black/5 pl-7 pr-4 py-5 justify-between">
              {/* Top Section: Progress Trends */}
              <div>
                <h4 className="text-[14px] font-extrabold text-[#191D1B] tracking-tight">
                  Progress Trends
                </h4>

                {/* Interactive Metric Tabs */}
                <div className="mt-2.5 flex items-center gap-1.5">
                  {(['Strength', 'Endurance', 'Consistency'] as TrendKey[]).map((key) => {
                    const active = activeTrend === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setActiveTrend(key)}
                        className={`px-2.5 py-1 rounded-full text-[9.5px] font-bold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#43B52B] text-white shadow-sm'
                            : 'bg-[#F2F4F2] text-[#737373] hover:text-[#191D1B]'
                        }`}
                      >
                        {key}
                      </button>
                    );
                  })}
                </div>

                {/* SVG Line + Gradient Area Chart */}
                <div className="mt-4 rounded-xl bg-[#FAFBFA] border border-[#E7E8E9] p-2">
                  <svg viewBox="0 0 224 104" className="w-full h-[112px] overflow-visible" aria-hidden="true">
                    <defs>
                      <linearGradient id="progressTrendArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#43B52B" stopOpacity="0.34" />
                        <stop offset="100%" stopColor="#43B52B" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>

                    {/* Faint Grid */}
                    {[20, 46, 72, 96].map((y) => (
                      <line
                        key={y}
                        x1="8"
                        y1={y}
                        x2="216"
                        y2={y}
                        stroke="#E7E8E9"
                        strokeWidth="1"
                      />
                    ))}

                    <path d={areaPath} fill="url(#progressTrendArea)" />
                    <path
                      d={polylinePath}
                      fill="none"
                      stroke="#43B52B"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {trendPoints.map((pt, i) => (
                      <circle
                        key={i}
                        cx={pt.x}
                        cy={pt.y}
                        r="3.2"
                        fill="#FFFFFF"
                        stroke="#43B52B"
                        strokeWidth="2"
                      />
                    ))}
                  </svg>
                </div>
              </div>

              {/* Bottom Section: Milestones */}
              <div className="mt-4">
                <div className="flex items-center justify-between mb-2.5">
                  <h5 className="text-[12px] font-extrabold text-[#191D1B]">
                    Milestones
                  </h5>
                  <button
                    type="button"
                    onClick={() => onNavigateView('stats')}
                    className="text-[9.5px] font-bold text-[#43B52B] hover:text-[#2F951E] cursor-pointer"
                  >
                    View All
                  </button>
                </div>

                <div className="space-y-2">
                  {MILESTONES.map((milestone) => {
                    const MIcon = milestone.icon;
                    return (
                      <div
                        key={milestone.id}
                        className="px-2.5 py-2 rounded-xl bg-[#F7F8F6] border border-[#E7E8E9] flex items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <div
                            className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${milestone.color}`}
                          >
                            <MIcon className="w-3.5 h-3.5" aria-hidden="true" />
                          </div>
                          <span className="text-[10px] font-bold text-[#191D1B] truncate">
                            {milestone.label}
                          </span>
                        </div>
                        <span className="w-4 h-4 rounded-full bg-[#43B52B] text-white flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE COMPANION CARD: Progress Trends & Milestones (< sm) */}
        <div className="sm:hidden mt-5 w-full max-w-[320px] rounded-[24px] bg-white border border-[#E7E8E9] shadow-[0_18px_40px_-14px_rgba(25,29,27,0.14)] p-4">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-sm font-extrabold text-[#191D1B] tracking-tight">
              Progress Trends
            </h4>
            <button
              type="button"
              onClick={() => onNavigateView('stats')}
              className="text-[11px] font-bold text-[#43B52B] hover:text-[#2F951E] cursor-pointer"
            >
              View All
            </button>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            {(['Strength', 'Endurance', 'Consistency'] as TrendKey[]).map((key) => {
              const active = activeTrend === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveTrend(key)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#43B52B] text-white shadow-sm'
                      : 'bg-[#F2F4F2] text-[#737373] hover:text-[#191D1B]'
                  }`}
                >
                  {key}
                </button>
              );
            })}
          </div>

          <div className="mt-3 rounded-xl bg-[#FAFBFA] border border-[#E7E8E9] p-2">
            <svg viewBox="0 0 224 104" className="w-full h-[96px] overflow-visible" aria-hidden="true">
              {[20, 46, 72, 96].map((y) => (
                <line
                  key={y}
                  x1="8"
                  y1={y}
                  x2="216"
                  y2={y}
                  stroke="#E7E8E9"
                  strokeWidth="1"
                />
              ))}
              <path d={areaPath} fill="url(#progressTrendArea)" />
              <path
                d={polylinePath}
                fill="none"
                stroke="#43B52B"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {trendPoints.map((pt, i) => (
                <circle
                  key={i}
                  cx={pt.x}
                  cy={pt.y}
                  r="3.2"
                  fill="#FFFFFF"
                  stroke="#43B52B"
                  strokeWidth="2"
                />
              ))}
            </svg>
          </div>

          <div className="mt-3 space-y-1.5">
            {MILESTONES.map((milestone) => {
              const MIcon = milestone.icon;
              return (
                <div
                  key={milestone.id}
                  className="px-2.5 py-2 rounded-xl bg-[#F7F8F6] border border-[#E7E8E9] flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div
                      className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${milestone.color}`}
                    >
                      <MIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                    <span className="text-[11px] font-bold text-[#191D1B] truncate">
                      {milestone.label}
                    </span>
                  </div>
                  <span className="w-4 h-4 rounded-full bg-[#43B52B] text-white flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
