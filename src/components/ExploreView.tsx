import React, { useState } from 'react';
import { useSocial } from '../context/SocialContext';
import { PostCard } from './PostCard';
import { Compass, Search, Flame, Sparkles, TrendingUp, Users, CheckCircle2, UserPlus, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';

export const ExploreView: React.FC = () => {
  const {
    posts,
    trendingTopics,
    users,
    currentUser,
    toggleFollowUser,
    setSearchQuery,
    setActiveTab,
  } = useSocial();

  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Tech & Coding', 'Design Systems', 'AI & Data', 'ProDigy Task', 'Cloud Architecture'];

  // Filter posts based on active category
  const filteredPosts = posts.filter((post) => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Tech & Coding') return post.hashtags.some((h) => ['webdev', 'coding', 'ReactJS', 'TailwindCSS'].includes(h));
    if (activeCategory === 'Design Systems') return post.hashtags.some((h) => ['design', 'UIUX', 'TailwindCSS'].includes(h));
    if (activeCategory === 'AI & Data') return post.hashtags.some((h) => ['AI', 'tech'].includes(h));
    if (activeCategory === 'ProDigy Task') return post.hashtags.includes('ProdigyInfotech');
    if (activeCategory === 'Cloud Architecture') return post.hashtags.includes('cloud');
    return true;
  });

  return (
    <div className="flex flex-col gap-5 max-w-2xl w-full mx-auto pb-12">
      {/* Header */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-extrabold text-base text-zinc-900 dark:text-white">Explore & Discover</h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Top trending topics, creators, and technology posts
            </p>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeCategory === cat
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Trending Hashtags Section Grid */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Flame className="w-4 h-4 text-rose-500" />
          <h3 className="font-extrabold text-xs text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">
            Popular Topics
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {trendingTopics.slice(0, 6).map((topic) => (
            <div
              key={topic.id}
              onClick={() => {
                setSearchQuery(topic.name);
                setActiveTab('feed');
              }}
              className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 border border-zinc-200/60 dark:border-zinc-700/60 cursor-pointer transition-all group"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-zinc-400 font-medium">#{topic.category.split('•')[0]}</span>
                {topic.isHot && <span className="text-[9px] font-bold text-rose-500">HOT</span>}
              </div>
              <span className="font-bold text-xs text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 truncate block">
                {topic.name}
              </span>
              <span className="text-[10px] text-zinc-500 dark:text-zinc-400">
                {(topic.postsCount / 1000).toFixed(1)}k posts
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Creator Spotlight Section */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Users className="w-4 h-4 text-indigo-500" />
          <h3 className="font-extrabold text-xs text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">
            Creator Spotlight
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {users
            .filter((u) => u.id !== currentUser.id)
            .slice(0, 4)
            .map((user) => (
              <div
                key={user.id}
                className="p-3 rounded-xl bg-zinc-50/80 dark:bg-zinc-800/40 border border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between gap-2"
              >
                <div
                  onClick={() => setActiveTab('profile', user.id)}
                  className="flex items-center gap-2.5 min-w-0 cursor-pointer"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-9 h-9 rounded-full object-cover shrink-0 ring-2 ring-indigo-500/20"
                  />
                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="font-bold text-xs text-zinc-900 dark:text-zinc-100 truncate hover:underline">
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
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all shrink-0 ${
                    user.isFollowing
                      ? 'bg-zinc-200 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm shadow-indigo-600/20'
                  }`}
                >
                  {user.isFollowing ? 'Following' : 'Follow'}
                </button>
              </div>
            ))}
        </div>
      </div>

      {/* Category Feed Items */}
      <div className="flex flex-col gap-4">
        {filteredPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};
