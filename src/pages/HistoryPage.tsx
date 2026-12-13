import React from 'react';
import { History as HistoryIcon, Trash2, Play, Clock, CheckCircle2 } from 'lucide-react';
import { Movie, WatchHistoryItem } from '../types';

interface HistoryPageProps {
  history: WatchHistoryItem[];
  movies: Movie[];
  onPlay: (movie: Movie) => void;
  onClearHistory: () => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({
  history,
  movies,
  onPlay,
  onClearHistory,
}) => {
  // Map history items to movie objects
  const historyMovies = history
    .map((item) => {
      const movie = movies.find((m) => m.id === item.movieId);
      return movie ? { movie, history: item } : null;
    })
    .filter(Boolean) as { movie: Movie; history: WatchHistoryItem }[];

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#121212] p-6 sm:p-8 rounded-3xl border border-emerald-900/40">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center">
            <HistoryIcon className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">Watch History</h1>
            <p className="text-zinc-400 text-sm">Resume where you left off or review your streamed titles</p>
          </div>
        </div>

        {historyMovies.length > 0 && (
          <button
            onClick={onClearHistory}
            className="flex items-center gap-2 px-5 py-2.5 bg-red-950/40 hover:bg-red-900/50 text-red-300 border border-red-800/50 rounded-xl text-sm font-semibold transition-all"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear History</span>
          </button>
        )}
      </div>

      {/* History List */}
      {historyMovies.length === 0 ? (
        <div className="text-center py-24 bg-[#121212] rounded-3xl border border-emerald-900/30 space-y-4">
          <Clock className="w-12 h-12 text-zinc-600 mx-auto" />
          <h3 className="text-white font-bold text-lg">No watch history yet</h3>
          <p className="text-zinc-400 text-sm max-w-md mx-auto">
            Movies you stream will automatically appear here with progress tracking so you can resume anytime.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {historyMovies.map(({ movie, history: item }) => (
            <div
              key={movie.id}
              className="bg-[#121212] border border-emerald-900/30 hover:border-emerald-500/40 rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6 transition-all group"
            >
              <div className="relative w-full sm:w-32 aspect-video sm:aspect-[16/9] rounded-xl overflow-hidden bg-zinc-900 flex-shrink-0">
                <img src={movie.backdrop} alt={movie.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => onPlay(movie)}
                    className="p-3 bg-emerald-500 text-black rounded-full shadow-lg"
                  >
                    <Play className="w-4 h-4 fill-black" />
                  </button>
                </div>
              </div>

              <div className="flex-1 space-y-2 w-full">
                <div className="flex items-center justify-between">
                  <h3 className="text-white font-bold text-lg">{movie.title}</h3>
                  <span className="text-xs text-zinc-400">{movie.year} • {movie.duration}</span>
                </div>

                <p className="text-zinc-400 text-xs line-clamp-1">{movie.synopsis}</p>

                <div className="space-y-1 pt-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-400 flex items-center gap-1">
                      {item.completed ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400 font-semibold">Completed</span>
                        </>
                      ) : (
                        <span>Progress: {item.progress}%</span>
                      )}
                    </span>
                    <span className="text-zinc-500">Watched: {new Date(item.lastWatched).toLocaleDateString()}</span>
                  </div>
                  <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-500 h-full rounded-full transition-all"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={() => onPlay(movie)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl shadow-lg transition-transform hover:scale-105"
              >
                <Play className="w-4 h-4 fill-black" />
                <span>Resume</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
