import React, { useState } from 'react';
import { HeroSlider } from '../components/HeroBanner';
import { MovieCard } from '../components/MovieCard';
import { Movie, WatchHistoryItem, DownloadItem } from '../types';
import { GENRES } from '../data/movies';
import { TrendingUp, Flame } from 'lucide-react';

interface HomePageProps {
  movies: Movie[];
  searchQuery: string;
  onPlay: (movie: Movie) => void;
  onMoreInfo: (movie: Movie) => void;
  watchlist: string[];
  onToggleWatchlist: (movieId: string) => void;
  history: WatchHistoryItem[];
  downloads: DownloadItem[];
  onDownload: (movie: Movie) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  movies,
  searchQuery,
  onPlay,
  onMoreInfo,
  watchlist,
  onToggleWatchlist,
  history,
  downloads,
  onDownload,
}) => {
  const [selectedGenre, setSelectedGenre] = useState('All');

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch =
      movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      movie.genre.some((g) => g.toLowerCase().includes(searchQuery.toLowerCase())) ||
      movie.director.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesGenre =
      selectedGenre === 'All' || movie.genre.includes(selectedGenre);

    return matchesSearch && matchesGenre;
  });

  const trendingMovies = movies.filter((m) => m.trending);
  const recommendedMovies = movies.filter((m) => m.imdb >= 8.2);

  return (
    <div className="space-y-6 pb-16 text-xs sm:text-sm">
      {/* Hero Slider */}
      {!searchQuery && selectedGenre === 'All' && (
        <HeroSlider
          movies={movies}
          onPlay={onPlay}
          onMoreInfo={onMoreInfo}
          watchlist={watchlist}
          onToggleWatchlist={onToggleWatchlist}
        />
      )}

      {/* Genre Filter Chips */}
      <div className="space-y-2.5">
        <h3 className="text-white font-bold text-sm">Explore Genres</h3>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-none">
          {GENRES.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedGenre === genre
                  ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/20'
                  : 'bg-[#121212] text-zinc-300 hover:bg-zinc-800 border border-emerald-900/30'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* Search or Filtered Results */}
      {(searchQuery || selectedGenre !== 'All') ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white">
              {searchQuery ? `Search Results for "${searchQuery}"` : `${selectedGenre} Movies`}
            </h2>
            <span className="text-zinc-400 text-[11px]">{filteredMovies.length} found</span>
          </div>

          {filteredMovies.length === 0 ? (
            <div className="text-center py-12 bg-[#121212] rounded-2xl border border-emerald-900/30">
              <p className="text-zinc-400 text-xs mb-2">No movies found matching your criteria.</p>
              <button
                onClick={() => {
                  setSelectedGenre('All');
                }}
                className="px-3 py-1.5 bg-emerald-500 text-black font-bold text-xs rounded-lg"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {filteredMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onPlay={onPlay}
                  onMoreInfo={onMoreInfo}
                  isWatchlist={watchlist.includes(movie.id)}
                  onToggleWatchlist={onToggleWatchlist}
                  historyItem={history.find((h) => h.movieId === movie.id)}
                  downloadItem={downloads.find((d) => d.movieId === movie.id)}
                  onDownload={onDownload}
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        <>
          {/* Trending Now */}
          <div className="space-y-4">
            <div className="flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-emerald-400" />
              <h2 className="text-sm sm:text-base font-bold text-white tracking-wide">Trending Now</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {trendingMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onPlay={onPlay}
                  onMoreInfo={onMoreInfo}
                  isWatchlist={watchlist.includes(movie.id)}
                  onToggleWatchlist={onToggleWatchlist}
                  historyItem={history.find((h) => h.movieId === movie.id)}
                  downloadItem={downloads.find((d) => d.movieId === movie.id)}
                  onDownload={onDownload}
                />
              ))}
            </div>
          </div>

          {/* Recommended for You */}
          <div className="space-y-4">
            <div className="flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <h2 className="text-sm sm:text-base font-bold text-white tracking-wide">Recommended for You</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {recommendedMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onPlay={onPlay}
                  onMoreInfo={onMoreInfo}
                  isWatchlist={watchlist.includes(movie.id)}
                  onToggleWatchlist={onToggleWatchlist}
                  historyItem={history.find((h) => h.movieId === movie.id)}
                  downloadItem={downloads.find((d) => d.movieId === movie.id)}
                  onDownload={onDownload}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
