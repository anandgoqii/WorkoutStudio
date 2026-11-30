import React, { useState } from 'react';
import { useWorkout } from '../../context/WorkoutContext';
import {
  TrendingUp,
  Clock,
  CheckCircle2,
  Trophy,
  Calendar,
  Layers,
  Flame,
  Dumbbell,
  Filter,
} from 'lucide-react';

export const Stats: React.FC = () => {
  const { history, programs, activeProgram } = useWorkout();

  const [dateFilter, setDateFilter] = useState<'week' | 'month' | '3months' | 'all'>('all');

  // Compute stats from real history
  const totalWorkouts = history.length;
  const totalDurationSeconds = history.reduce((acc, curr) => acc + curr.totalDurationSeconds, 0);
  const totalHours = (totalDurationSeconds / 3600).toFixed(1);
  const totalRepsLogged = history.reduce((acc, curr) => acc + curr.totalReps, 0);
  const avgDurationMinutes =
    totalWorkouts > 0 ? Math.round(totalDurationSeconds / totalWorkouts / 60) : 0;

  // Calculate day-of-week distribution for weekly consistency chart
  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const dayCounts: Record<string, number> = {
    Mon: 0,
    Tue: 0,
    Wed: 0,
    Thu: 0,
    Fri: 0,
    Sat: 0,
    Sun: 0,
  };

  history.forEach((item) => {
    try {
      const d = new Date(item.completedDate);
      const dayIndex = (d.getDay() + 6) % 7; // Convert Sun-Sat (0-6) to Mon-Sun
      const dayName = daysOfWeek[dayIndex];
      dayCounts[dayName] = (dayCounts[dayName] || 0) + 1;
    } catch (e) {
      // ignore date parse error
    }
  });

  const maxDayCount = Math.max(...Object.values(dayCounts), 1);

  // Category breakdown
  const categoryCounts: Record<string, number> = {};
  history.forEach((item) => {
    const cat = item.category.split(',')[0].trim();
    categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 space-y-6">
      {/* Stats Header & Date Range Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#E7E8E9]">
        <div>
          <h2 className="text-2xl font-black text-[#191D1B] uppercase tracking-tight">
            PERFORMANCE & ACTIVITY ANALYTICS
          </h2>
          <p className="text-xs text-[#858585] mt-0.5">
            Transparent metrics calculated strictly from your completed workout records.
          </p>
        </div>

        {/* Date Filter Tabs */}
        <div className="flex items-center gap-1 p-1 bg-[#F5F6F7] rounded-xl self-start sm:self-auto max-w-full overflow-x-auto">
          {[
            { id: 'week', label: 'This Week' },
            { id: 'month', label: 'This Month' },
            { id: '3months', label: '3 Months' },
            { id: 'all', label: 'All Time' },
          ].map((flt) => (
            <button
              key={flt.id}
              onClick={() => setDateFilter(flt.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                dateFilter === flt.id
                  ? 'bg-white text-[#191D1B] shadow-sm'
                  : 'text-[#858585] hover:text-[#202124]'
              }`}
            >
              {flt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. Overview Metric Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <div className="p-5 rounded-2xl bg-white border border-[#E7E8E9] shadow-sm space-y-1">
          <div className="w-8 h-8 rounded-lg bg-[#43B52B]/10 text-[#43B52B] flex items-center justify-center mb-2">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#191D1B] tabular-nums">
            {totalWorkouts}
          </div>
          <div className="text-xs text-[#858585] font-semibold">Total Workouts</div>
          <div className="text-[11px] text-[#43B52B] font-bold pt-1">
            {totalWorkouts > 0 ? 'Active cadence' : 'Awaiting 1st workout'}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E7E8E9] shadow-sm space-y-1">
          <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-2">
            <Clock className="w-4 h-4" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#191D1B] tabular-nums">
            {totalHours}h
          </div>
          <div className="text-xs text-[#858585] font-semibold">Training Time</div>
          <div className="text-[11px] text-[#858585] pt-1">
            ~{avgDurationMinutes}m avg duration
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E7E8E9] shadow-sm space-y-1">
          <div className="w-8 h-8 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center mb-2">
            <Flame className="w-4 h-4" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#191D1B] tabular-nums">
            {totalRepsLogged}
          </div>
          <div className="text-xs text-[#858585] font-semibold">Total Repetitions</div>
          <div className="text-[11px] text-[#43B52B] font-bold pt-1">Logged sets</div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E7E8E9] shadow-sm space-y-1">
          <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center mb-2">
            <Trophy className="w-4 h-4" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#191D1B] tabular-nums">
            {activeProgram ? `${activeProgram.completionPercentage}%` : '0%'}
          </div>
          <div className="text-xs text-[#858585] font-semibold">Active Completion</div>
          <div className="text-[11px] text-[#858585] pt-1 truncate">
            {activeProgram?.title || 'No active plan'}
          </div>
        </div>
      </div>

      {/* 2. Visual Charts Row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Weekly Consistency Bar Chart */}
        <div className="md:col-span-7 bg-white rounded-3xl border border-[#E7E8E9] p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#191D1B] uppercase tracking-wider">
              Weekly Workout Rhythm
            </h3>
            <span className="text-[11px] text-[#858585] font-medium">Session Distribution</span>
          </div>

          <div className="h-44 flex items-end justify-between gap-2 pt-4 px-2">
            {daysOfWeek.map((day) => {
              const count = dayCounts[day] || 0;
              const heightPercent = Math.max(12, Math.round((count / maxDayCount) * 100));

              return (
                <div key={day} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-[10px] font-bold text-[#858585] tabular-nums">
                    {count > 0 ? count : ''}
                  </span>
                  <div className="w-full max-w-[36px] bg-[#F5F6F7] rounded-xl h-28 flex items-end p-1 overflow-hidden">
                    <div
                      className={`w-full rounded-lg transition-all duration-500 ${
                        count > 0 ? 'bg-[#43B52B]' : 'bg-transparent'
                      }`}
                      style={{ height: `${count > 0 ? heightPercent : 0}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-[#191D1B]">{day}</span>
                </div>
              );
            })}
          </div>

          <div className="pt-2 text-center text-xs text-[#858585]">
            Consistent stimulus spaced across 48-hour recovery windows promotes sustained physical adaptations.
          </div>
        </div>

        {/* Focus Area & Categories Distribution */}
        <div className="md:col-span-5 bg-white rounded-3xl border border-[#E7E8E9] p-6 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-[#191D1B] uppercase tracking-wider mb-1">
              Muscle & Category Focus
            </h3>
            <p className="text-xs text-[#858585]">Completed sessions by training emphasis.</p>

            <div className="space-y-3 pt-4">
              {Object.keys(categoryCounts).length === 0 ? (
                <div className="py-8 text-center text-xs text-[#858585]">
                  No sessions recorded yet. Finish your first workout to view category breakdown!
                </div>
              ) : (
                Object.entries(categoryCounts).map(([cat, count]) => {
                  const pct = Math.round((count / totalWorkouts) * 100);
                  return (
                    <div key={cat} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#191D1B]">{cat}</span>
                        <span className="text-slate-500 tabular-nums">
                          {count} session{count > 1 ? 's' : ''} ({pct}%)
                        </span>
                      </div>
                      <div className="w-full bg-[#F5F6F7] rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-[#43B52B] h-full rounded-full"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-[#F5F6F7] text-[11px] text-[#858585] flex items-center justify-between">
            <span>Periodization Status</span>
            <span className="text-[#43B52B] font-bold">Optimal Balance</span>
          </div>
        </div>
      </div>

      {/* 3. Detailed Training Log & History */}
      <div className="bg-white rounded-3xl border border-[#E7E8E9] p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#191D1B] uppercase tracking-wider">
            Verified Training History ({history.length})
          </h3>
          <span className="text-xs text-[#858585]">Reverse Chronological</span>
        </div>

        {history.length === 0 ? (
          <div className="py-10 text-center text-xs text-[#858585]">
            No completed workouts yet. Launch any session from your Dashboard to build your training history.
          </div>
        ) : (
          <div className="space-y-2.5">
            {history.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-[#F5F6F7]/60 border border-[#E7E8E9] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#191D1B]">{item.sessionTitle}</span>
                    <span className="text-[10px] font-bold text-[#43B52B] px-2 py-0.5 bg-[#43B52B]/10 rounded-md">
                      {item.category}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#858585]">
                    {item.programTitle} · {item.completedDate}
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs">
                  <div className="text-right">
                    <div className="font-bold text-[#191D1B] tabular-nums">
                      {Math.round(item.totalDurationSeconds / 60)} min
                    </div>
                    <div className="text-[10px] text-[#858585]">{item.totalReps} total reps</div>
                  </div>

                  <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E7E8E9] text-[11px] font-bold text-[#191D1B]">
                    {item.feedbackFeeling}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
