import React from 'react';
import { HeroContent } from './HeroContent';
import { WorkoutVideo } from './WorkoutVideo';
import { useWorkout } from '../../context/WorkoutContext';

export const WorkoutStudioHero: React.FC = () => {
  const { setIsOnboardingOpen } = useWorkout();

  // Use the new background video: 1920x1080 local version + user's direct remote URL
  const heroVideo1080p = '/assets/videos/hero_video_1920x1080.mp4';
  const remoteVideoUrl =
    'https://cskb8bjylqfsorzu.public.blob.vercel-storage.com/Video/Woman_performing_dumbbell_row_b734927c.mp4';

  return (
    <section
      id="home"
      className="relative w-full bg-white overflow-hidden md:h-[100dvh] md:min-h-[600px] flex flex-col md:flex-row md:items-center border-b border-[#E7E8E9]"
    >
      {/* 1. Background / Top Showcase Video Layer */}
      <WorkoutVideo
        videoSrc={heroVideo1080p}
        fallbackSrc={remoteVideoUrl}
        posterImage="/assets/videos/hero_poster_new.jpg"
      />

      {/* 2. Foreground Marketing Content Layer */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-12 -mt-6 pt-2 pb-12 md:mt-0 md:pt-24 md:pb-8">
        <div className="max-w-xl lg:max-w-lg xl:max-w-xl">
          <HeroContent
            onOpenAssessment={() => setIsOnboardingOpen(true)}
            onExploreFeatures={() => {
              const el = document.getElementById('how-it-works');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </div>
      </div>
    </section>
  );
};
