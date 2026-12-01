import React, { useState } from 'react';
import { BadgeCheck, CalendarCheck, CheckCircle2, X } from 'lucide-react';
import { useWorkout } from '../../context/WorkoutContext';

interface ConnectTrainerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const COACHING_FOCUSES = [
  '1-on-1 Form & Technique Review',
  'Custom Weekly Strength Split',
  'Fat Loss & HIIT Conditioning',
  'Mobility & Joint Longevity',
];

export const ConnectTrainerModal: React.FC<ConnectTrainerModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { user, addToast } = useWorkout();
  const [name, setName] = useState(user.name || '');
  const [focus, setFocus] = useState(COACHING_FOCUSES[0]);
  const [schedule, setSchedule] = useState('Morning (6:00 AM – 10:00 AM)');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    addToast(
      'success',
      'Trainer Request Sent',
      'Coach Arjun has received your personalised coaching request.'
    );
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setNotes('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-md rounded-3xl bg-white border border-[#E7E8E9] shadow-2xl overflow-hidden">
        <div className="p-5 border-b border-[#E7E8E9] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/assets/images/coach_arjun_avatar_1796128944872.jpg"
              alt="Coach Arjun"
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover object-top ring-2 ring-[#43B52B]/25"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-sm font-extrabold text-[#191D1B]">Coach Arjun</h3>
                <BadgeCheck className="w-4 h-4 text-[#43B52B]" aria-hidden="true" />
              </div>
              <p className="text-[11px] font-medium text-[#5F6368]">
                Strength · HIIT · Mobility
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close trainer modal"
            className="p-2 rounded-xl text-[#5F6368] hover:text-[#191D1B] hover:bg-[#F5F6F7] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-7 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#43B52B]/12 text-[#43B52B] flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h4 className="text-lg font-extrabold text-[#191D1B]">
                Request Confirmed
              </h4>
              <p className="text-xs sm:text-sm text-[#5F6368] leading-relaxed">
                Coach Arjun will review your <span className="font-semibold text-[#191D1B]">{focus}</span> goals and follow up with your tailored weekly check-in schedule.
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="w-full py-3 rounded-full bg-[#43B52B] hover:bg-[#2F951E] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#191D1B] mb-1.5">
                Your Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E8E9] text-xs font-medium text-[#191D1B] focus:outline-none focus:border-[#43B52B]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#191D1B] mb-1.5">
                Coaching Focus
              </label>
              <select
                value={focus}
                onChange={(e) => setFocus(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E8E9] bg-white text-xs font-medium text-[#191D1B] focus:outline-none focus:border-[#43B52B]"
              >
                {COACHING_FOCUSES.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#191D1B] mb-1.5">
                Preferred Check-In Window
              </label>
              <select
                value={schedule}
                onChange={(e) => setSchedule(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E8E9] bg-white text-xs font-medium text-[#191D1B] focus:outline-none focus:border-[#43B52B]"
              >
                <option value="Morning (6:00 AM – 10:00 AM)">Morning (6:00 AM – 10:00 AM)</option>
                <option value="Midday (12:00 PM – 3:00 PM)">Midday (12:00 PM – 3:00 PM)</option>
                <option value="Evening (5:00 PM – 9:00 PM)">Evening (5:00 PM – 9:00 PM)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#191D1B] mb-1.5">
                Training Notes (Optional)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share any target milestones, equipment, or injury notes..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E8E9] text-xs font-medium text-[#191D1B] focus:outline-none focus:border-[#43B52B] resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#43B52B] hover:bg-[#2F951E] text-white text-xs sm:text-sm font-bold shadow-md shadow-[#43B52B]/25 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" aria-hidden="true" />
              <span>Request 1-to-1 Coaching</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
