import React, { useState } from 'react';
import { User, Shield, Award, Clock, Film, Settings, Bell, Check, Edit3, LogOut } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfilePageProps {
  profile: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  profile,
  onUpdateProfile,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({ name, email });
    setIsEditing(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Profile Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-emerald-950 via-[#121212] to-black p-6 sm:p-10 rounded-3xl border border-emerald-500/40 shadow-2xl flex flex-col sm:flex-row items-center gap-6">
        <div className="relative">
          <img
            src={profile.avatar}
            alt={profile.name}
            className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-emerald-500 shadow-xl shadow-emerald-500/20"
          />
          <div className="absolute bottom-0 right-0 bg-emerald-500 text-black p-1.5 rounded-full shadow">
            <Award className="w-4 h-4 fill-black" />
          </div>
        </div>

        <div className="flex-1 text-center sm:text-left space-y-2">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-white">{profile.name}</h1>
              <p className="text-zinc-400 text-sm">{profile.email}</p>
            </div>
            <span className="px-4 py-1.5 bg-emerald-500 text-black text-xs font-black uppercase tracking-wider rounded-full shadow-lg shadow-emerald-500/30">
              {profile.membership}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-2">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-emerald-400 border border-emerald-900/40 rounded-xl text-xs font-semibold transition-all"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{isEditing ? 'Cancel Edit' : 'Edit Profile'}</span>
            </button>
          </div>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-4 bg-emerald-950/60 border border-emerald-500/40 rounded-2xl text-xs text-emerald-300 font-semibold flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>Profile settings updated successfully!</span>
        </div>
      )}

      {/* Edit Form */}
      {isEditing && (
        <form onSubmit={handleSave} className="bg-[#121212] p-6 sm:p-8 rounded-3xl border border-emerald-500/40 space-y-4">
          <h3 className="text-lg font-bold text-white">Edit Account Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#181818] border border-emerald-900/60 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#181818] border border-emerald-900/60 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-sm rounded-xl shadow-lg"
            >
              Save Changes
            </button>
          </div>
        </form>
      )}

      {/* Watch Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-[#121212] p-6 rounded-3xl border border-emerald-900/30 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Total Watch Time</span>
            <h3 className="text-2xl font-black text-white">{profile.totalHoursWatched} hrs</h3>
          </div>
        </div>

        <div className="bg-[#121212] p-6 rounded-3xl border border-emerald-900/30 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <Film className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Movies Completed</span>
            <h3 className="text-2xl font-black text-white">{profile.moviesCompleted} Titles</h3>
          </div>
        </div>

        <div className="bg-[#121212] p-6 rounded-3xl border border-emerald-900/30 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Favorite Genre</span>
            <h3 className="text-2xl font-black text-white">{profile.favoriteGenre}</h3>
          </div>
        </div>
      </div>

      {/* Streaming Preferences & Quality Settings */}
      <div className="bg-[#121212] p-6 sm:p-8 rounded-3xl border border-emerald-900/40 space-y-6">
        <div className="flex items-center gap-3">
          <Settings className="w-6 h-6 text-emerald-400" />
          <h2 className="text-xl font-bold text-white">Streaming & Quality Preferences</h2>
        </div>

        <div className="space-y-6">
          {/* Default Quality Picker */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-4 border-b border-zinc-800">
            <div>
              <h4 className="text-white font-semibold text-sm">Default Streaming Quality</h4>
              <p className="text-zinc-400 text-xs">Select your preferred video resolution for all streams</p>
            </div>
            <div className="flex items-center gap-2">
              {(['4K', '1080p', '720p'] as const).map((q) => (
                <button
                  key={q}
                  onClick={() => onUpdateProfile({ streamingQuality: q })}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    profile.streamingQuality === q
                      ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                      : 'bg-zinc-900 text-zinc-300 border border-zinc-800 hover:bg-zinc-800'
                  }`}
                >
                  {q} {q === '4K' ? 'UHD' : ''}
                </button>
              ))}
            </div>
          </div>

          {/* Autoplay Toggle */}
          <div className="flex items-center justify-between py-4 border-b border-zinc-800">
            <div>
              <h4 className="text-white font-semibold text-sm">Autoplay Trailers & Episodes</h4>
              <p className="text-zinc-400 text-xs">Automatically play trailers when browsing movie details</p>
            </div>
            <button
              onClick={() => onUpdateProfile({ autoplay: !profile.autoplay })}
              className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${
                profile.autoplay ? 'bg-emerald-500' : 'bg-zinc-800'
              }`}
            >
              <div
                className={`bg-black w-4 h-4 rounded-full shadow-md transform transition-transform ${
                  profile.autoplay ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Subtitles Toggle */}
          <div className="flex items-center justify-between py-4">
            <div>
              <h4 className="text-white font-semibold text-sm">Default English Subtitles</h4>
              <p className="text-zinc-400 text-xs">Enable closed captions by default on all video playbacks</p>
            </div>
            <button
              onClick={() => onUpdateProfile({ subtitles: !profile.subtitles })}
              className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${
                profile.subtitles ? 'bg-emerald-500' : 'bg-zinc-800'
              }`}
            >
              <div
                className={`bg-black w-4 h-4 rounded-full shadow-md transform transition-transform ${
                  profile.subtitles ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Account Actions */}
      <div className="flex justify-end gap-4">
        <button
          onClick={() => alert('Signed out successfully from Greflix.')}
          className="flex items-center gap-2 px-6 py-3 bg-red-950/40 hover:bg-red-900/50 text-red-300 border border-red-800/50 rounded-2xl text-sm font-semibold transition-all"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};
