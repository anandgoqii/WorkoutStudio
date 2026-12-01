import React from 'react';
import { WorkoutStudioHero } from '../../components/hero/WorkoutStudioHero';
import { ProblemSection } from '../../components/problem/ProblemSection';
import { SolutionSection } from '../../components/solution/SolutionSection';
import { HowItWorksSection } from '../../components/howItWorks/HowItWorksSection';
import { ExploreProgramsSection } from '../../components/programs/ExploreProgramsSection';
import { WorkoutExperienceSection } from '../../components/experience/WorkoutExperienceSection';
import { TrackProgressSection } from '../../components/progress/TrackProgressSection';
import { P2PSharingSection } from '../../components/p2p/P2PSharingSection';
import { HowP2PWorksSection } from '../../components/p2p/HowP2PWorksSection';
import { CoachesTrainersSection } from '../../components/coaches/CoachesTrainersSection';
import { RealResultsSection } from '../../components/results/RealResultsSection';
import { FitnessJourneyCTA } from '../../components/cta/FitnessJourneyCTA';
import { SiteFooter } from '../../components/common/SiteFooter';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* 1. Cinematic Video Hero Section */}
      <WorkoutStudioHero />

      {/* 2. Section 2: The Fitness Problem (Why Most Workout Plans Fail.) */}
      <ProblemSection />

      {/* 3. Section 3: Introducing WorkoutStudio – The Solution */}
      <SolutionSection />

      {/* 4. How It Works Interactive Walkthrough */}
      <HowItWorksSection />

      {/* 5. Explore Workout Programs */}
      <ExploreProgramsSection />

      {/* 6. The Workout Experience (Every Workout. Clearly Guided.) */}
      <WorkoutExperienceSection />

      {/* 7. Track Your Progress (Visualise Consistency, Completed Workouts and Improvements.) */}
      <TrackProgressSection />

      {/* 8. Player-to-Player (P2P) Workout Sharing */}
      <P2PSharingSection />

      {/* 9. How P2P Works 4-Step Workflow */}
      <HowP2PWorksSection />

      {/* 10. Coaches & Trainers (TRAINER-LED FITNESS) */}
      <CoachesTrainersSection />

      {/* 11. Real People. Real Progress. (Member Results & Social Proof) */}
      <RealResultsSection />

      {/* 12. Your Fitness Journey Starts Here CTA */}
      <FitnessJourneyCTA />

      {/* Shared Footer */}
      <SiteFooter />
    </div>
  );
};
