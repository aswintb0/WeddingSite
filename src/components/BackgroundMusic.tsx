import { useCallback, useEffect, useRef, useState } from 'react';
import { Music, Volume2, VolumeX } from 'lucide-react';
import { COUPLE } from '../data/wedding';

export function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userMutedRef = useRef(false);
  const wasPlayingBeforeHideRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const tryPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || userMutedRef.current || document.hidden) return false;
    try {
      audio.volume = 0.55;
      await audio.play();
      setIsPlaying(true);
      return true;
    } catch {
      setIsPlaying(false);
      return false;
    }
  }, []);

  useEffect(() => {
    void tryPlay();

    const gestureEvents: Array<keyof WindowEventMap> = [
      'pointerdown',
      'pointerup',
      'touchstart',
      'touchend',
      'click',
      'keydown',
      'scroll',
      'wheel',
    ];

    const unlockOnGesture = () => {
      if (userMutedRef.current || document.hidden) return;
      void tryPlay().then((started) => {
        if (started) {
          for (const ev of gestureEvents) {
            window.removeEventListener(ev, unlockOnGesture);
          }
        }
      });
    };

    const pauseForBackground = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (!audio.paused) {
        wasPlayingBeforeHideRef.current = true;
        audio.pause();
        setIsPlaying(false);
      }
    };

    const resumeIfReturned = () => {
      if (
        !document.hidden &&
        wasPlayingBeforeHideRef.current &&
        !userMutedRef.current
      ) {
        wasPlayingBeforeHideRef.current = false;
        void tryPlay();
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden || document.visibilityState === 'hidden') {
        pauseForBackground();
      } else {
        resumeIfReturned();
      }
    };

    for (const ev of gestureEvents) {
      window.addEventListener(ev, unlockOnGesture, { passive: true });
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);
    document.addEventListener('freeze', pauseForBackground);
    window.addEventListener('pagehide', pauseForBackground);
    window.addEventListener('blur', pauseForBackground);
    window.addEventListener('focus', resumeIfReturned);

    return () => {
      for (const ev of gestureEvents) {
        window.removeEventListener(ev, unlockOnGesture);
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.removeEventListener('freeze', pauseForBackground);
      window.removeEventListener('pagehide', pauseForBackground);
      window.removeEventListener('blur', pauseForBackground);
      window.removeEventListener('focus', resumeIfReturned);
    };
  }, [tryPlay]);

  const toggleMusic = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      userMutedRef.current = true;
      wasPlayingBeforeHideRef.current = false;
      audio.pause();
      setIsPlaying(false);
    } else {
      userMutedRef.current = false;
      wasPlayingBeforeHideRef.current = false;
      await tryPlay();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={COUPLE.audioSrc}
        autoPlay
        loop
        preload="auto"
        playsInline
        onCanPlay={() => {
          if (!isPlaying && !userMutedRef.current && !document.hidden) {
            void tryPlay();
          }
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Mute wedding music' : 'Play wedding music'}
        className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 inline-flex items-center gap-2 rounded-full border border-[#B68A3E]/45 bg-[#FFFDF9]/92 px-3 py-2 sm:px-3.5 sm:py-2.5 text-[11px] sm:text-xs font-semibold text-[#5C1620] shadow-[0_10px_28px_-6px_rgba(38,28,26,0.28)] backdrop-blur-md transition-all hover:bg-[#5C1620] hover:text-[#FAF6EE] cursor-pointer"
      >
        {isPlaying ? (
          <>
            <span className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
              <span className="w-0.5 h-full rounded-full bg-current animate-eq-1" />
              <span className="w-0.5 h-full rounded-full bg-current animate-eq-2" />
              <span className="w-0.5 h-full rounded-full bg-current animate-eq-3" />
            </span>
            <Volume2 className="w-3.5 h-3.5" />
            <span>Music On</span>
          </>
        ) : (
          <>
            <Music className="w-3.5 h-3.5" />
            <span>Play Music</span>
            <VolumeX className="w-3.5 h-3.5 opacity-60" />
          </>
        )}
      </button>
    </>
  );
}
