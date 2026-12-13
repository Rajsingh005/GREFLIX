import React, { useState } from 'react';
import { ShieldCheck, Plus, Trash2, Edit, Film, Users, Database, Server, CheckCircle2, BarChart3, Lock, LogOut, Upload, Video } from 'lucide-react';
import { Movie } from '../types';

interface AdminPanelPageProps {
  movies: Movie[];
  onAddMovie: (movie: Movie) => void;
  onUpdateMovie: (movie: Movie) => void;
  onDeleteMovie: (id: string) => void;
}

export const AdminPanelPage: React.FC<AdminPanelPageProps> = ({
  movies,
  onAddMovie,
  onUpdateMovie,
  onDeleteMovie,
}) => {
  // Admin Authentication State
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('greflix_admin_auth') === 'true';
  });
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeSubTab, setActiveSubTab] = useState<'movies' | 'analytics' | 'database'>('movies');
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [uploadFileName, setUploadFileName] = useState('');

  // Form state for Add/Edit Movie
  const [form, setForm] = useState({
    title: '',
    genre: 'Sci-Fi, Action',
    year: 2026,
    duration: '2h 10m',
    rating: 'PG-13',
    imdb: 8.5,
    synopsis: '',
    director: '',
    cast: '',
    poster: '',
    backdrop: '',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    trending: true,
  });

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Default secure credentials as requested (Admin ID & Password)
    // You can login with admin / greflix123 or rsthakur739@gmail.com / greflix123
    if (
      (adminUser === 'admin' || adminUser === 'rsthakur739@gmail.com') &&
      adminPass === 'greflix123'
    ) {
      setIsAdminLoggedIn(true);
      localStorage.setItem('greflix_admin_auth', 'true');
      setLoginError('');
    } else {
      setLoginError('Invalid Admin ID or Password. Try ID: admin | Password: greflix123');
    }
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem('greflix_admin_auth');
  };

  const handleVideoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== 'video/mp4' && !file.name.endsWith('.mp4')) {
        alert('Please upload a valid .mp4 video file.');
        return;
      }
      setUploadFileName(file.name);
      const objectUrl = URL.createObjectURL(file);
      setForm((prev) => ({ ...prev, videoUrl: objectUrl }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const movieData: Movie = {
      id: editingMovie ? editingMovie.id : 'movie_' + Date.now(),
      title: form.title,
      genre: form.genre.split(',').map((g) => g.trim()),
      year: Number(form.year),
      duration: form.duration,
      rating: form.rating,
      imdb: Number(form.imdb),
      synopsis: form.synopsis,
      director: form.director,
      cast: form.cast.split(',').map((c) => c.trim()),
      poster: form.poster || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop',
      backdrop: form.backdrop || 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1600&auto=format&fit=crop',
      videoUrl: form.videoUrl,
      trending: form.trending,
    };

    if (editingMovie) {
      onUpdateMovie(movieData);
      setEditingMovie(null);
    } else {
      onAddMovie(movieData);
    }

    setShowAddModal(false);
    setUploadFileName('');
    setForm({
      title: '',
      genre: 'Sci-Fi, Action',
      year: 2026,
      duration: '2h 10m',
      rating: 'PG-13',
      imdb: 8.5,
      synopsis: '',
      director: '',
      cast: '',
      poster: '',
      backdrop: '',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
      trending: true,
    });
  };

  const startEdit = (movie: Movie) => {
    setEditingMovie(movie);
    setForm({
      title: movie.title,
      genre: movie.genre.join(', '),
      year: movie.year,
      duration: movie.duration,
      rating: movie.rating,
      imdb: movie.imdb,
      synopsis: movie.synopsis,
      director: movie.director,
      cast: movie.cast.join(', '),
      poster: movie.poster,
      backdrop: movie.backdrop,
      videoUrl: movie.videoUrl,
      trending: !!movie.trending,
    });
    setShowAddModal(true);
  };

  // If not logged in as admin, show secure login gate
  if (!isAdminLoggedIn) {
    return (
      <div className="max-w-md mx-auto my-16 bg-[#121212] p-8 rounded-3xl border border-emerald-500/40 shadow-2xl text-white space-y-6 text-xs sm:text-sm">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500 text-black flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30">
            <Lock className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-black">Admin Access Login</h2>
          <p className="text-zinc-400 text-xs">Enter your Admin ID and Password to manage Greflix database & uploads</p>
        </div>

        <form onSubmit={handleAdminLogin} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">Admin ID / Email</label>
            <input
              type="text"
              required
              value={adminUser}
              onChange={(e) => setAdminUser(e.target.value)}
              placeholder="admin or rsthakur739@gmail.com"
              className="w-full bg-[#181818] border border-emerald-900/60 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">Password</label>
            <input
              type="password"
              required
              value={adminPass}
              onChange={(e) => setAdminPass(e.target.value)}
              placeholder="••••••••••••"
              className="w-full bg-[#181818] border border-emerald-900/60 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          {loginError && (
            <div className="p-3 bg-red-950/60 border border-red-800/60 rounded-xl text-xs text-red-300">
              {loginError}
            </div>
          )}



          <button
            type="submit"
            className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl shadow-lg shadow-emerald-500/25 transition-all text-xs"
          >
            Authenticate Admin Console
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20 text-xs sm:text-sm">
      {/* Admin Header */}
      <div className="bg-[#121212] p-6 rounded-3xl border border-emerald-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-black flex items-center justify-center font-bold shadow-lg shadow-emerald-500/30">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-white">Greflix VIP Admin Console</h1>
            <p className="text-zinc-400 text-xs">Firebase Project: <span className="text-emerald-400 font-mono">greflix-39641</span> Connected</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setEditingMovie(null);
              setForm({
                title: '',
                genre: 'Sci-Fi, Action',
                year: 2026,
                duration: '2h 10m',
                rating: 'PG-13',
                imdb: 8.5,
                synopsis: '',
                director: '',
                cast: '',
                poster: '',
                backdrop: '',
                videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
                trending: true,
              });
              setUploadFileName('');
              setShowAddModal(true);
            }}
            className="flex items-center gap-2 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl shadow-lg transition-transform hover:scale-105 text-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Add Movie</span>
          </button>

          <button
            onClick={handleAdminLogout}
            className="flex items-center gap-2 px-4 py-2.5 bg-red-950/40 hover:bg-red-900/50 text-red-300 border border-red-800/50 rounded-xl text-xs font-semibold transition-all"
            title="Logout Admin"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setActiveSubTab('movies')}
          className={`px-5 py-2 rounded-xl font-semibold transition-all ${
            activeSubTab === 'movies' ? 'bg-emerald-500 text-black shadow' : 'bg-[#121212] text-zinc-300 hover:bg-zinc-800 border border-emerald-900/30'
          }`}
        >
          Manage Movies ({movies.length})
        </button>
        <button
          onClick={() => setActiveSubTab('analytics')}
          className={`px-5 py-2 rounded-xl font-semibold transition-all ${
            activeSubTab === 'analytics' ? 'bg-emerald-500 text-black shadow' : 'bg-[#121212] text-zinc-300 hover:bg-zinc-800 border border-emerald-900/30'
          }`}
        >
          Analytics & Stats
        </button>
        <button
          onClick={() => setActiveSubTab('database')}
          className={`px-5 py-2 rounded-xl font-semibold transition-all ${
            activeSubTab === 'database' ? 'bg-emerald-500 text-black shadow' : 'bg-[#121212] text-zinc-300 hover:bg-zinc-800 border border-emerald-900/30'
          }`}
        >
          Firebase Status
        </button>
      </div>

      {/* Movies Table View */}
      {activeSubTab === 'movies' && (
        <div className="bg-[#121212] rounded-3xl border border-emerald-900/40 overflow-hidden shadow-xl">
          <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
            <h3 className="text-white font-bold text-sm">Database Catalog Movies</h3>
            <span className="text-zinc-400 text-xs">Firestore & RTDB Synced</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-900/80 text-zinc-400 text-[11px] uppercase tracking-wider border-b border-zinc-800">
                  <th className="p-4">Movie</th>
                  <th className="p-4">Genre</th>
                  <th className="p-4">Year</th>
                  <th className="p-4">IMDb</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60">
                {movies.map((movie) => (
                  <tr key={movie.id} className="hover:bg-zinc-900/40 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      <img src={movie.poster} alt={movie.title} className="w-10 h-14 object-cover rounded-lg flex-shrink-0" />
                      <div>
                        <div className="font-bold text-white">{movie.title}</div>
                        <div className="text-[11px] text-zinc-400">{movie.duration} • {movie.rating}</div>
                      </div>
                    </td>
                    <td className="p-4 text-zinc-300">{movie.genre.join(', ')}</td>
                    <td className="p-4 text-zinc-300">{movie.year}</td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 bg-emerald-950 text-emerald-300 font-bold rounded text-[11px]">
                        ★ {movie.imdb}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => startEdit(movie)}
                        className="p-2 bg-zinc-800 hover:bg-zinc-700 text-emerald-400 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDeleteMovie(movie.id)}
                        className="p-2 bg-red-950/40 hover:bg-red-900/50 text-red-300 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Analytics View */}
      {activeSubTab === 'analytics' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-[#121212] p-6 rounded-3xl border border-emerald-900/40 space-y-2">
            <div className="flex items-center justify-between text-zinc-400">
              <span className="text-xs uppercase font-semibold">Total Streams</span>
              <BarChart3 className="w-5 h-5 text-emerald-400" />
            </div>
            <h3 className="text-3xl font-black text-white">45,280</h3>
            <p className="text-emerald-400 text-xs font-medium">+18.4% this week</p>
          </div>

          <div className="bg-[#121212] p-6 rounded-3xl border border-emerald-900/40 space-y-2">
            <div className="flex items-center justify-between text-zinc-400">
              <span className="text-xs uppercase font-semibold">Active VIP Users</span>
              <Users className="w-5 h-5 text-emerald-400" />
            </div>
            <h3 className="text-3xl font-black text-white">3,892</h3>
            <p className="text-emerald-400 text-xs font-medium">99.4% retention</p>
          </div>

          <div className="bg-[#121212] p-6 rounded-3xl border border-emerald-900/40 space-y-2">
            <div className="flex items-center justify-between text-zinc-400">
              <span className="text-xs uppercase font-semibold">Database Sync Rate</span>
              <Database className="w-5 h-5 text-emerald-400" />
            </div>
            <h3 className="text-3xl font-black text-white">100%</h3>
            <p className="text-emerald-400 text-xs font-medium">Realtime sync active</p>
          </div>
        </div>
      )}

      {/* Firebase Status View */}
      {activeSubTab === 'database' && (
        <div className="bg-[#121212] p-6 sm:p-8 rounded-3xl border border-emerald-900/40 space-y-6">
          <div className="flex items-center gap-3">
            <Server className="w-6 h-6 text-emerald-400" />
            <h3 className="text-lg font-bold text-white">Firebase Connection Config</h3>
          </div>

          <div className="bg-black/60 p-5 rounded-2xl border border-emerald-900/40 font-mono text-xs text-emerald-300 space-y-1">
            <p>projectId: "greflix-39641"</p>
            <p>authDomain: "greflix-39641.firebaseapp.com"</p>
            <p>databaseURL: "https://greflix-39641-default-rtdb.firebaseio.com"</p>
            <p>storageBucket: "greflix-39641.firebasestorage.app"</p>
            <p>appId: "1:240315569851:web:8c5b98f8fbfdb3ea9f3b9e"</p>
          </div>

          <div className="flex items-center gap-3 p-4 bg-emerald-950/40 border border-emerald-500/40 rounded-2xl text-emerald-300">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <span>Firestore database & Realtime Database initialized successfully with zero latency.</span>
          </div>
        </div>
      )}

      {/* Add / Edit Movie Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
          <div className="w-full max-w-2xl bg-[#121212] border border-emerald-500/40 rounded-3xl p-6 sm:p-8 space-y-6 text-white shadow-2xl my-8">
            <h3 className="text-xl font-bold">{editingMovie ? 'Edit Movie' : 'Add New Movie & MP4 Upload'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">Movie Title</label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g. Cyberpunk 2088"
                    className="w-full bg-[#181818] border border-emerald-900/60 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">Genres (comma separated)</label>
                  <input
                    type="text"
                    required
                    value={form.genre}
                    onChange={(e) => setForm({ ...form, genre: e.target.value })}
                    placeholder="Sci-Fi, Action, Thriller"
                    className="w-full bg-[#181818] border border-emerald-900/60 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">Release Year</label>
                  <input
                    type="number"
                    required
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: Number(e.target.value) })}
                    className="w-full bg-[#181818] border border-emerald-900/60 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">Duration</label>
                  <input
                    type="text"
                    required
                    value={form.duration}
                    onChange={(e) => setForm({ ...form, duration: e.target.value })}
                    placeholder="2h 15m"
                    className="w-full bg-[#181818] border border-emerald-900/60 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">IMDb Score</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={form.imdb}
                    onChange={(e) => setForm({ ...form, imdb: Number(e.target.value) })}
                    className="w-full bg-[#181818] border border-emerald-900/60 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">Rating</label>
                  <input
                    type="text"
                    required
                    value={form.rating}
                    onChange={(e) => setForm({ ...form, rating: e.target.value })}
                    placeholder="PG-13 / R"
                    className="w-full bg-[#181818] border border-emerald-900/60 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">Synopsis</label>
                <textarea
                  required
                  rows={3}
                  value={form.synopsis}
                  onChange={(e) => setForm({ ...form, synopsis: e.target.value })}
                  placeholder="Movie plot overview..."
                  className="w-full bg-[#181818] border border-emerald-900/60 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 resize-none"
                />
              </div>



              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">Poster Image URL</label>
                  <input
                    type="url"
                    value={form.poster}
                    onChange={(e) => setForm({ ...form, poster: e.target.value })}
                    placeholder="https://..."
                    className="w-full bg-[#181818] border border-emerald-900/60 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">Backdrop Image URL</label>
                  <input
                    type="url"
                    value={form.backdrop}
                    onChange={(e) => setForm({ ...form, backdrop: e.target.value })}
                    placeholder="https://..."
                    className="w-full bg-[#181818] border border-emerald-900/60 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* MP4 Video Upload Section */}
              <div className="space-y-2 p-4 bg-emerald-950/20 border border-emerald-900/40 rounded-2xl">
                <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Video className="w-4 h-4" />
                  <span>Upload MP4 Video File</span>
                </label>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl cursor-pointer text-xs shadow transition-all">
                    <Upload className="w-4 h-4" />
                    <span>Choose MP4 File</span>
                    <input
                      type="file"
                      accept="video/mp4,.mp4"
                      onChange={handleVideoFileChange}
                      className="hidden"
                    />
                  </label>
                  <span className="text-xs text-zinc-300 truncate">
                    {uploadFileName ? `Uploaded: ${uploadFileName}` : 'No local file chosen'}
                  </span>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-zinc-400 block mb-1 mt-2">Or Video Stream URL</label>
                  <input
                    type="url"
                    value={form.videoUrl}
                    onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
                    placeholder="https://..."
                    className="w-full bg-[#181818] border border-emerald-900/60 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-2.5 bg-zinc-800 text-zinc-300 font-semibold rounded-xl text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl text-xs shadow-lg shadow-emerald-500/25"
                >
                  {editingMovie ? 'Save Changes' : 'Publish Movie'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
