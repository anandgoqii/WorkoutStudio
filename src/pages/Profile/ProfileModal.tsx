import React, { useState } from 'react';
import { useWorkout } from '../../context/WorkoutContext';
import {
  X,
  User,
  Dumbbell,
  Target,
  Bell,
  RotateCcw,
  ShieldCheck,
  Check,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { FitnessGoal, EquipmentPreference, ExperienceLevel } from '../../types';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose }) => {
  const { user, updateUser, resetAllData, setCurrentView, setIsOnboardingOpen, history } =
    useWorkout();

  const [name, setName] = useState(user.name);
  const [age, setAge] = useState(user.age);
  const [goal, setGoal] = useState<FitnessGoal>(user.fitnessGoal);
  const [equipment, setEquipment] = useState<EquipmentPreference>(user.equipmentPreference);
  const [experience, setExperience] = useState<ExperienceLevel>(user.experienceLevel);
  const [notifications, setNotifications] = useState(user.notificationsEnabled);
  const [limitations, setLimitations] = useState(user.limitations);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({
      name,
      age: Number(age),
      fitnessGoal: goal,
      equipmentPreference: equipment,
      experienceLevel: experience,
      notificationsEnabled: notifications,
      limitations,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full border border-[#E7E8E9] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 border-b border-[#E7E8E9] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#43B52B] text-white flex items-center justify-center font-black text-xs">
              WS
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#191D1B]">Profile & Training Settings</h3>
              <p className="text-[11px] text-[#858585]">Configure personal preferences and equipment.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#858585] hover:text-[#202124] rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form */}
        <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* User Avatar & Identity Header */}
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#F5F6F7] border border-[#E7E8E9]">
            <img
              src={user.avatar}
              alt={user.name}
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-2xl object-cover ring-2 ring-[#43B52B]"
            />
            <div className="flex-1 min-w-0">
              <div className="text-base font-bold text-[#191D1B] truncate">{user.name}</div>
              <div className="text-xs text-[#858585]">{user.email}</div>
              <div className="text-[11px] text-[#43B52B] font-semibold mt-0.5">
                {history.length} completed sessions logged
              </div>
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#191D1B] mb-1.5">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E7E8E9] text-xs font-medium focus:outline-none focus:border-[#43B52B]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#191D1B] mb-1.5">Age</label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-[#E7E8E9] text-xs font-medium focus:outline-none focus:border-[#43B52B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#191D1B] mb-1.5">
              Primary Fitness Goal
            </label>
            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value as FitnessGoal)}
              className="w-full px-3 py-2 rounded-xl border border-[#E7E8E9] text-xs font-medium focus:outline-none focus:border-[#43B52B] bg-white"
            >
              <option value="Strength">Strength</option>
              <option value="Weight Loss">Weight Loss</option>
              <option value="Tone">Tone</option>
              <option value="Gain Muscles">Gain Muscles</option>
              <option value="Mobility & Flexibility">Mobility & Flexibility</option>
              <option value="Back/Knee Pain Relief">Back/Knee Pain Relief</option>
              <option value="Cardio">Cardio</option>
              <option value="Endurance">Endurance</option>
              <option value="General Fitness">General Fitness</option>
              <option value="Senior-Friendly Workouts">Senior-Friendly Workouts</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#191D1B] mb-1.5">
              Equipment Availability
            </label>
            <select
              value={equipment}
              onChange={(e) => setEquipment(e.target.value as EquipmentPreference)}
              className="w-full px-3 py-2 rounded-xl border border-[#E7E8E9] text-xs font-medium focus:outline-none focus:border-[#43B52B] bg-white"
            >
              <option value="Bodyweight Only">Bodyweight Only</option>
              <option value="Dumbbells">Dumbbells</option>
              <option value="Basic Equipment">Basic Equipment (Dumbbells + Bands + Kettlebell)</option>
              <option value="Cable Machine Only">Cable Machine Only</option>
              <option value="Full Gym">Full Gym</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#191D1B] mb-1.5">
              Physical Considerations
            </label>
            <input
              type="text"
              value={limitations}
              onChange={(e) => setLimitations(e.target.value)}
              placeholder="e.g. Lower back care, knee sensitivity"
              className="w-full px-3 py-2 rounded-xl border border-[#E7E8E9] text-xs font-medium focus:outline-none focus:border-[#43B52B]"
            />
          </div>

          {/* Workout Reminders Toggle */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F5F6F7] border border-[#E7E8E9]">
            <div className="flex items-center gap-2.5">
              <Bell className="w-4 h-4 text-[#43B52B]" />
              <div>
                <div className="text-xs font-bold text-[#191D1B]">Workout Reminders</div>
                <div className="text-[10px] text-[#858585]">
                  Daily training notifications and streak alerts
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setNotifications(!notifications)}
              className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                notifications ? 'bg-[#43B52B]' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${
                  notifications ? 'left-6' : 'left-1'
                }`}
              />
            </button>
          </div>

          {/* Quick Actions Strip */}
          <div className="pt-2 border-t border-[#E7E8E9] flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                setIsOnboardingOpen(true);
              }}
              className="w-full py-2.5 px-3 rounded-xl bg-[#F5F6F7] hover:bg-[#E7E8E9] text-xs font-bold text-[#191D1B] flex items-center justify-between cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#43B52B]" />
                <span>Re-generate Workout Protocol with AI</span>
              </span>
              <span className="text-[#858585]">→</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                setCurrentView('landing');
              }}
              className="w-full py-2.5 px-3 rounded-xl bg-[#F5F6F7] hover:bg-[#E7E8E9] text-xs font-bold text-[#191D1B] flex items-center justify-between cursor-pointer"
            >
              <span>View Marketing Website Landing Page</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#858585]" />
            </button>

            <button
              type="button"
              onClick={() => {
                resetAllData();
                onClose();
              }}
              className="w-full py-2 text-center text-xs text-rose-600 hover:text-rose-700 font-semibold cursor-pointer"
            >
              Reset All Demo History & Protocols
            </button>
          </div>

          {/* Footer Save Button */}
          <div className="pt-3">
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#43B52B] hover:bg-[#2F951E] text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              Save Profile Preferences
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
