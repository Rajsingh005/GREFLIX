import React, { useState, useEffect } from 'react';
import { Play, Plus, Check, Info, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { Movie } from '../types';

interface HeroSliderProps {
  movies: Movie[];
  onPlay: (movie: Movie) => void;
  onMoreInfo: (movie: Movie) => void;
  watchlist: string[];
  onToggleWatchlist: (movieId: string) => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({
  movies,
  onPlay,
  onMoreInfo,
  watchlist,
  onToggleWatchlist,
}) => {
  const featuredMovies = movies.filter((m) => m.featured || m.trending).slice(0, 5);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || featuredMovies.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredMovies.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, featuredMovies.length]);

  if (featuredMovies.length === 0) return null;

  const currentMovie = featuredMovies[currentIndex];
  const isWatchlist = watchlist.includes(currentMovie.id);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + featuredMovies.length) % featuredMovies.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % featuredMovies.length);
  };

  return (
    <div
      className="relative w-full h-[420px] sm:h-[480px] md:h-[520px] overflow-hidden rounded-2xl mb-6 shadow-2xl border border-emerald-900/30 group bg-[#0a0a0a]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Backdrop Image */}
      {featuredMovies.map((movie, idx) => (
        <div
          key={movie.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            idx === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <img
            src={movie.backdrop}
            alt={movie.title}
            className="w-full h-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/90 via-[#0a0a0a]/40 to-transparent" />
        </div>
      ))}

      {/* Slider Controls */}
      <button
        onClick={handlePrev}
        className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/60 hover:bg-emerald-500 hover:text-black text-white rounded-full backdrop-blur-md border border-emerald-900/40 opacity-0 group-hover:opacity-100 transition-all duration-300"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/60 hover:bg-emerald-500 hover:text-black text-white rounded-full backdrop-blur-md border border-emerald-900/40 opacity-0 group-hover:opacity-100 transition-all duration-300"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Content overlay */}
      <div className="absolute inset-0 z-20 flex flex-col justify-end p-4 sm:p-6 md:p-8 max-w-2xl">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="px-2 py-0.5 bg-emerald-500 text-black text-[10px] font-bold rounded-full uppercase tracking-wider shadow">
            Featured
          </span>
          <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-full border border-emerald-500/30 text-emerald-400 text-[11px] font-semibold">
            <Star className="w-3 h-3 fill-emerald-400" />
            <span>{currentMovie.imdb} IMDb</span>
          </div>
          <span className="text-zinc-300 text-[11px] font-medium">{currentMovie.year}</span>
          <span className="px-1.5 py-0.5 bg-zinc-800 text-zinc-300 text-[10px] font-semibold rounded">{currentMovie.rating}</span>
          <span className="text-zinc-300 text-[11px] font-medium">{currentMovie.duration}</span>
        </div>

        {/* Title Below Banner Header */}
        <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-white mb-1.5 tracking-tight leading-tight">
          {currentMovie.title}
        </h1>

        <div className="flex flex-wrap gap-1 mb-2.5">
          {currentMovie.genre.map((g) => (
            <span key={g} className="text-[10px] font-medium text-emerald-300 bg-emerald-950/60 border border-emerald-800/40 px-2 py-0.5 rounded-md">
              {g}
            </span>
          ))}
        </div>

        <p className="text-zinc-300 text-xs sm:text-sm line-clamp-2 mb-4 max-w-lg leading-relaxed">
          {currentMovie.synopsis}
        </p>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => onPlay(currentMovie)}
            className="flex items-center gap-1.5 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl shadow-lg shadow-emerald-500/25 transition-all hover:scale-105 text-xs"
          >
            <Play className="w-3.5 h-3.5 fill-black" />
            <span>Play</span>
          </button>

          <button
            onClick={() => onToggleWatchlist(currentMovie.id)}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-zinc-900/80 hover:bg-zinc-800 text-white font-semibold rounded-xl border border-emerald-900/40 backdrop-blur-md transition-all text-xs"
          >
            {isWatchlist ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>In Playlist</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 text-emerald-400" />
                <span>Add Playlist</span>
              </>
            )}
          </button>

          <button
            onClick={() => onMoreInfo(currentMovie)}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 hover:text-white font-semibold rounded-xl border border-zinc-800 backdrop-blur-md transition-all text-xs"
          >
            <Info className="w-3.5 h-3.5 text-zinc-400" />
            <span>Details</span>
          </button>
        </div>

        {/* Dot Indicators */}
        <div className="flex items-center justify-center gap-1.5 mt-3">
          {featuredMovies.map((m, idx) => (
            <button
              key={m.id}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1 rounded-full transition-all ${
                idx === currentIndex ? 'w-6 bg-emerald-500' : 'w-1.5 bg-zinc-700 hover:bg-zinc-500'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
