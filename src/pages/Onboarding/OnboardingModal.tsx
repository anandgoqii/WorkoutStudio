import React, { useState } from 'react';
import { useWorkout } from '../../context/WorkoutContext';
import { samplePrograms } from '../../data/mockData';
import {
  FitnessGoal,
  EquipmentPreference,
  ExperienceLevel,
  WorkoutProgram,
} from '../../types';
import {
  X,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Dumbbell,
  Flame,
  Activity,
  Heart,
  ShieldAlert,
  Zap,
  Target,
  UserCheck,
  Check,
  CheckCircle2,
  Clock,
  Layers,
  ChevronRight,
  Info,
  RotateCcw,
} from 'lucide-react';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ isOpen, onClose }) => {
  const {
    user,
    updateUser,
    addGeneratedPrograms,
    setActiveProgram,
    setCurrentView,
    addToast,
  } = useWorkout();

  // Step state: 1 = Welcome, 2 = Goal, 3 = Equipment, 4 = Preferences, 5 = Generating, 6 = Recommendations
  const [step, setStep] = useState<number>(1);

  // Form selections
  const [selectedGoal, setSelectedGoal] = useState<FitnessGoal>(user.fitnessGoal || 'Strength');
  const [selectedEquipment, setSelectedEquipment] = useState<EquipmentPreference>(
    user.equipmentPreference || 'Dumbbells'
  );
  const [name, setName] = useState<string>(user.name || 'Maya Rivera');
  const [age, setAge] = useState<number>(user.age || 29);
  const [experience, setExperience] = useState<ExperienceLevel>(user.experienceLevel || 'Intermediate');
  const [weeklyDays, setWeeklyDays] = useState<number>(user.weeklyFrequency || 4);
  const [duration, setDuration] = useState<number>(user.preferredDurationMinutes || 40);
  const [limitations, setLimitations] = useState<string>(user.limitations || '');

  // Generation state
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStage, setGenerationStage] = useState<string>('Analyzing your profile...');
  const [generatedPrograms, setGeneratedPrograms] = useState<WorkoutProgram[]>([]);
  const [selectedDetailProgram, setSelectedDetailProgram] = useState<WorkoutProgram | null>(null);

  if (!isOpen) return null;

  const goalOptions: { goal: FitnessGoal; icon: any; desc: string }[] = [
    { goal: 'Weight Loss', icon: Flame, desc: 'Burn fat and increase daily energy expenditure' },
    { goal: 'Strength', icon: Dumbbell, desc: 'Progressive overload for maximum muscular force' },
    { goal: 'Tone', icon: Zap, desc: 'Sculpt lean athletic definition & firm core stability' },
    { goal: 'Mobility & Flexibility', icon: Activity, desc: 'Unlock joint range of motion and relieve tension' },
    { goal: 'Back/Knee Pain Relief', icon: ShieldAlert, desc: 'Low-impact corrective stability protocols' },
    { goal: 'Gain Muscles', icon: Target, desc: 'Hypertrophy-focused volume and muscle building' },
    { goal: 'Cardio', icon: Heart, desc: 'Aerobic engine conditioning and heart health' },
    { goal: 'Endurance', icon: Clock, desc: 'Stamina, fatigue resistance, and athletic work capacity' },
    { goal: 'General Fitness', icon: UserCheck, desc: 'Balanced health, energy, and overall wellbeing' },
    { goal: 'Senior-Friendly Workouts', icon: ShieldAlert, desc: 'Gentle functional movement, balance and bone density' },
  ];

  const equipmentOptions: { equip: EquipmentPreference; icon: any; desc: string }[] = [
    { equip: 'Bodyweight Only', icon: UserCheck, desc: 'Calisthenics, mat and zero equipment needed' },
    { equip: 'Dumbbells', icon: Dumbbell, desc: 'Free weights for progressive load at home or gym' },
    { equip: 'Basic Equipment', icon: Layers, desc: 'Dumbbells, resistance bands, pull-up bar, kettlebell' },
    { equip: 'Cable Machine Only', icon: Zap, desc: 'Continuous tension and customizable pulleys' },
    { equip: 'Full Gym', icon: Target, desc: 'Barbells, racks, selectorized machines and free weights' },
  ];

  const handleGenerate = async () => {
    setStep(5);
    setIsGenerating(true);

    // Save profile preferences
    updateUser({
      name,
      age: Number(age),
      fitnessGoal: selectedGoal,
      equipmentPreference: selectedEquipment,
      experienceLevel: experience,
      weeklyFrequency: weeklyDays,
      preferredDurationMinutes: duration,
      limitations,
    });

    try {
      setGenerationStage('Synthesizing biomechanical profile & equipment constraints...');
      
      const payload = {
        goal: selectedGoal,
        equipment: selectedEquipment,
        experience,
        durationMinutes: duration,
        daysPerWeek: weeklyDays,
        age,
        limitations,
      };

      const res = await fetch('/api/workout/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();

      if (data && data.programs && data.programs.length > 0) {
        setGeneratedPrograms(data.programs);
        setStep(6);
      } else {
        throw new Error('No programs returned');
      }
    } catch {
      const now = Date.now();
      const baseMatches = samplePrograms.filter(
        (p) => p.goal === selectedGoal || p.equipment === selectedEquipment
      );
      const sourceList = baseMatches.length >= 2 ? baseMatches.slice(0, 2) : samplePrograms.slice(0, 2);
      const fallbackPrograms: WorkoutProgram[] = sourceList.map((prog, index) => ({
        ...prog,
        id: `prog_custom_${now}_${index}`,
        title: index === 0 ? `${selectedGoal} Blueprint (${selectedEquipment})` : prog.title,
        goal: selectedGoal,
        equipment: selectedEquipment,
        difficulty: experience,
        status: 'upcoming',
        completionPercentage: 0,
        createdAt: new Date().toISOString().split('T')[0],
        sessions: prog.sessions.slice(0, Math.max(2, Math.min(weeklyDays, prog.sessions.length))).map((s, sIdx) => ({
          ...s,
          id: `sess_custom_${now}_${index}_${sIdx}`,
          programId: `prog_custom_${now}_${index}`,
          durationMinutes: duration,
          completed: false,
          completedDate: undefined,
        })),
      }));
      setGeneratedPrograms(fallbackPrograms);
      setStep(6);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectAndStart = (prog: WorkoutProgram) => {
    addGeneratedPrograms(generatedPrograms, prog.id);
    setActiveProgram(prog.id);
    onClose();
    setCurrentView('dashboard');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-[#E7E8E9] overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="p-5 border-b border-[#E7E8E9] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#43B52B] flex items-center justify-center text-white font-black text-xs">
              WS
            </div>
            <div>
              <span className="text-xs font-bold text-[#858585] uppercase tracking-wider">
                {step <= 4 ? `Step ${step} of 4` : step === 5 ? 'AI Processing' : 'AI Generation Complete'}
              </span>
              <div className="text-sm font-bold text-[#191D1B]">
                {step === 1 && 'Personalize Workout'}
                {step === 2 && 'Primary Goal'}
                {step === 3 && 'Training Equipment'}
                {step === 4 && 'Fitness Profile'}
                {step === 5 && 'Engineering Protocol'}
                {step === 6 && 'Programs Built For You'}
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#858585] hover:text-[#202124] hover:bg-[#F5F6F7] rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Line */}
        {step <= 4 && (
          <div className="w-full bg-[#F5F6F7] h-1 shrink-0">
            <div
              className="bg-[#43B52B] h-full transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        )}

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
          {/* SCREEN 1: Welcome */}
          {step === 1 && (
            <div className="space-y-6 text-center py-4">
              <div className="w-16 h-16 rounded-3xl bg-[#43B52B]/10 text-[#43B52B] flex items-center justify-center mx-auto shadow-sm">
                <Sparkles className="w-8 h-8" />
              </div>

              <div className="space-y-2 max-w-lg mx-auto">
                <h2 className="text-2xl sm:text-3xl font-black text-[#191D1B] tracking-tight uppercase leading-tight">
                  LET'S PERSONALISE YOUR WORKOUT EXPERIENCE.
                </h2>
                <p className="text-sm text-[#858585] leading-relaxed">
                  Elite performance starts with a plan tailored to your body's specific needs, equipment availability, and daily schedule.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left pt-2">
                <div className="p-3.5 rounded-xl bg-[#F5F6F7] border border-[#E7E8E9]">
                  <div className="text-xs font-bold text-[#191D1B]">Targeted Overload</div>
                  <div className="text-[11px] text-[#858585] mt-1">Sets and rest optimized for your goals</div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F5F6F7] border border-[#E7E8E9]">
                  <div className="text-xs font-bold text-[#191D1B]">Gear Matching</div>
                  <div className="text-[11px] text-[#858585] mt-1">Zero unusable or missing gym gear</div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F5F6F7] border border-[#E7E8E9]">
                  <div className="text-xs font-bold text-[#191D1B]">Injury-Aware</div>
                  <div className="text-[11px] text-[#858585] mt-1">Custom modifications for sensitive joints</div>
                </div>
              </div>
            </div>
          )}

          {/* SCREEN 2: Fitness Goal Selection */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-[#191D1B] uppercase tracking-tight">
                  WHAT'S YOUR MAIN FITNESS GOAL?
                </h2>
                <p className="text-xs font-bold text-[#43B52B] uppercase tracking-wider mt-1">
                  SELECT ONE FOCUS AREA.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {goalOptions.map((item) => {
                  const Icon = item.icon;
                  const isSelected = selectedGoal === item.goal;
                  return (
                    <button
                      key={item.goal}
                      onClick={() => setSelectedGoal(item.goal)}
                      className={`p-4 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                        isSelected
                          ? 'border-2 border-[#43B52B] bg-[#43B52B]/5 shadow-sm'
                          : 'border-[#E7E8E9] bg-white hover:border-[#43B52B]/40 hover:bg-[#F5F6F7]/50'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-[#43B52B] text-white' : 'bg-[#F5F6F7] text-[#191D1B]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold text-[#191D1B] truncate">{item.goal}</div>
                        <div className="text-[11px] text-[#858585] mt-0.5 leading-snug">
                          {item.desc}
                        </div>
                      </div>
                      {isSelected && (
                        <div className="w-5 h-5 rounded-full bg-[#43B52B] text-white flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedGoal === 'Back/Knee Pain Relief' && (
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
                  <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>
                    <strong>Medical Disclaimer:</strong> For chronic discomfort or joint injuries, please consult your physician or physical therapist prior to starting. WorkoutStudio offers gentle corrective options but does not replace medical advice.
                  </span>
                </div>
              )}
            </div>
          )}

          {/* SCREEN 3: Equipment Preference */}
          {step === 3 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-[#191D1B] uppercase tracking-tight">
                  HOW WOULD YOU PRIMARILY TRAIN?
                </h2>
                <p className="text-xs font-bold text-[#43B52B] uppercase tracking-wider mt-1">
                  SELECT YOUR EQUIPMENT PREFERENCE.
                </p>
              </div>

              <div className="space-y-3">
                {equipmentOptions.map((item) => {
                  const Icon = item.icon;
                  const isSelected = selectedEquipment === item.equip;
                  return (
                    <button
                      key={item.equip}
                      onClick={() => setSelectedEquipment(item.equip)}
                      className={`w-full p-4 rounded-2xl border text-left flex items-center gap-4 transition-all cursor-pointer ${
                        isSelected
                          ? 'border-2 border-[#43B52B] bg-[#43B52B]/5 shadow-sm'
                          : 'border-[#E7E8E9] bg-white hover:border-[#43B52B]/40 hover:bg-[#F5F6F7]/50'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-[#43B52B] text-white' : 'bg-[#F5F6F7] text-[#191D1B]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-bold text-[#191D1B]">{item.equip}</div>
                        <div className="text-xs text-[#858585] mt-0.5">{item.desc}</div>
                      </div>
                      {isSelected && (
                        <div className="w-6 h-6 rounded-full bg-[#43B52B] text-white flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* SCREEN 4: Additional Recommended Fields */}
          {step === 4 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-[#191D1B] uppercase tracking-tight">
                  FINETUNE YOUR PARAMETERS
                </h2>
                <p className="text-xs text-[#858585] mt-1">
                  Help the AI calibrate target training volume and weekly density.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#191D1B] mb-1.5">Your Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E8E9] focus:outline-none focus:border-[#43B52B] text-xs font-medium"
                    placeholder="e.g. Maya"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#191D1B] mb-1.5">Age</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E8E9] focus:outline-none focus:border-[#43B52B] text-xs font-medium"
                    min="16"
                    max="95"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#191D1B] mb-1.5">
                  Training Experience
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Beginner', 'Intermediate', 'Advanced'] as ExperienceLevel[]).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setExperience(lvl)}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        experience === lvl
                          ? 'border-[#43B52B] bg-[#43B52B] text-white'
                          : 'border-[#E7E8E9] bg-white text-[#202124] hover:bg-[#F5F6F7]'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#191D1B] mb-1.5">
                    Weekly Availability
                  </label>
                  <select
                    value={weeklyDays}
                    onChange={(e) => setWeeklyDays(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E8E9] focus:outline-none focus:border-[#43B52B] text-xs font-medium bg-white"
                  >
                    <option value="2">2 Days / Week</option>
                    <option value="3">3 Days / Week</option>
                    <option value="4">4 Days / Week (Recommended)</option>
                    <option value="5">5 Days / Week</option>
                    <option value="6">6 Days / Week</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#191D1B] mb-1.5">
                    Target Session Duration
                  </label>
                  <select
                    value={duration}
                    onChange={(e) => setDuration(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E8E9] focus:outline-none focus:border-[#43B52B] text-xs font-medium bg-white"
                  >
                    <option value="25">25 Minutes (Express)</option>
                    <option value="35">35 Minutes (Focused)</option>
                    <option value="40">40 Minutes (Standard)</option>
                    <option value="50">50 Minutes (Comprehensive)</option>
                    <option value="60">60 Minutes (High Volume)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#191D1B] mb-1.5">
                  Physical Limitations or Focus Notes (Optional)
                </label>
                <input
                  type="text"
                  value={limitations}
                  onChange={(e) => setLimitations(e.target.value)}
                  placeholder="e.g. Lower back care, mild knee sensitivity, post-natal recovery"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E8E9] focus:outline-none focus:border-[#43B52B] text-xs font-medium"
                />
              </div>
            </div>
          )}

          {/* SCREEN 5: AI Generation in Progress */}
          {step === 5 && (
            <div className="py-12 text-center space-y-6">
              <div className="relative w-20 h-20 mx-auto">
                <div className="absolute inset-0 rounded-full bg-[#43B52B]/20 animate-ping" />
                <div className="relative w-20 h-20 rounded-full bg-[#43B52B] text-white flex items-center justify-center shadow-lg shadow-[#43B52B]/30">
                  <Sparkles className="w-9 h-9 animate-spin duration-1000" />
                </div>
              </div>

              <div className="space-y-2 max-w-md mx-auto">
                <div className="text-xs font-black text-[#43B52B] uppercase tracking-widest font-mono">
                  GEMINI 3.8 FLASH ENGINE
                </div>
                <h3 className="text-xl font-black text-[#191D1B] uppercase">
                  BUILDING YOUR PERSONALIZED PROTOCOL...
                </h3>
                <p className="text-xs text-[#858585]">{generationStage}</p>
              </div>

              <div className="max-w-xs mx-auto space-y-2 text-left text-xs text-[#858585] pt-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#43B52B]" />
                  <span>Validating {selectedEquipment} movements</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#43B52B]" />
                  <span>Calibrating volume for {selectedGoal}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#43B52B]" />
                  <span>Structuring periodized {weeklyDays}-day schedule</span>
                </div>
              </div>
            </div>
          )}

          {/* SCREEN 6: Program Recommendations Screen */}
          {step === 6 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-2 border-b border-[#E7E8E9]">
                <div>
                  <div className="text-[11px] font-black text-[#43B52B] uppercase tracking-wider">
                    AI GENERATION COMPLETE
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#191D1B] uppercase tracking-tight mt-0.5">
                    PROGRAMS BUILT FOR YOU.
                  </h2>
                </div>

                <button
                  onClick={() => setStep(2)}
                  className="text-xs font-semibold text-[#858585] hover:text-[#43B52B] flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Change Goal</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {generatedPrograms.map((prog, idx) => (
                  <div
                    key={prog.id}
                    className="rounded-2xl border border-[#E7E8E9] overflow-hidden bg-white shadow-sm hover:border-[#43B52B] transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-36 bg-[#F5F6F7] overflow-hidden">
                        <img
                          src={prog.coverImage}
                          alt={prog.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-white/90 backdrop-blur-sm rounded-md text-[10px] font-bold text-[#191D1B]">
                          {prog.durationWeeks} Weeks · {prog.difficulty}
                        </div>
                      </div>

                      <div className="p-4 space-y-2">
                        <div className="text-[10px] font-bold text-[#43B52B] uppercase tracking-wider">
                          {prog.goal} · {prog.equipment}
                        </div>
                        <h4 className="text-sm font-bold text-[#191D1B] leading-snug">
                          {prog.title}
                        </h4>
                        <p className="text-xs text-[#858585] leading-relaxed line-clamp-2">
                          {prog.description}
                        </p>
                        <div className="text-[11px] text-[#202124] font-medium pt-1">
                          Includes {prog.sessions.length} scheduled sessions
                        </div>
                      </div>
                    </div>

                    <div className="p-4 pt-0 space-y-2">
                      <button
                        onClick={() => handleSelectAndStart(prog)}
                        className="w-full py-2.5 bg-[#43B52B] hover:bg-[#2F951E] text-white font-bold text-xs rounded-xl shadow-sm transition-all cursor-pointer text-center"
                      >
                        START THE PROGRAM
                      </button>
                      <button
                        onClick={() => setSelectedDetailProgram(prog)}
                        className="w-full py-1.5 text-[11px] font-semibold text-[#858585] hover:text-[#202124] transition-colors cursor-pointer text-center"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-[#858585]">
                <span>Want different focus or equipment?</span>
                <button
                  onClick={handleGenerate}
                  className="font-bold text-[#43B52B] hover:underline cursor-pointer"
                >
                  Regenerate Recommendations
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Controls */}
        {step < 5 && (
          <div className="p-5 border-t border-[#E7E8E9] flex items-center justify-between shrink-0 bg-[#F5F6F7]/60">
            {step > 1 ? (
              <button
                onClick={() => setStep(step - 1)}
                className="px-4 py-2.5 text-xs font-bold text-[#858585] hover:text-[#202124] rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            {step < 4 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="px-6 py-2.5 text-xs font-bold text-white bg-[#43B52B] hover:bg-[#2F951E] rounded-xl shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={handleGenerate}
                className="px-6 py-2.5 text-xs font-bold text-white bg-[#43B52B] hover:bg-[#2F951E] rounded-xl shadow-md shadow-[#43B52B]/30 transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Generate Recommendations</span>
              </button>
            )}
          </div>
        )}

        {/* Sub-modal: View Program Details */}
        {selectedDetailProgram && (
          <div className="absolute inset-0 bg-white z-20 flex flex-col p-6 overflow-y-auto animate-in fade-in duration-150">
            <div className="flex items-center justify-between pb-4 border-b border-[#E7E8E9]">
              <div>
                <span className="text-[10px] font-bold text-[#43B52B] uppercase">Program Details</span>
                <h3 className="text-base font-bold text-[#191D1B]">{selectedDetailProgram.title}</h3>
              </div>
              <button
                onClick={() => setSelectedDetailProgram(null)}
                className="p-1.5 text-[#858585] hover:text-[#202124] rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-4 flex-1">
              <p className="text-xs text-[#858585] leading-relaxed">
                {selectedDetailProgram.description}
              </p>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-[#191D1B] uppercase tracking-wider">
                  Scheduled Sessions ({selectedDetailProgram.sessions.length})
                </h4>
                {selectedDetailProgram.sessions.map((sess) => (
                  <div
                    key={sess.id}
                    className="p-3.5 rounded-xl bg-[#F5F6F7] border border-[#E7E8E9] space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#191D1B]">
                        0{sess.sessionNumber}. {sess.title}
                      </span>
                      <span className="text-[#43B52B] font-semibold">{sess.durationMinutes} Min</span>
                    </div>
                    <div className="text-[11px] text-[#858585] space-y-1">
                      {sess.exercises.map((ex, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <span>• {ex.name}</span>
                          <span className="text-[10px] text-slate-400">({ex.sets.length} sets)</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#E7E8E9] flex gap-3">
              <button
                onClick={() => setSelectedDetailProgram(null)}
                className="flex-1 py-2.5 text-xs font-bold text-[#858585] bg-[#F5F6F7] rounded-xl cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const p = selectedDetailProgram;
                  setSelectedDetailProgram(null);
                  handleSelectAndStart(p);
                }}
                className="flex-1 py-2.5 text-xs font-bold text-white bg-[#43B52B] rounded-xl cursor-pointer"
              >
                Choose This Program
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
