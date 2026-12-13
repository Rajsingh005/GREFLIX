import React from 'react';
import { X, Play, Plus, Check, Download, Star, Clock, Calendar, ShieldAlert } from 'lucide-react';
import { Movie } from '../types';

interface MovieDetailsModalProps {
  movie: Movie | null;
  onClose: () => void;
  onPlay: (movie: Movie) => void;
  isWatchlist: boolean;
  onToggleWatchlist: (movieId: string) => void;
  onDownload: (movie: Movie) => void;
  allMovies: Movie[];
  onSelectMovie: (movie: Movie) => void;
}

export const MovieDetailsModal: React.FC<MovieDetailsModalProps> = ({
  movie,
  onClose,
  onPlay,
  isWatchlist,
  onToggleWatchlist,
  onDownload,
  allMovies,
  onSelectMovie,
}) => {
  if (!movie) return null;

  const similarMovies = allMovies.filter(
    (m) => m.id !== movie.id && m.genre.some((g) => movie.genre.includes(g))
  ).slice(0, 4);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#121212] border border-emerald-900/50 rounded-3xl overflow-hidden shadow-2xl text-white my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 bg-black/60 hover:bg-black text-white rounded-full backdrop-blur-md border border-emerald-900/50 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Backdrop Header */}
        <div className="relative h-72 sm:h-96 w-full overflow-hidden">
          <img
            src={movie.backdrop}
            alt={movie.title}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/50 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 flex flex-col justify-end">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-2 text-white drop-shadow-lg">
              {movie.title}
            </h2>
            <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-300">
              <div className="flex items-center gap-1 bg-emerald-500 text-black px-2.5 py-0.5 rounded-full font-bold text-xs">
                <Star className="w-3.5 h-3.5 fill-black" />
                <span>{movie.imdb} IMDb</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4 text-emerald-400" />
                <span>{movie.year}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span>{movie.duration}</span>
              </div>
              <span className="px-2 py-0.5 bg-zinc-800 text-zinc-300 text-xs font-semibold rounded flex items-center gap-1">
                <ShieldAlert className="w-3 h-3 text-emerald-400" />
                {movie.rating}
              </span>
            </div>
          </div>
        </div>

        {/* Details Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => {
                onClose();
                onPlay(movie);
              }}
              className="flex items-center gap-2.5 px-8 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-2xl shadow-lg shadow-emerald-500/20 transition-all hover:scale-105"
            >
              <Play className="w-5 h-5 fill-black" />
              <span>Watch Now</span>
            </button>
            <button
              onClick={() => onToggleWatchlist(movie.id)}
              className="flex items-center gap-2 px-6 py-3.5 bg-zinc-900 hover:bg-zinc-800 text-white font-semibold rounded-2xl border border-emerald-900/40 transition-all"
            >
              {isWatchlist ? (
                <>
                  <Check className="w-5 h-5 text-emerald-400" />
                  <span>In Playlist</span>
                </>
              ) : (
                <>
                  <Plus className="w-5 h-5 text-emerald-400" />
                  <span>Add Playlist</span>
                </>
              )}
            </button>
            <button
              onClick={() => onDownload(movie)}
              className="flex items-center gap-2 px-6 py-3.5 bg-zinc-900 hover:bg-zinc-800 text-white font-semibold rounded-2xl border border-emerald-900/40 transition-all"
            >
              <Download className="w-5 h-5 text-emerald-400" />
              <span>Download Offline</span>
            </button>
          </div>

          {/* Genres */}
          <div className="flex flex-wrap gap-2">
            {movie.genre.map((g) => (
              <span key={g} className="px-3 py-1 bg-emerald-950/50 border border-emerald-800/40 text-emerald-300 text-xs font-medium rounded-xl">
                {g}
              </span>
            ))}
          </div>

          {/* Synopsis */}
          <div>
            <h3 className="text-zinc-400 text-xs uppercase tracking-widest font-semibold mb-2">Synopsis</h3>
            <p className="text-zinc-200 text-base leading-relaxed">{movie.synopsis}</p>
          </div>

          {/* Crew & Cast */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-zinc-800/80">
            <div>
              <span className="text-zinc-400 text-xs uppercase tracking-widest font-semibold block mb-1">Director</span>
              <span className="text-white font-medium">{movie.director}</span>
            </div>
            <div>
              <span className="text-zinc-400 text-xs uppercase tracking-widest font-semibold block mb-1">Cast</span>
              <span className="text-white font-medium">{movie.cast.join(', ')}</span>
            </div>
          </div>

          {/* Similar Movies */}
          {similarMovies.length > 0 && (
            <div className="pt-4 border-t border-zinc-800/80">
              <h3 className="text-white font-bold text-lg mb-4">More Like This</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {similarMovies.map((sim) => (
                  <div
                    key={sim.id}
                    onClick={() => onSelectMovie(sim)}
                    className="group bg-zinc-900 rounded-xl overflow-hidden border border-emerald-900/20 cursor-pointer hover:border-emerald-500/50 transition-all"
                  >
                    <div className="aspect-[2/3] w-full overflow-hidden">
                      <img src={sim.poster} alt={sim.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div className="p-2.5">
                      <h4 className="text-white font-semibold text-xs truncate">{sim.title}</h4>
                      <span className="text-zinc-400 text-[10px]">{sim.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
