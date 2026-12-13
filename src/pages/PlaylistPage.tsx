import React, { useState } from 'react';
import { ListVideo, Plus, Trash2, Play, FolderPlus, Film } from 'lucide-react';
import { Movie, Playlist } from '../types';

interface PlaylistPageProps {
  watchlist: string[];
  playlists: Playlist[];
  movies: Movie[];
  onPlay: (movie: Movie) => void;
  onMoreInfo: (movie: Movie) => void;
  onToggleWatchlist: (movieId: string) => void;
  onCreatePlaylist: (name: string) => void;
  onDeletePlaylist: (id: string) => void;
}

export const PlaylistPage: React.FC<PlaylistPageProps> = ({
  watchlist,
  playlists,
  movies,
  onPlay,
  onMoreInfo,
  onToggleWatchlist,
  onCreatePlaylist,
  onDeletePlaylist,
}) => {
  const [activeTab, setActiveTab] = useState<'watchlist' | string>('watchlist');
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const watchlistMovies = movies.filter((m) => watchlist.includes(m.id));
  
  const currentPlaylist = playlists.find((p) => p.id === activeTab);
  const currentPlaylistMovies = currentPlaylist
    ? movies.filter((m) => currentPlaylist.movieIds.includes(m.id))
    : [];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlaylistName.trim()) return;
    onCreatePlaylist(newPlaylistName.trim());
    setNewPlaylistName('');
    setShowCreateModal(false);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#121212] p-6 sm:p-8 rounded-3xl border border-emerald-900/40">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center">
            <ListVideo className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">Playlists & Watchlist</h1>
            <p className="text-zinc-400 text-sm">Organize your favorite movies into custom curated collections</p>
          </div>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl shadow-lg shadow-emerald-500/20 transition-transform hover:scale-105"
        >
          <FolderPlus className="w-4 h-4" />
          <span>New Playlist</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setActiveTab('watchlist')}
          className={`px-6 py-3 rounded-2xl text-sm font-bold whitespace-nowrap transition-all ${
            activeTab === 'watchlist'
              ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
              : 'bg-[#121212] text-zinc-300 hover:bg-zinc-800 border border-emerald-900/30'
          }`}
        >
          My Watchlist ({watchlistMovies.length})
        </button>
        {playlists.map((p) => (
          <button
            key={p.id}
            onClick={() => setActiveTab(p.id)}
            className={`px-6 py-3 rounded-2xl text-sm font-bold whitespace-nowrap transition-all ${
              activeTab === p.id
                ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                : 'bg-[#121212] text-zinc-300 hover:bg-zinc-800 border border-emerald-900/30'
            }`}
          >
            {p.name} ({p.movieIds.length})
          </button>
        ))}
      </div>

      {/* Active Tab Content */}
      {activeTab === 'watchlist' ? (
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-white">Default Watchlist</h2>
          {watchlistMovies.length === 0 ? (
            <div className="text-center py-24 bg-[#121212] rounded-3xl border border-emerald-900/30 space-y-4">
              <Film className="w-12 h-12 text-zinc-600 mx-auto" />
              <h3 className="text-white font-bold text-lg">Your watchlist is empty</h3>
              <p className="text-zinc-400 text-sm max-w-md mx-auto">
                Click the plus icon on any movie card or detail view to save titles to your watchlist.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              {watchlistMovies.map((movie) => (
                <div key={movie.id} className="group relative bg-[#121212] rounded-2xl overflow-hidden border border-emerald-900/20 hover:border-emerald-500/50 transition-all flex flex-col">
                  <div className="relative aspect-[2/3] w-full overflow-hidden cursor-pointer" onClick={() => onMoreInfo(movie)}>
                    <img src={movie.poster} alt={movie.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <button onClick={() => onPlay(movie)} className="p-3 bg-emerald-500 text-black rounded-full">
                        <Play className="w-4 h-4 fill-black" />
                      </button>
                      <button onClick={() => onToggleWatchlist(movie.id)} className="p-3 bg-red-950/80 text-red-300 rounded-full">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-white font-bold text-sm truncate">{movie.title}</h3>
                    <span className="text-zinc-400 text-xs">{movie.year} • {movie.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">{currentPlaylist?.name}</h2>
            <button
              onClick={() => onDeletePlaylist(activeTab)}
              className="flex items-center gap-2 px-4 py-2 bg-red-950/40 text-red-300 border border-red-800/50 rounded-xl text-xs font-semibold hover:bg-red-900/50"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete Playlist</span>
            </button>
          </div>

          {currentPlaylistMovies.length === 0 ? (
            <div className="text-center py-20 bg-[#121212] rounded-3xl border border-emerald-900/30">
              <p className="text-zinc-400 text-sm">This playlist has no movies yet. Add movies from their detail pages.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              {currentPlaylistMovies.map((movie) => (
                <div key={movie.id} className="group relative bg-[#121212] rounded-2xl overflow-hidden border border-emerald-900/20 hover:border-emerald-500/50 transition-all flex flex-col">
                  <div className="relative aspect-[2/3] w-full overflow-hidden cursor-pointer" onClick={() => onMoreInfo(movie)}>
                    <img src={movie.poster} alt={movie.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button onClick={() => onPlay(movie)} className="p-3 bg-emerald-500 text-black rounded-full">
                        <Play className="w-4 h-4 fill-black" />
                      </button>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-white font-bold text-sm truncate">{movie.title}</h3>
                    <span className="text-zinc-400 text-xs">{movie.year}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Create Playlist Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-[#121212] border border-emerald-500/40 rounded-3xl p-6 sm:p-8 space-y-6 text-white shadow-2xl">
            <h3 className="text-xl font-bold">Create New Playlist</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <input
                type="text"
                value={newPlaylistName}
                onChange={(e) => setNewPlaylistName(e.target.value)}
                placeholder="e.g. Weekend Sci-Fi Binge"
                className="w-full bg-[#181818] border border-emerald-900/60 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                autoFocus
              />
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-5 py-2.5 bg-zinc-800 text-zinc-300 font-semibold rounded-xl text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-emerald-500 text-black font-bold rounded-xl text-sm shadow-lg shadow-emerald-500/20"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
