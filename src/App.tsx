import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { MobileFooter } from './components/MobileFooter';
import { HomePage } from './pages/HomePage';
import { HistoryPage } from './pages/HistoryPage';
import { PlaylistPage } from './pages/PlaylistPage';
import { DownloadsPage } from './pages/DownloadsPage';
import { ProfilePage } from './pages/ProfilePage';
import { AdminPanelPage } from './pages/AdminPanelPage';
import { MovieDetailsModal } from './components/MovieDetailsModal';
import { VideoPlayer } from './components/VideoPlayer';
import { SAMPLE_MOVIES } from './data/movies';
import { Movie, WatchHistoryItem, Playlist, DownloadItem, UserProfile } from './types';
import './firebase'; // Initialize Firebase

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');

  // Movies state (synced with localStorage & Firebase)
  const [movies, setMovies] = useState<Movie[]>(() => {
    const saved = localStorage.getItem('greflix_movies_db');
    return saved ? JSON.parse(saved) : SAMPLE_MOVIES;
  });

  // Persistent State
  const [watchlist, setWatchlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('greflix_watchlist');
    return saved ? JSON.parse(saved) : ['1', '3'];
  });

  const [playlists, setPlaylists] = useState<Playlist[]>(() => {
    const saved = localStorage.getItem('greflix_playlists');
    return saved
      ? JSON.parse(saved)
      : [
          { id: 'p1', name: 'Weekend Binge', movieIds: ['1', '2'], createdAt: new Date().toISOString() },
          { id: 'p2', name: 'Sci-Fi Masterpieces', movieIds: ['1', '2', '8'], createdAt: new Date().toISOString() },
        ];
  });

  const [history, setHistory] = useState<WatchHistoryItem[]>(() => {
    const saved = localStorage.getItem('greflix_history');
    return saved
      ? JSON.parse(saved)
      : [
          { movieId: '1', progress: 65, lastWatched: new Date().toISOString(), completed: false },
          { movieId: '3', progress: 100, lastWatched: new Date(Date.now() - 86400000).toISOString(), completed: true },
        ];
  });

  const [downloads, setDownloads] = useState<DownloadItem[]>(() => {
    const saved = localStorage.getItem('greflix_downloads');
    return saved
      ? JSON.parse(saved)
      : [
          { movieId: '1', progress: 100, status: 'completed', quality: '4K', size: '4.2 GB' },
          { movieId: '2', progress: 100, status: 'completed', quality: '1080p', size: '2.1 GB' },
        ];
  });

  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('greflix_profile');
    return saved
      ? JSON.parse(saved)
      : {
          name: 'Alex Reynolds',
          email: 'alex.reynolds@greflix.vip',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
          membership: 'Greflix VIP Ultra 4K',
          totalHoursWatched: 142,
          moviesCompleted: 86,
          favoriteGenre: 'Sci-Fi & Action',
          streamingQuality: '4K',
          autoplay: true,
          subtitles: true,
          audioLanguage: 'English (Dolby Atmos)',
        };
  });

  // Modals state
  const [selectedMovieForDetails, setSelectedMovieForDetails] = useState<Movie | null>(null);
  const [playingMovie, setPlayingMovie] = useState<Movie | null>(null);

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem('greflix_movies_db', JSON.stringify(movies));
  }, [movies]);

  useEffect(() => {
    localStorage.setItem('greflix_watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    localStorage.setItem('greflix_playlists', JSON.stringify(playlists));
  }, [playlists]);

  useEffect(() => {
    localStorage.setItem('greflix_history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem('greflix_downloads', JSON.stringify(downloads));
  }, [downloads]);

  useEffect(() => {
    localStorage.setItem('greflix_profile', JSON.stringify(profile));
  }, [profile]);

  // Handlers
  const handleAddMovie = (newMovie: Movie) => {
    setMovies((prev) => [newMovie, ...prev]);
  };

  const handleUpdateMovie = (updatedMovie: Movie) => {
    setMovies((prev) => prev.map((m) => (m.id === updatedMovie.id ? updatedMovie : m)));
  };

  const handleDeleteMovie = (id: string) => {
    setMovies((prev) => prev.filter((m) => m.id !== id));
  };

  const handleToggleWatchlist = (movieId: string) => {
    setWatchlist((prev) =>
      prev.includes(movieId) ? prev.filter((id) => id !== movieId) : [...prev, movieId]
    );
  };

  const handleUpdateProgress = (movieId: string, progress: number, completed: boolean) => {
    setHistory((prev) => {
      const existing = prev.find((h) => h.movieId === movieId);
      const newItem: WatchHistoryItem = {
        movieId,
        progress,
        lastWatched: new Date().toISOString(),
        completed,
      };
      if (existing) {
        return prev.map((h) => (h.movieId === movieId ? newItem : h));
      }
      return [newItem, ...prev];
    });
  };

  const handleCreatePlaylist = (name: string) => {
    const newPl: Playlist = {
      id: 'pl_' + Date.now(),
      name,
      movieIds: [],
      createdAt: new Date().toISOString(),
    };
    setPlaylists((prev) => [...prev, newPl]);
  };

  const handleDeletePlaylist = (id: string) => {
    setPlaylists((prev) => prev.filter((p) => p.id !== id));
  };

  const handleDownload = (movie: Movie) => {
    const existing = downloads.find((d) => d.movieId === movie.id);
    if (existing) return;

    const newDownload: DownloadItem = {
      movieId: movie.id,
      progress: 0,
      status: 'downloading',
      quality: profile.streamingQuality,
      size: '2.8 GB',
    };

    setDownloads((prev) => [newDownload, ...prev]);

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 25;
      setDownloads((prev) =>
        prev.map((d) =>
          d.movieId === movie.id
            ? {
                ...d,
                progress: currentProgress,
                status: currentProgress >= 100 ? 'completed' : 'downloading',
              }
            : d
        )
      );
      if (currentProgress >= 100) clearInterval(interval);
    }, 600);
  };

  const handleRemoveDownload = (movieId: string) => {
    setDownloads((prev) => prev.filter((d) => d.movieId !== movieId));
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-emerald-500 selection:text-black pb-20 text-xs sm:text-sm">
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 pt-6">
        {activeTab === 'home' && (
          <HomePage
            movies={movies}
            searchQuery={searchQuery}
            onPlay={(movie) => setPlayingMovie(movie)}
            onMoreInfo={(movie) => setSelectedMovieForDetails(movie)}
            watchlist={watchlist}
            onToggleWatchlist={handleToggleWatchlist}
            history={history}
            downloads={downloads}
            onDownload={handleDownload}
          />
        )}

        {activeTab === 'history' && (
          <HistoryPage
            history={history}
            movies={movies}
            onPlay={(movie) => setPlayingMovie(movie)}
            onClearHistory={handleClearHistory}
          />
        )}

        {activeTab === 'playlist' && (
          <PlaylistPage
            watchlist={watchlist}
            playlists={playlists}
            movies={movies}
            onPlay={(movie) => setPlayingMovie(movie)}
            onMoreInfo={(movie) => setSelectedMovieForDetails(movie)}
            onToggleWatchlist={handleToggleWatchlist}
            onCreatePlaylist={handleCreatePlaylist}
            onDeletePlaylist={handleDeletePlaylist}
          />
        )}

        {activeTab === 'downloads' && (
          <DownloadsPage
            downloads={downloads}
            movies={movies}
            onPlay={(movie) => setPlayingMovie(movie)}
            onRemoveDownload={handleRemoveDownload}
          />
        )}

        {activeTab === 'profile' && (
          <ProfilePage
            profile={profile}
            onUpdateProfile={(updated) => setProfile((prev) => ({ ...prev, ...updated }))}
          />
        )}

        {activeTab === 'admin' && (
          <AdminPanelPage
            movies={movies}
            onAddMovie={handleAddMovie}
            onUpdateMovie={handleUpdateMovie}
            onDeleteMovie={handleDeleteMovie}
          />
        )}
      </main>

      {/* Bottom Footer Navigation */}
      <MobileFooter
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Movie Details Modal */}
      {selectedMovieForDetails && (
        <MovieDetailsModal
          movie={selectedMovieForDetails}
          onClose={() => setSelectedMovieForDetails(null)}
          onPlay={(movie) => setPlayingMovie(movie)}
          isWatchlist={watchlist.includes(selectedMovieForDetails.id)}
          onToggleWatchlist={handleToggleWatchlist}
          onDownload={handleDownload}
          allMovies={movies}
          onSelectMovie={(movie) => setSelectedMovieForDetails(movie)}
        />
      )}

      {/* Video Player Modal */}
      {playingMovie && (
        <VideoPlayer
          movie={playingMovie}
          onClose={() => setPlayingMovie(null)}
          onUpdateProgress={handleUpdateProgress}
        />
      )}
    </div>
  );
}
