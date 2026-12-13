export interface Movie {
  id: string;
  title: string;
  genre: string[];
  year: number;
  duration: string;
  rating: string; // e.g. "PG-13", "R"
  imdb: number;
  synopsis: string;
  director: string;
  cast: string[];
  poster: string;
  backdrop: string;
  videoUrl: string;
  featured?: boolean;
  trending?: boolean;
}

export interface WatchHistoryItem {
  movieId: string;
  progress: number; // percentage 0-100
  lastWatched: string; // ISO date string
  completed: boolean;
}

export interface Playlist {
  id: string;
  name: string;
  movieIds: string[];
  createdAt: string;
}

export interface DownloadItem {
  movieId: string;
  progress: number; // 0-100
  status: 'downloading' | 'completed';
  quality: '4K' | '1080p' | '720p';
  size: string;
  downloadedAt?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  membership: string;
  totalHoursWatched: number;
  moviesCompleted: number;
  favoriteGenre: string;
  streamingQuality: '4K' | '1080p' | '720p';
  autoplay: boolean;
  subtitles: boolean;
  audioLanguage: string;
}
