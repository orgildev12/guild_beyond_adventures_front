import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react';

const HIDE_DELAY_MS = 1500;

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h > 0) {
    return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function GlassButton({
  children,
  onClick,
  active,
  className = '',
  ariaLabel,
  title,
}: {
  children: ReactNode;
  onClick?: (event: ReactMouseEvent<HTMLButtonElement>) => void;
  active?: boolean;
  className?: string;
  ariaLabel?: string;
  title?: string;
}) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      title={title}
      onClick={onClick}
      className={`flex shrink-0 items-center justify-center bg-black/30 text-white transition-all hover:bg-black/40 rounded-full ${
        active ? 'shadow-[0_0_12px_rgba(0,0,0,0.5)] bg-black/40' : ''
      } ${className}`}
    >
      {children}
    </button>
  );
}

function IconPlay() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-7" aria-hidden>
      <path d="M8 5v14l11-7L8 5z" />
    </svg>
  );
}

function IconPause() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-7" aria-hidden>
      <path d="M6 5h4v14H6V5zm8 0h4v14h-4V5z" />
    </svg>
  );
}

function IconVolume({ muted, level }: { muted: boolean; level: number }) {
  if (muted || level === 0) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden>
        <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4 9.91 6.09 12 8.18V4z" />
      </svg>
    );
  }
  if (level < 0.5) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden>
        <path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden>
      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
    </svg>
  );
}

function IconFullscreen({ isFullscreen }: { isFullscreen: boolean }) {
  return isFullscreen ? (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden>
      <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden>
      <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
    </svg>
  );
}

type VideoPlayerProps = {
  src: string;
  title?: string;
  poster?: string;
  className?: string;
};

const VideoPlayer = ({
  src,
  poster,
  className = '',
}: VideoPlayerProps) => {
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [bufferedEnd, setBufferedEnd] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(true);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [isSeeking, setIsSeeking] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
  const buffered = duration > 0 ? (bufferedEnd / duration) * 100 : 0;

  const resetHideTimer = useCallback(() => {
    setControlsVisible(true);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    if (isPlaying) {
      hideTimerRef.current = setTimeout(() => {
        setControlsVisible(false);
      }, HIDE_DELAY_MS);
    }
  }, [isPlaying]);

  const togglePlay = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      await video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
      setControlsVisible(true);
    }
  }, []);

  const seekTo = useCallback(
    (time: number) => {
      const video = videoRef.current;
      if (!video || !Number.isFinite(time)) return;
      video.currentTime = Math.min(Math.max(time, 0), duration || video.duration || 0);
    },
    [duration],
  );

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }, []);

  const handleSeekInput = (value: number) => {
    setCurrentTime(value);
    if (!isSeeking) setIsSeeking(true);
  };

  const commitSeek = (value: number) => {
    seekTo(value);
    setIsSeeking(false);
    resetHideTimer();
  };

  const handlePointerActivity = () => {
    resetHideTimer();
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onTimeUpdate = () => {
      if (!isSeeking) setCurrentTime(video.currentTime);
    };
    const onDurationChange = () => setDuration(video.duration);
    const onProgress = () => {
      if (video.buffered.length > 0) {
        setBufferedEnd(video.buffered.end(video.buffered.length - 1));
      }
    };
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onVolumeChange = () => {
      setVolume(video.volume);
      setMuted(video.muted);
    };

    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('durationchange', onDurationChange);
    video.addEventListener('progress', onProgress);
    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);
    video.addEventListener('volumechange', onVolumeChange);

    return () => {
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('durationchange', onDurationChange);
      video.removeEventListener('progress', onProgress);
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
      video.removeEventListener('volumechange', onVolumeChange);
    };
  }, [isSeeking]);

  useEffect(() => {
    resetHideTimer();
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, [isPlaying, resetHideTimer]);

  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handler);
    return () => document.removeEventListener('fullscreenchange', handler);
  }, []);

  return (
    <section
      ref={containerRef}
      className={`video-player relative w-full h-full overflow-hidden bg-black ${className}`}
      onMouseMove={handlePointerActivity}
      onTouchStart={handlePointerActivity}
      onClick={handlePointerActivity}
    >

      <video
        ref={videoRef}
        muted
        className={isFullscreen ? 'absolute inset-0 w-full h-full object-contain' : 'block h-auto w-full'}
        poster={poster}
        playsInline
        preload="metadata"
        src={src}
        onClick={(event) => {
          event.stopPropagation();
          void togglePlay();
        }}
      />

      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-black/20" />

      <div
        className={`absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-300 ${
          controlsVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        style={{ pointerEvents: 'none' }}
      >
        <GlassButton
          ariaLabel={isPlaying ? 'Pause' : 'Play'}
          active
          onClick={(event) => {
            event.stopPropagation();
            void togglePlay();
          }}
          className="size-15 backdrop-blur-xl bg-black/20 hover:bg-black/30"
        >
          {isPlaying ? <IconPause /> : <IconPlay />}
        </GlassButton>
      </div>

      <div className="absolute inset-0 z-20 flex items-start justify-end gap-2 m-5 pointer-events-none">
        <GlassButton
          ariaLabel={muted ? 'Unmute' : 'Mute'}
          onClick={(e) => { e.stopPropagation(); toggleMute(); }}
          className="size-9 pointer-events-auto"
        >
          <IconVolume muted={muted} level={volume} />
        </GlassButton>
        <GlassButton
          ariaLabel={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          onClick={(e) => { e.stopPropagation(); toggleFullscreen(); }}
          active={isFullscreen}
          className="size-9 pointer-events-auto"
        >
          <IconFullscreen isFullscreen={isFullscreen} />
        </GlassButton>
      </div>

      {/* Bottom control bar */}
      <div
        className={`absolute inset-x-0 bottom-0 z-30 transition-opacity duration-300 ${
          controlsVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="glass-panel pointer-events-auto border-t border-white/20 bg-white/10 px-4 py-4 backdrop-blur-xl sm:px-6 rounded-t-2xl">
          {/* Seek bar, timestamp */}
          <div className="flex flex-row items-center gap-3">
            <div className="relative flex-1 h-4 group">
              <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="absolute inset-y-0 left-0 bg-white/30"
                  style={{ width: `${buffered}%` }}
                />
                <div
                  className="absolute inset-y-0 left-0 bg-white"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={duration || 0}
                step={0.1}
                value={currentTime}
                onChange={(event) => handleSeekInput(Number(event.target.value))}
                onMouseUp={(event) =>
                  commitSeek(Number((event.target as HTMLInputElement).value))
                }
                onTouchEnd={(event) =>
                  commitSeek(Number((event.target as HTMLInputElement).value))
                }
                className="video-seek absolute inset-0 w-full cursor-pointer"
                aria-label="Seek"
              />
            </div>
            <p className="font-manrope shrink-0 text-xs text-white/70">
              {formatTime(currentTime)} / {formatTime(duration)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoPlayer;
