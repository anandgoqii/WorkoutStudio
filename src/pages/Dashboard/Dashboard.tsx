import React, { useState } from 'react';
import { useWorkout } from '../../context/WorkoutContext';
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Play,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  Layers,
  Flame,
  Dumbbell,
  AlertCircle,
} from 'lucide-react';
import { WorkoutSession } from '../../types';

export const Dashboard: React.FC = () => {
  const {
    activeProgram,
    startWorkout,
    selectedDate,
    nextDate,
    prevDate,
    resetToToday,
    setSelectedDate,
    setIsOnboardingOpen,
    setCurrentView,
    history,
  } = useWorkout();

  const [calendarPickerOpen, setCalendarPickerOpen] = useState(false);

  // Format date display
  const isToday =
    selectedDate.toDateString() === new Date().toDateString();

  const dateOptions: Intl.DateTimeFormatOptions = {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  };
  const formattedDate = selectedDate.toLocaleDateString('en-US', dateOptions);

  // Days scroller around current selected date
  const getDaysArray = () => {
    const days = [];
    for (let i = -3; i <= 3; i++) {
      const d = new Date(selectedDate);
      d.setDate(d.getDate() + i);
      days.push(d);
    }
    return days;
  };

  const daysList = getDaysArray();

  if (!activeProgram) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-[#43B52B]/10 text-[#43B52B] flex items-center justify-center mx-auto">
          <Layers className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-[#191D1B] uppercase">NO ACTIVE PROTOCOL FOUND</h2>
        <p className="text-sm text-[#858585] max-w-md mx-auto">
          Generate an intelligent workout program with AI or select one from our structured catalog.
        </p>
        <button
          onClick={() => setIsOnboardingOpen(true)}
          className="px-6 py-3 bg-[#43B52B] text-white text-xs font-bold rounded-xl"
        >
          GENERATE WORKOUT NOW
        </button>
      </div>
    );
  }

  // Find next upcoming uncompleted session
  const nextSession =
    activeProgram.sessions.find((s) => !s.completed) || activeProgram.sessions[0];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 space-y-6">
      {/* 1. Date Navigation Section */}
      <div className="bg-white rounded-2xl border border-[#E7E8E9] p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={prevDate}
              className="p-1.5 rounded-lg hover:bg-[#F5F6F7] text-[#858585] hover:text-[#202124] transition-colors cursor-pointer"
              aria-label="Previous Day"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-[#191D1B]">{formattedDate}</span>
              {isToday && (
                <span className="px-2 py-0.5 rounded-md bg-[#43B52B]/10 text-[#2F951E] text-[10px] font-bold uppercase tracking-wider">
                  Today
                </span>
              )}
            </div>
            <button
              onClick={nextDate}
              className="p-1.5 rounded-lg hover:bg-[#F5F6F7] text-[#858585] hover:text-[#202124] transition-colors cursor-pointer"
              aria-label="Next Day"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {!isToday && (
              <button
                onClick={resetToToday}
                className="text-xs font-semibold text-[#43B52B] hover:underline cursor-pointer"
              >
                Jump to Today
              </button>
            )}
            <button
              onClick={() => setCalendarPickerOpen(!calendarPickerOpen)}
              className="p-2 rounded-xl bg-[#F5F6F7] hover:bg-[#E7E8E9] text-[#202124] transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-medium"
            >
              <CalendarIcon className="w-4 h-4 text-[#43B52B]" />
              <span className="hidden sm:inline">Calendar</span>
            </button>
          </div>
        </div>

        {/* Horizontal Mini Day Selector */}
        <div className="flex items-center justify-between gap-1 overflow-x-auto pt-1">
          {daysList.map((d, idx) => {
            const isSelected = d.toDateString() === selectedDate.toDateString();
            const isDToday = d.toDateString() === new Date().toDateString();
            const dayNum = d.getDate();
            const dayName = d.toLocaleDateString('en-US', { weekday: 'narrow' });

            return (
              <button
                key={idx}
                onClick={() => setSelectedDate(d)}
                className={`flex-1 min-w-[42px] py-2 px-1 rounded-xl flex flex-col items-center transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#191D1B] text-white shadow-sm font-bold'
                    : 'bg-[#F5F6F7] text-[#858585] hover:bg-[#E7E8E9] hover:text-[#202124]'
                }`}
              >
                <span className={`text-[10px] uppercase ${isSelected ? 'text-[#43B52B]' : ''}`}>
                  {dayName}
                </span>
                <span className="text-sm font-black mt-0.5 tabular-nums">{dayNum}</span>
                {isDToday && !isSelected && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#43B52B] mt-1" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Active Protocol Card */}
      <div className="rounded-3xl bg-white border border-[#E7E8E9] overflow-hidden shadow-sm">
        <div className="p-6 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-4">
            <div className="flex items-center gap-2 text-[11px] font-bold text-[#43B52B] uppercase tracking-wider">
              <span>ACTIVE PROTOCOL</span>
              <span>·</span>
              <span className="text-[#858585]">{activeProgram.difficulty}</span>
              <span>·</span>
              <span className="text-[#858585]">{activeProgram.durationWeeks} Weeks</span>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#191D1B] uppercase tracking-tight leading-snug">
                {activeProgram.title}
              </h2>
              <p className="text-xs text-[#858585] mt-1.5 line-clamp-2 leading-relaxed">
                {activeProgram.description}
              </p>
            </div>

            {/* Completion Progress Bar */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#191D1B]">Protocol Progress</span>
                <span className="font-bold text-[#43B52B] tabular-nums">
                  {activeProgram.completionPercentage}% Completed
                </span>
              </div>
              <div className="w-full bg-[#F5F6F7] rounded-full h-2 overflow-hidden">
                <div
                  className="bg-[#43B52B] h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.max(activeProgram.completionPercentage, 5)}%` }}
                />
              </div>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col justify-center sm:items-end space-y-3">
            <button
              onClick={() => startWorkout(nextSession, activeProgram)}
              className="w-full sm:w-auto px-6 py-3.5 bg-[#43B52B] hover:bg-[#2F951E] text-white font-bold text-xs rounded-xl shadow-lg shadow-[#43B52B]/25 flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95 uppercase tracking-wide"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>START SESSION 0{nextSession.sessionNumber}</span>
            </button>

            <button
              onClick={() => setCurrentView('plans')}
              className="w-full sm:w-auto text-xs font-semibold text-[#858585] hover:text-[#202124] transition-colors text-center cursor-pointer"
            >
              Manage or Switch Program →
            </button>
          </div>
        </div>
      </div>

      {/* 3. Protocol Timeline */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-black text-[#191D1B] uppercase tracking-tight">
              PROTOCOL TIMELINE
            </h3>
            <p className="text-xs text-[#858585]">
              {activeProgram.sessions.length} scheduled guided sessions in this training block.
            </p>
          </div>

          <button
            onClick={() => setIsOnboardingOpen(true)}
            className="text-xs font-bold text-[#43B52B] hover:text-[#2F951E] flex items-center gap-1 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Generate New Plan</span>
          </button>
        </div>

        <div className="space-y-3">
          {activeProgram.sessions.map((session, idx) => {
            const isCompleted = session.completed;
            const isUpNext = !isCompleted && session.id === nextSession.id;

            return (
              <div
                key={session.id}
                className={`p-4 sm:p-5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isUpNext
                    ? 'bg-white border-2 border-[#43B52B] shadow-md shadow-[#43B52B]/10'
                    : isCompleted
                    ? 'bg-[#F5F6F7]/70 border-[#E7E8E9]'
                    : 'bg-white border-[#E7E8E9] hover:border-slate-300'
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Number Badge */}
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center font-black text-sm shrink-0 ${
                      isCompleted
                        ? 'bg-[#43B52B]/10 text-[#43B52B]'
                        : isUpNext
                        ? 'bg-[#43B52B] text-white shadow-sm'
                        : 'bg-[#F5F6F7] text-[#858585]'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-5 h-5 text-[#43B52B]" />
                    ) : (
                      `0${session.sessionNumber}`
                    )}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-[#191D1B]">{session.title}</h4>
                      {isUpNext && (
                        <span className="px-2 py-0.5 rounded-full bg-[#43B52B]/10 text-[#2F951E] text-[10px] font-bold uppercase">
                          Up Next
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#858585]">
                      <span className="flex items-center gap-1 font-semibold">
                        <Clock className="w-3.5 h-3.5 text-[#43B52B]" /> {session.durationMinutes} MIN
                      </span>
                      <span>·</span>
                      <span className="uppercase font-bold text-[11px] text-[#202124]">
                        {session.category}
                      </span>
                      <span>·</span>
                      <span>{session.exercises.length} Exercises</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  {isCompleted ? (
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-[#43B52B]">Completed ✓</span>
                      <button
                        onClick={() => startWorkout(session, activeProgram)}
                        className="px-3 py-1.5 text-[11px] font-bold text-[#858585] hover:text-[#202124] bg-white rounded-lg border border-[#E7E8E9] cursor-pointer"
                      >
                        Re-run
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => startWorkout(session, activeProgram)}
                      className={`px-5 py-2 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all cursor-pointer ${
                        isUpNext
                          ? 'bg-[#43B52B] hover:bg-[#2F951E] text-white shadow-sm'
                          : 'bg-[#F5F6F7] hover:bg-[#E7E8E9] text-[#202124]'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>START WORKOUT</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
