import React from 'react';
import { Play, Plus, Check, Download, Star } from 'lucide-react';
import { Movie, WatchHistoryItem, DownloadItem } from '../types';

interface MovieCardProps {
  movie: Movie;
  onPlay: (movie: Movie) => void;
  onMoreInfo: (movie: Movie) => void;
  isWatchlist: boolean;
  onToggleWatchlist: (movieId: string) => void;
  historyItem?: WatchHistoryItem;
  downloadItem?: DownloadItem;
  onDownload: (movie: Movie) => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({
  movie,
  onPlay,
  onMoreInfo,
  isWatchlist,
  onToggleWatchlist,
  historyItem,
  downloadItem,
  onDownload,
}) => {
  return (
    <div className="group relative bg-[#121212] rounded-2xl overflow-hidden border border-emerald-900/20 hover:border-emerald-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/10 flex flex-col">
      {/* Poster Image & Overlay */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-zinc-900 cursor-pointer" onClick={() => onMoreInfo(movie)}>
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Gradient Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onPlay(movie);
              }}
              className="p-3 bg-emerald-500 hover:bg-emerald-400 text-black rounded-full shadow-lg transition-transform hover:scale-110"
              title="Play Movie"
            >
              <Play className="w-5 h-5 fill-black" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleWatchlist(movie.id);
              }}
              className="p-3 bg-zinc-900/90 hover:bg-zinc-800 text-emerald-400 border border-emerald-500/40 rounded-full shadow-lg transition-transform hover:scale-110"
              title={isWatchlist ? 'Remove from Playlist' : 'Add to Playlist'}
            >
              {isWatchlist ? <Check className="w-5 h-5 text-emerald-400" /> : <Plus className="w-5 h-5 text-emerald-400" />}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDownload(movie);
              }}
              className="p-3 bg-zinc-900/90 hover:bg-zinc-800 text-emerald-400 border border-emerald-500/40 rounded-full shadow-lg transition-transform hover:scale-110"
              title="Download Movie"
            >
              <Download className="w-5 h-5 text-emerald-400" />
            </button>
          </div>
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-full border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
          <Star className="w-3 h-3 fill-emerald-400" />
          <span>{movie.imdb}</span>
        </div>

        {downloadItem && downloadItem.status === 'completed' && (
          <div className="absolute top-3 right-3 bg-emerald-500 text-black text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
            Downloaded
          </div>
        )}
      </div>

      {/* Watch Progress Bar */}
      {historyItem && historyItem.progress > 0 && (
        <div className="w-full bg-zinc-800 h-1.5 overflow-hidden">
          <div
            className="bg-emerald-500 h-full transition-all duration-300"
            style={{ width: `${historyItem.progress}%` }}
          />
        </div>
      )}

      {/* Movie Info */}
      <div className="p-4 flex flex-col flex-1 justify-between bg-[#121212]">
        <div>
          <div className="flex items-center justify-between text-xs text-zinc-400 mb-1">
            <span>{movie.year}</span>
            <span className="px-2 py-0.5 bg-zinc-800 text-zinc-300 rounded text-[10px]">{movie.rating}</span>
          </div>
          <h3 
            onClick={() => onMoreInfo(movie)}
            className="text-white font-bold text-base truncate cursor-pointer hover:text-emerald-400 transition-colors"
          >
            {movie.title}
          </h3>
          <p className="text-zinc-400 text-xs mt-1 truncate">
            {movie.genre.join(', ')}
          </p>
        </div>
      </div>
    </div>
  );
};
