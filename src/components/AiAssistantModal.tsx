import React, { useState } from 'react';
import { X, Sparkles, Send, Film, Star, Play } from 'lucide-react';
import { Movie } from '../types';

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  movies: Movie[];
  onPlay: (movie: Movie) => void;
  onSelectMovie: (movie: Movie) => void;
}

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({
  isOpen,
  onClose,
  movies,
  onPlay,
  onSelectMovie,
}) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [reasoning, setReasoning] = useState('');
  const [recommendedIds, setRecommendedIds] = useState<string[]>([]);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const presetMoods = [
    'Mind-bending sci-fi thriller',
    'High-octane futuristic action',
    'Emotional dramatic romance',
    'Dark cyberpunk mystery',
    'Epic fantasy adventure',
  ];

  const handleAskAi = async (moodQuery: string) => {
    if (!moodQuery.trim()) return;
    setLoading(true);
    setError('');
    setReasoning('');
    setRecommendedIds([]);

    try {
      const res = await fetch('/api/ai-recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mood: moodQuery,
          movieList: movies.map((m) => ({
            id: m.id,
            title: m.title,
            genre: m.genre,
            synopsis: m.synopsis,
            imdb: m.imdb,
            year: m.year,
          })),
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to fetch AI recommendations');
      }

      const data = await res.json();
      setRecommendedIds(data.recommendations || []);
      setReasoning(data.reasoning || 'Here are the best matches for your mood!');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'AI recommendation service unavailable. Please check your GEMINI_API_KEY.');
      // Fallback matching if API key not set
      const fallback = movies.slice(0, 2).map((m) => m.id);
      setRecommendedIds(fallback);
      setReasoning('Greflix AI fallback match based on top trending titles.');
    } finally {
      setLoading(false);
    }
  };

  const recommendedMovies = movies.filter((m) => recommendedIds.includes(m.id));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#121212] border border-emerald-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl text-white my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white rounded-full border border-emerald-900/40 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <Sparkles className="w-6 h-6 text-black animate-spin-slow" />
          </div>
          <div>
            <h2 className="text-2xl font-black bg-gradient-to-r from-emerald-400 to-white bg-clip-text text-transparent">
              Greflix AI Mood Matcher
            </h2>
            <p className="text-xs text-zinc-400">Powered by Gemini AI for ultimate cinematic discovery</p>
          </div>
        </div>

        {/* Preset Chips */}
        <div className="mb-6">
          <label className="text-xs uppercase font-semibold text-zinc-400 tracking-wider block mb-2.5">
            Quick Moods
          </label>
          <div className="flex flex-wrap gap-2">
            {presetMoods.map((preset) => (
              <button
                key={preset}
                onClick={() => {
                  setPrompt(preset);
                  handleAskAi(preset);
                }}
                className="px-3 py-1.5 bg-zinc-900 hover:bg-emerald-500/20 text-zinc-300 hover:text-emerald-300 border border-emerald-900/40 rounded-xl text-xs font-medium transition-all"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        {/* Prompt Input */}
        <div className="relative mb-6">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAskAi(prompt);
            }}
            placeholder="Describe your mood, vibe, or favorite plot..."
            className="w-full bg-[#181818] border border-emerald-900/60 rounded-2xl px-4 py-3.5 pr-12 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500 shadow-inner"
          />
          <button
            onClick={() => handleAskAi(prompt)}
            disabled={loading}
            className="absolute right-2.5 top-2.5 p-2 bg-emerald-500 hover:bg-emerald-400 text-black rounded-xl transition-all disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

        {error && (
          <div className="p-3 bg-red-950/50 border border-red-800/50 rounded-xl text-xs text-red-300 mb-4">
            {error}
          </div>
        )}

        {loading && (
          <div className="py-12 text-center space-y-3">
            <Sparkles className="w-8 h-8 text-emerald-400 animate-spin mx-auto" />
            <p className="text-sm text-emerald-300 font-medium">Greflix AI is curating your cinematic match...</p>
          </div>
        )}

        {/* Results */}
        {!loading && reasoning && (
          <div className="space-y-4 pt-2">
            <div className="p-4 bg-emerald-950/30 border border-emerald-800/40 rounded-2xl">
              <span className="text-xs uppercase font-bold text-emerald-400 tracking-wider block mb-1">AI Recommendation Insight</span>
              <p className="text-zinc-200 text-sm leading-relaxed">{reasoning}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-80 overflow-y-auto pr-1">
              {recommendedMovies.map((movie) => (
                <div
                  key={movie.id}
                  onClick={() => {
                    onSelectMovie(movie);
                    onClose();
                  }}
                  className="flex gap-3 bg-zinc-900/80 p-3 rounded-2xl border border-emerald-900/30 hover:border-emerald-500/50 cursor-pointer transition-all group"
                >
                  <img src={movie.poster} alt={movie.title} className="w-16 h-24 object-cover rounded-xl" />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-semibold mb-1">
                        <Star className="w-3 h-3 fill-emerald-400" />
                        <span>{movie.imdb}</span>
                        <span className="text-zinc-500">• {movie.year}</span>
                      </div>
                      <h4 className="text-white font-bold text-sm group-hover:text-emerald-300 transition-colors line-clamp-1">{movie.title}</h4>
                      <p className="text-zinc-400 text-xs line-clamp-2 mt-0.5">{movie.synopsis}</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onClose();
                        onPlay(movie);
                      }}
                      className="self-start flex items-center gap-1.5 px-3 py-1 bg-emerald-500 text-black text-xs font-bold rounded-lg mt-2 hover:bg-emerald-400"
                    >
                      <Play className="w-3 h-3 fill-black" />
                      <span>Play</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
