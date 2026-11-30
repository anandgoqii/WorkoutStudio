import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';

interface WorkoutPlayerMockupProps {
  isVisible: boolean;
  onBack: () => void;
  onLaunchPlayer: () => void;
}

const INITIAL_SETS = [
  { id: 1, label: 'Set 1', reps: '12 Reps', completed: true },
  { id: 2, label: 'Set 2', reps: '12 Reps', completed: true },
  { id: 3, label: 'Set 3', reps: '12 Reps', completed: true },
];

const TOTAL_SECONDS = 44 * 60 + 41; // 44:41

function formatTimer(seconds: number): string {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const WorkoutPlayerMockup: React.FC<WorkoutPlayerMockupProps> = ({
  isVisible,
  onBack,
  onLaunchPlayer,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [remainingSeconds, setRemainingSeconds] = useState(TOTAL_SECONDS);
  const [elapsedBarSeconds, setElapsedBarSeconds] = useState(12 * 60 + 34); // 12:34 visual start
  const [sets, setSets] = useState(INITIAL_SETS);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.play().catch(() => {
        // Autoplay fallback handled silently if browser restricts playback
      });
    } else {
      video.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : TOTAL_SECONDS));
      setElapsedBarSeconds((prev) => (prev < TOTAL_SECONDS ? prev + 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const toggleSet = (id: number) => {
    setSets((prev) =>
      prev.map((s) => (s.id === id ? { ...s, completed: !s.completed } : s))
    );
  };

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const nextElapsed = Math.round(ratio * TOTAL_SECONDS);
    setElapsedBarSeconds(nextElapsed);
    setRemainingSeconds(Math.max(0, TOTAL_SECONDS - nextElapsed));
  };

  const completedCount = sets.filter((s) => s.completed).length;
  const completionPct = Math.round((completedCount / sets.length) * 100);
  const progressRatio = Math.min(100, Math.max(0, (elapsedBarSeconds / TOTAL_SECONDS) * 100));

  const ringRadius = 36;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = isVisible
    ? ringCircumference - (completionPct / 100) * ringCircumference
    : ringCircumference;

  return (
    <div
      className={`relative w-full transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      {/* Tablet / App Frame */}
      <div className="rounded-[24px] bg-[#141816] border border-[#191D1B]/15 shadow-[0_32px_64px_-16px_rgba(25,29,27,0.24)] overflow-hidden">
        {/* Top Dark App Bar */}
        <div className="bg-[#161B18] px-4 sm:px-5 pt-3.5 pb-3 border-b border-white/10 space-y-2.5">
          {/* Brand Logo Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg
                className="w-7 h-5 shrink-0"
                viewBox="0 0 36 22"
                fill="none"
                aria-hidden="true"
              >
                <rect x="1" y="7" width="3" height="8" rx="1" fill="#43B52B" />
                <rect x="5" y="5" width="3" height="12" rx="1" fill="#43B52B" />
                <rect x="28" y="5" width="3" height="12" rx="1" fill="#43B52B" />
                <rect x="32" y="7" width="3" height="8" rx="1" fill="#43B52B" />
                <path
                  d="M9 5L13.5 17L18 8.5L22.5 17L27 5"
                  stroke="#FFFFFF"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-sm font-extrabold tracking-tight text-white">
                Workout<span className="text-[#43B52B]">Studio</span>
              </span>
            </div>
          </div>

          {/* Sub-Header Controls Row */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onBack}
                aria-label="Open training dashboard"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <span className="text-[11px] sm:text-xs font-extrabold tracking-wider text-white uppercase">
                ACTIVE WORKOUT
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className={`px-3 py-1 rounded-full text-[10px] font-extrabold tracking-wider uppercase inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                isPlaying
                  ? 'bg-[#43B52B] hover:bg-[#2F951E] text-white'
                  : 'bg-white/15 hover:bg-white/25 text-white'
              }`}
            >
              {isPlaying ? (
                <Play className="w-2.5 h-2.5 fill-white" aria-hidden="true" />
              ) : (
                <Pause className="w-2.5 h-2.5 fill-white" aria-hidden="true" />
              )}
              <span>{isPlaying ? 'LIVE SESSION' : 'PAUSED'}</span>
            </button>
          </div>
        </div>

        {/* Guided Video Workout Stage */}
        <div className="relative aspect-[16/10] bg-[#111413] overflow-hidden">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            poster="/assets/videos/hero_poster_new.jpg"
            className="w-full h-full object-cover object-center"
          >
            <source src="/assets/videos/hero_video_1920x1080.mp4" type="video/mp4" />
            <source
              src="https://cskb8bjylqfsorzu.public.blob.vercel-storage.com/Video/Woman_performing_dumbbell_row_b734927c.mp4"
              type="video/mp4"
            />
          </video>

          {/* Contrast Gradient Scrims */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0D100E] via-[#0D100E]/20 to-black/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#0D100E]/80 via-[#0D100E]/30 to-transparent"
          />

          {/* Overlay Content */}
          <div className="absolute inset-0 p-4 sm:p-5 flex flex-col justify-end">
            <div className="flex items-end justify-between gap-4 mb-3.5">
              {/* Exercise Name & Current Set */}
              <div className="text-left">
                <h3 className="text-base sm:text-xl font-extrabold text-white leading-tight tracking-tight drop-shadow-sm">
                  Single Arm
                  <br />
                  Dumbbell Row
                </h3>
                <div className="text-xs font-bold text-[#43B52B] mt-1 tabular-nums">
                  Set {Math.max(1, completedCount)} of {sets.length}
                </div>
              </div>

              {/* Session Timer & Pause/Play Control */}
              <div className="flex flex-col items-center text-center shrink-0">
                <div className="text-2xl sm:text-[34px] font-extrabold text-white leading-none tracking-tight tabular-nums">
                  {formatTimer(remainingSeconds)}
                </div>
                <div className="text-[9px] sm:text-[10px] font-bold tracking-[0.14em] text-white/80 uppercase mt-1">
                  SESSION TIMER
                </div>
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? 'Pause workout preview' : 'Play workout preview'}
                  className="mt-2.5 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/55 hover:bg-[#43B52B] border-2 border-[#43B52B] text-white flex items-center justify-center transition-colors duration-200 cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-white" />
                  ) : (
                    <Play className="w-4 h-4 fill-white ml-0.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Video Scrubber & Controls */}
            <div className="flex items-center gap-3 text-[11px] font-semibold text-white/90 tabular-nums">
              <span className="shrink-0">{formatTimer(elapsedBarSeconds)}</span>

              <div
                role="slider"
                tabIndex={0}
                aria-label="Workout session progress"
                aria-valuemin={0}
                aria-valuemax={TOTAL_SECONDS}
                aria-valuenow={elapsedBarSeconds}
                onClick={handleScrub}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') {
                    setElapsedBarSeconds((prev) => Math.min(TOTAL_SECONDS, prev + 30));
                  } else if (e.key === 'ArrowLeft') {
                    setElapsedBarSeconds((prev) => Math.max(0, prev - 30));
                  }
                }}
                className="relative flex-1 h-1.5 rounded-full bg-white/25 cursor-pointer group"
              >
                <div
                  style={{ width: `${progressRatio}%` }}
                  className="h-full rounded-full bg-[#43B52B] transition-all duration-200"
                />
                <span
                  style={{ left: `${progressRatio}%` }}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-white shadow-md ring-2 ring-[#43B52B]/40"
                />
              </div>

              <span className="shrink-0">{formatTimer(TOTAL_SECONDS)}</span>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute workout video' : 'Mute workout video'}
                className="text-white/85 hover:text-white transition-colors cursor-pointer shrink-0"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={onLaunchPlayer}
                aria-label="Open fullscreen interactive workout player"
                className="text-white/85 hover:text-[#43B52B] transition-colors cursor-pointer shrink-0"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom White Panel: Program Completion & Reflection */}
        <div className="bg-white p-4 sm:p-5 text-left">
          <div className="text-[11px] sm:text-xs font-extrabold tracking-wider text-[#191D1B] uppercase mb-3">
            PROGRAM COMPLETION &amp; REFLECTION
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[1.35fr_0.9fr] gap-4 items-center">
            {/* Interactive Set Checklist */}
            <div className="space-y-2">
              {sets.map((setRow) => (
                <button
                  key={setRow.id}
                  type="button"
                  onClick={() => toggleSet(setRow.id)}
                  aria-pressed={setRow.completed}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl border text-xs transition-colors duration-200 cursor-pointer ${
                    setRow.completed
                      ? 'bg-[#F7F8F6] border-[#E7E8E9] hover:border-[#43B52B]/40'
                      : 'bg-white border-[#E7E8E9] hover:bg-[#F7F8F6]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        setRow.completed
                          ? 'bg-[#43B52B] text-white'
                          : 'bg-[#E7E8E9] text-transparent'
                      }`}
                    >
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span className="text-[#191D1B]">
                      <strong className="font-bold">{setRow.label}:</strong>{' '}
                      <span className="text-[#737373] font-medium tabular-nums">
                        {setRow.reps}
                      </span>
                    </span>
                  </div>

                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center transition-colors ${
                      setRow.completed
                        ? 'bg-[#43B52B] text-white'
                        : 'border border-[#D5D8D5] text-transparent'
                    }`}
                  >
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                </button>
              ))}
            </div>

            {/* Workout Progress Circular Ring */}
            <div className="flex flex-col items-center justify-center sm:border-l sm:border-[#E7E8E9] sm:pl-4 pt-2 sm:pt-0">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-bold text-[#191D1B]">
                  Workout progress
                </span>
                <span className="px-2 py-0.5 rounded-md bg-[#43B52B] text-white text-[10px] font-bold tabular-nums">
                  {completedCount} sets
                </span>
              </div>

              <div className="relative w-24 h-24 flex items-center justify-center">
                <svg className="w-24 h-24 -rotate-90" viewBox="0 0 88 88" aria-hidden="true">
                  <circle
                    cx="44"
                    cy="44"
                    r={ringRadius}
                    fill="none"
                    stroke="#E7E8E9"
                    strokeWidth="7"
                  />
                  <circle
                    cx="44"
                    cy="44"
                    r={ringRadius}
                    fill="none"
                    stroke="#43B52B"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                    className="transition-all duration-500 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-base font-extrabold text-[#191D1B] leading-none tabular-nums">
                    {completionPct}%
                  </span>
                  <span className="text-[10px] font-medium text-[#737373] mt-0.5">
                    Completed
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
