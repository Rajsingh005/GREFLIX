import React from 'react';
import { Download, Trash2, Play, HardDrive, CheckCircle2, Loader2 } from 'lucide-react';
import { Movie, DownloadItem } from '../types';

interface DownloadsPageProps {
  downloads: DownloadItem[];
  movies: Movie[];
  onPlay: (movie: Movie) => void;
  onRemoveDownload: (movieId: string) => void;
}

export const DownloadsPage: React.FC<DownloadsPageProps> = ({
  downloads,
  movies,
  onPlay,
  onRemoveDownload,
}) => {
  const downloadItems = downloads
    .map((item) => {
      const movie = movies.find((m) => m.id === item.movieId);
      return movie ? { movie, download: item } : null;
    })
    .filter(Boolean) as { movie: Movie; download: DownloadItem }[];

  const totalSizeGB = downloadItems.reduce((acc, curr) => {
    const num = parseFloat(curr.download.size) || 2.4;
    return acc + num;
  }, 0);

  const maxStorageGB = 64;
  const storagePercentage = Math.min(Math.round((totalSizeGB / maxStorageGB) * 100), 100);

  return (
    <div className="space-y-8 pb-16">
      {/* Header & Storage Meter */}
      <div className="bg-[#121212] p-6 sm:p-8 rounded-3xl border border-emerald-900/40 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center">
              <Download className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-white">Offline Downloads</h1>
              <p className="text-zinc-400 text-sm">Watch your favorite movies offline anytime without internet</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-zinc-900 px-4 py-3 rounded-2xl border border-emerald-900/40">
            <HardDrive className="w-5 h-5 text-emerald-400" />
            <div>
              <span className="block text-xs text-zinc-400">Device Storage</span>
              <span className="text-sm font-bold text-white">{totalSizeGB.toFixed(1)} GB / 64 GB Used</span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-zinc-400 font-medium">
            <span>Storage Capacity</span>
            <span>{storagePercentage}% Used</span>
          </div>
          <div className="w-full bg-zinc-800 h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${storagePercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Downloads List */}
      {downloadItems.length === 0 ? (
        <div className="text-center py-24 bg-[#121212] rounded-3xl border border-emerald-900/30 space-y-4">
          <Download className="w-12 h-12 text-zinc-600 mx-auto" />
          <h3 className="text-white font-bold text-lg">No offline downloads yet</h3>
          <p className="text-zinc-400 text-sm max-w-md mx-auto">
            Click the download button on any movie to save it for offline playback on airplanes, road trips, or commutes.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {downloadItems.map(({ movie, download }) => (
            <div
              key={movie.id}
              className="bg-[#121212] border border-emerald-900/30 hover:border-emerald-500/40 rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6 transition-all"
            >
              <div className="relative w-full sm:w-32 aspect-video sm:aspect-[16/9] rounded-xl overflow-hidden bg-zinc-900 flex-shrink-0">
                <img src={movie.backdrop} alt={movie.title} className="w-full h-full object-cover" />
                {download.status === 'completed' && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <button
                      onClick={() => onPlay(movie)}
                      className="p-3 bg-emerald-500 text-black rounded-full shadow-lg hover:scale-110 transition-transform"
                    >
                      <Play className="w-4 h-4 fill-black" />
                    </button>
                  </div>
                )}
              </div>

              <div className="flex-1 space-y-2 w-full">
                <div className="flex items-center justify-between">
                  <h3 className="text-white font-bold text-lg">{movie.title}</h3>
                  <span className="px-2.5 py-0.5 bg-emerald-950/60 border border-emerald-800/40 text-emerald-300 text-xs font-semibold rounded-lg">
                    {download.quality} UHD
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs text-zinc-400">
                  <span>{movie.year}</span>
                  <span>•</span>
                  <span>{movie.duration}</span>
                  <span>•</span>
                  <span>{download.size}</span>
                </div>

                {download.status === 'downloading' ? (
                  <div className="space-y-1.5 pt-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Downloading... {download.progress}%
                      </span>
                      <span className="text-zinc-500">Estimated 12s remaining</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                        style={{ width: `${download.progress}%` }}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold pt-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Ready for Offline Playback</span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                {download.status === 'completed' && (
                  <button
                    onClick={() => onPlay(movie)}
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl shadow-lg transition-transform hover:scale-105"
                  >
                    <Play className="w-4 h-4 fill-black" />
                    <span>Play Offline</span>
                  </button>
                )}
                <button
                  onClick={() => onRemoveDownload(movie.id)}
                  className="p-3 bg-red-950/40 hover:bg-red-900/50 text-red-300 border border-red-800/50 rounded-xl transition-all"
                  title="Delete Download"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
