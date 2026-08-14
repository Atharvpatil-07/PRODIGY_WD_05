import React from 'react';
import { useSocial } from '../context/SocialContext';
import { Search, Flame, UserPlus, UserCheck, CheckCircle2, Sparkles, X, ExternalLink } from 'lucide-react';

export const TrendingWidget: React.FC = () => {
  const {
    trendingTopics,
    users,
    currentUser,
    toggleFollowUser,
    searchQuery,
    setSearchQuery,
    setActiveTab,
  } = useSocial();

  const suggestedUsers = users.filter((u) => u.id !== currentUser.id).slice(0, 3);

  return (
    <aside className="hidden xl:flex flex-col gap-5 w-80 shrink-0 sticky top-4 h-[calc(100vh-2rem)] overflow-y-auto pr-1 no-scrollbar">
      {/* Search Bar Input */}
      <div className="relative">
        <Search className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400 pointer-events-none" />
        <input
          type="text"
          placeholder="Search posts, #tags, or @users..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-3 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Internship Task Badge Card */}
      <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-900/90 via-zinc-900 to-indigo-950 border border-indigo-500/30 text-white shadow-lg relative overflow-hidden">
        <div className="flex items-center gap-2 mb-2">
          <span className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-400 border border-indigo-500/40">
            <Sparkles className="w-4 h-4" />
          </span>
          <span className="font-bold text-xs uppercase tracking-wider text-indigo-300">
            ProDigy InfoTech
          </span>
        </div>
        <h4 className="font-extrabold text-sm mb-1">Web Dev Internship Task-05</h4>
        <p className="text-[11px] text-zinc-300 leading-relaxed mb-3">
          Responsive, interactive Social Media Architecture built with React, Tailwind CSS & Framer Motion.
        </p>
        <div className="flex items-center justify-between text-[10px] font-semibold text-indigo-300 pt-2 border-t border-indigo-500/20">
          <span>Local State Engine</span>
          <span>Dual Mode</span>
        </div>
      </div>

      {/* Trending Hashtags Widget */}
      <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 shadow-sm flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-rose-500" />
          <h3 className="font-extrabold text-xs text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">
            Trending Topics
          </h3>
        </div>

        <div className="flex flex-col gap-2.5">
          {trendingTopics.map((topic) => (
            <div
              key={topic.id}
              onClick={() => setSearchQuery(topic.name)}
              className="flex items-center justify-between p-2 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800/60 cursor-pointer transition-colors group"
            >
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] text-zinc-400 truncate">{topic.category}</span>
                <span className="font-bold text-xs text-zinc-800 dark:text-zinc-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate">
                  {topic.name}
                </span>
                <span className="text-[10px] text-zinc-500 dark:text-zinc-400">
                  {(topic.postsCount / 1000).toFixed(1)}k posts
                </span>
              </div>
              {topic.isHot && (
                <span className="px-1.5 py-0.5 rounded-md bg-rose-500/10 text-rose-500 text-[9px] font-bold">
                  HOT
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Who to Follow Widget */}
      <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 shadow-sm flex flex-col gap-3">
        <h3 className="font-extrabold text-xs text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">
          Suggested Accounts
        </h3>

        <div className="flex flex-col gap-3">
          {suggestedUsers.map((user) => (
            <div key={user.id} className="flex items-center justify-between gap-2 min-w-0">
              <div
                onClick={() => setActiveTab('profile', user.id)}
                className="flex items-center gap-2.5 min-w-0 cursor-pointer group"
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-8 h-8 rounded-full object-cover shrink-0 ring-1 ring-indigo-500/20"
                />
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-xs text-zinc-900 dark:text-zinc-100 truncate group-hover:underline">
                      {user.name}
                    </span>
                    {user.verified && (
                      <CheckCircle2 className="w-3 h-3 text-indigo-500 fill-indigo-500/10 shrink-0" />
                    )}
                  </div>
                  <span className="text-[10px] text-zinc-400 truncate">{user.handle}</span>
                </div>
              </div>

              <button
                onClick={() => toggleFollowUser(user.id)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all shrink-0 ${
                  user.isFollowing
                    ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                }`}
              >
                {user.isFollowing ? <UserCheck className="w-3 h-3" /> : <UserPlus className="w-3 h-3" />}
                <span>{user.isFollowing ? 'Following' : 'Follow'}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};
