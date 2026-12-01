"use client";

import { useRef, useState } from "react";
import { Maximize2, Pause, Play, Volume2, VolumeX } from "lucide-react";

export function LocalVideoPlayer({
  src = "/assets/videos/motion-reel.webm",
  title = "Grafit Motion Reel",
}: {
  src?: string;
  title?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const handleScrub = (val: number) => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    v.currentTime = (val / 100) * v.duration;
    setProgress(val);
  };

  const handleFullscreen = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.requestFullscreen) {
      v.requestFullscreen().catch(() => {});
    }
  };

  return (
    <div className="border border-white/15 bg-[#111114]">
      <div className="relative aspect-video w-full overflow-hidden bg-black">
        <video
          ref={videoRef}
          src={src}
          muted={muted}
          loop
          playsInline
          onTimeUpdate={() => {
            const v = videoRef.current;
            if (v && v.duration) {
              setProgress((v.currentTime / v.duration) * 100);
            }
          }}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="h-full w-full object-cover"
        />
        {!playing && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={`Play ${title}`}
            className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/35 transition-colors hover:bg-black/20"
          >
            <span className="flex h-16 w-16 items-center justify-center border border-white/30 bg-[#171719]/90 text-white shadow-2xl">
              <Play className="h-6 w-6 translate-x-0.5" />
            </span>
          </button>
        )}
      </div>

      {/* Controls Bar */}
      <div className="flex items-center gap-3 border-t border-white/10 px-4 py-3 text-xs text-zinc-300">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? "Pause video" : "Play video"}
          className="cursor-pointer p-1 hover:text-white"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>

        <input
          type="range"
          min={0}
          max={100}
          value={progress}
          onChange={(e) => handleScrub(Number(e.target.value))}
          aria-label="Seek video timeline"
          className="h-1 flex-1 cursor-pointer accent-[#818cf8]"
        />

        <span className="hidden font-mono text-[10px] text-zinc-500 sm:inline">{title}</span>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? "Unmute video" : "Mute video"}
          className="cursor-pointer p-1 hover:text-white"
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={handleFullscreen}
          aria-label="Fullscreen video"
          className="cursor-pointer p-1 hover:text-white"
        >
          <Maximize2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
