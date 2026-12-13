import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Play, Pause, Volume2, VolumeX, Maximize, Settings, Subtitles, RotateCcw, RotateCw } from 'lucide-react';
import { Movie } from '../types';

interface VideoPlayerProps {
  movie: Movie;
  onClose: () => void;
  onUpdateProgress: (movieId: string, progress: number, completed: boolean) => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  movie,
  onClose,
  onUpdateProgress,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [quality, setQuality] = useState<'4K' | '1080p' | '720p'>('1080p');
  const [showSettings, setShowSettings] = useState(false);
  const [subtitlesOn, setSubtitlesOn] = useState(true);
  const [showControls, setShowControls] = useState(true);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleMouseMove = () => {
      setShowControls(true);
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
      controlsTimeoutRef.current = setTimeout(() => {
        if (isPlaying) setShowControls(false);
      }, 3000);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, [isPlaying]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const cur = videoRef.current.currentTime;
      const dur = videoRef.current.duration || 1;
      setCurrentTime(cur);
      const prog = Math.round((cur / dur) * 100);
      onUpdateProgress(movie.id, prog, prog >= 95);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setCurrentTime(val);
    if (videoRef.current) {
      videoRef.current.currentTime = val;
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    setIsMuted(val === 0);
    if (videoRef.current) {
      videoRef.current.volume = val;
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = Math.floor(secs % 60);
    const hrs = Math.floor(mins / 60);
    const remMins = mins % 60;
    if (hrs > 0) {
      return `${hrs}:${remMins < 10 ? '0' : ''}${remMins}:${remainingSecs < 10 ? '0' : ''}${remainingSecs}`;
    }
    return `${mins}:${remainingSecs < 10 ? '0' : ''}${remainingSecs}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center select-none overflow-hidden">
      {/* Video Element */}
      <video
        ref={videoRef}
        src={movie.videoUrl}
        className="w-full h-full object-contain cursor-pointer"
        autoPlay
        playsInline
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onClick={togglePlay}
        onEnded={() => onUpdateProgress(movie.id, 100, true)}
      />

      {/* Subtitles Overlay simulator */}
      {subtitlesOn && (
        <div className="absolute bottom-28 left-0 right-0 text-center pointer-events-none">
          <span className="bg-black/70 text-white px-4 py-1.5 rounded-lg text-sm sm:text-base font-medium tracking-wide shadow-lg border border-white/10">
            [Subtitles: English (CC)] Cinematic audio stream active on Greflix 4K Ultra.
          </span>
        </div>
      )}

      {/* Controls Overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/80 flex flex-col justify-between p-6 transition-opacity duration-300 ${
          showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between">
          <button
            onClick={onClose}
            className="flex items-center gap-2 px-4 py-2 bg-zinc-900/80 hover:bg-zinc-800 text-white rounded-xl backdrop-blur-md border border-emerald-900/40 transition-all hover:scale-105"
          >
            <ArrowLeft className="w-5 h-5 text-emerald-400" />
            <span className="font-semibold text-sm">Back to Greflix</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="text-white font-bold text-lg tracking-wide bg-black/60 px-4 py-1.5 rounded-xl border border-emerald-900/40">
              {movie.title}
            </span>
          </div>
        </div>

        {/* Center Play Indicator on pause */}
        {!isPlaying && (
          <div className="self-center p-6 bg-emerald-500/90 text-black rounded-full shadow-2xl cursor-pointer hover:scale-110 transition-transform" onClick={togglePlay}>
            <Play className="w-10 h-10 fill-black" />
          </div>
        )}

        {/* Bottom Controls Bar */}
        <div className="space-y-3 bg-[#0a0a0a]/90 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-emerald-900/40 shadow-2xl">
          {/* Timeline Scrubber */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-zinc-300 font-mono w-12 text-right">{formatTime(currentTime)}</span>
            <input
              type="range"
              min={0}
              max={duration || 100}
              value={currentTime}
              onChange={handleSeek}
              className="flex-1 accent-emerald-500 h-2 bg-zinc-800 rounded-lg cursor-pointer"
            />
            <span className="text-xs text-zinc-400 font-mono w-12">{formatTime(duration)}</span>
          </div>

          <div className="flex items-center justify-between flex-wrap gap-4">
            {/* Left Controls */}
            <div className="flex items-center gap-4">
              <button
                onClick={togglePlay}
                className="p-2.5 bg-emerald-500 hover:bg-emerald-400 text-black rounded-xl transition-transform hover:scale-105"
              >
                {isPlaying ? <Pause className="w-5 h-5 fill-black" /> : <Play className="w-5 h-5 fill-black" />}
              </button>

              <button
                onClick={() => { if (videoRef.current) videoRef.current.currentTime -= 10; }}
                className="p-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white rounded-xl transition-all"
                title="Rewind 10s"
              >
                <RotateCcw className="w-5 h-5" />
              </button>

              <button
                onClick={() => { if (videoRef.current) videoRef.current.currentTime += 10; }}
                className="p-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white rounded-xl transition-all"
                title="Forward 10s"
              >
                <RotateCw className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 group">
                <button onClick={toggleMute} className="p-2 text-zinc-300 hover:text-white">
                  {isMuted || volume === 0 ? <VolumeX className="w-5 h-5 text-red-400" /> : <Volume2 className="w-5 h-5 text-emerald-400" />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-20 accent-emerald-500 h-1.5 bg-zinc-800 rounded-lg cursor-pointer"
                />
              </div>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSubtitlesOn(!subtitlesOn)}
                className={`p-2.5 rounded-xl border transition-all flex items-center gap-1.5 text-xs font-semibold ${
                  subtitlesOn ? 'bg-emerald-500 text-black border-emerald-400' : 'bg-zinc-900 text-zinc-400 border-zinc-800'
                }`}
              >
                <Subtitles className="w-4 h-4" />
                <span>CC</span>
              </button>

              <div className="relative">
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  className="p-2.5 bg-zinc-900 hover:bg-zinc-800 text-emerald-400 rounded-xl border border-emerald-900/40 flex items-center gap-1.5 text-xs font-bold"
                >
                  <Settings className="w-4 h-4" />
                  <span>{quality}</span>
                </button>

                {showSettings && (
                  <div className="absolute bottom-full right-0 mb-2 w-36 bg-[#141414] border border-emerald-900/60 rounded-xl shadow-xl overflow-hidden py-1 z-30">
                    <div className="px-3 py-1.5 text-[10px] uppercase font-bold text-zinc-500 tracking-wider">Streaming Quality</div>
                    {(['4K', '1080p', '720p'] as const).map((q) => (
                      <button
                        key={q}
                        onClick={() => {
                          setQuality(q);
                          setShowSettings(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-xs font-semibold flex items-center justify-between transition-colors ${
                          quality === q ? 'bg-emerald-500 text-black' : 'text-zinc-300 hover:bg-zinc-800'
                        }`}
                      >
                        <span>{q} {q === '4K' ? 'UHD' : ''}</span>
                        {quality === q && <span className="text-black font-bold">✓</span>}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={toggleFullscreen}
                className="p-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white rounded-xl border border-zinc-800 transition-all"
                title="Fullscreen"
              >
                <Maximize className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
