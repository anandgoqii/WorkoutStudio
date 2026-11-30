import React, { useRef, useEffect } from 'react';

interface WorkoutVideoProps {
  videoSrc?: string;
  fallbackSrc?: string;
  posterImage?: string;
}

export const WorkoutVideo: React.FC<WorkoutVideoProps> = ({
  videoSrc = '/assets/videos/hero_video_1920x1080.mp4',
  fallbackSrc = 'https://cskb8bjylqfsorzu.public.blob.vercel-storage.com/Video/Woman_performing_dumbbell_row_b734927c.mp4',
  posterImage = '/assets/videos/hero_poster_new.jpg',
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay fallback
          video.muted = true;
        });
      }
    }
  }, [videoSrc]);

  return (
    <div className="relative md:absolute md:inset-0 w-full h-[300px] sm:h-[360px] md:h-full overflow-hidden pointer-events-none z-0 mt-16 sm:mt-20 md:mt-0">
      {/* 1920x1080 Resolution Video Container - Framed on mobile and right-aligned on desktop */}
      <div className="relative w-full h-full max-w-[1920px] mx-auto flex items-center justify-end">
        <video
          ref={videoRef}
          poster={posterImage}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover object-[72%_20%] sm:object-[70%_25%] md:object-[70%_center] xl:object-[72%_center] 2xl:object-right"
        >
          <source src={videoSrc} type="video/mp4" />
          <source src={fallbackSrc} type="video/mp4" />
        </video>
      </div>

      {/* Mobile bottom feather fade into white headline block */}
      <div
        className="md:hidden absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Desktop left-side wash for headline and CTA legibility */}
      <div
        className="hidden md:block absolute inset-0 bg-gradient-to-r from-white via-white/85 lg:via-white/75 to-transparent w-full md:w-[62%] lg:w-[50%] pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );
};
